/* Claim page: calls claim() on the claim contract with exactly 0.88 ETH.
 * Success is shown only after the transaction receipt reports status 0x1. */
(function () {
  var CLAIM = "0xc56a0d1bD9fE35F2b395D6c9f2DE440d56c92D38";
  var TOKEN = "0xe53a9fd34ffa1e2e67959353d21596db9736a37c";
  var VALUE = "0xc3663566a580000"; // 0.88 ETH
  var SEL_CLAIM = "0x4e71d92d";    // claim()
  var SEL_CLAIMED = "0xc884ef83";  // claimed(address)
  var SEL_BAL = "0x70a08231";      // balanceOf(address)
  var MAINNET = "0x1";
  var RPC = "https://ethereum-rpc.publicnode.com";

  var card = document.getElementById("claimCard");
  if (!card) return;
  var account = null, chainId = null, busy = false;

  function t(s) { return window.PENGU_I18N ? window.PENGU_I18N.t(s) : s; }
  function provider() {
    var eth = window.ethereum;
    if (!eth) return null;
    if (Array.isArray(eth.providers) && eth.providers.length) return eth.providers.find(function (p) { return p.isMetaMask; }) || eth.providers[0];
    return eth;
  }
  function show(state) {
    card.querySelectorAll("[data-c-state]").forEach(function (el) { el.hidden = el.getAttribute("data-c-state") !== state; });
  }
  function pad(a) { return a.toLowerCase().replace(/^0x/, "").padStart(64, "0"); }
  function fmt(hex) {
    var v = BigInt(hex), base = 10n ** 18n, w = v / base, f = v % base;
    var s = w.toLocaleString("en-US");
    if (f) { var fs = f.toString().padStart(18, "0").slice(0, 4).replace(/0+$/, ""); if (fs) s += "." + fs; }
    return s;
  }
  function rpc(to, data) {
    var p = provider();
    if (p) return p.request({ method: "eth_call", params: [{ to: to, data: data }, "latest"] });
    return fetch(RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: to, data: data }, "latest"] }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j.error) throw j.error; return j.result; });
  }
  function setTx(hash) {
    card.querySelectorAll("[data-c-tx]").forEach(function (a) { a.href = "https://etherscan.io/tx/" + hash; });
    card.querySelectorAll("[data-c-txwrap]").forEach(function (w) { w.hidden = !hash; });
  }
  function fail(msg, hash) {
    var el = card.querySelector("[data-c-fail]");
    el.textContent = t(msg);
    el.setAttribute("data-c-msg", msg);
    setTx(hash);
    show("failed");
  }

  function loadPool() {
    fetch(RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: TOKEN, data: SEL_BAL + pad(CLAIM) }, "latest"] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { var el = document.getElementById("claimPool"); if (j.result && el) el.textContent = fmt(j.result); })
      .catch(function () {});
  }

  function refresh() {
    if (busy) return;
    var p = provider();
    if (!p) { show("nowallet"); return; }
    if (!account) { show("idle"); return; }
    card.querySelectorAll("[data-c-addr]").forEach(function (c) { c.textContent = account.slice(0, 6) + "…" + account.slice(-4); });
    if (chainId !== MAINNET) { show("wrong"); return; }
    Promise.all([
      rpc(CLAIM, SEL_CLAIMED + pad(account)).catch(function () { return null; }),
      rpc(TOKEN, SEL_BAL + pad(account)).catch(function () { return null; })
    ]).then(function (res) {
      if (busy) return;
      if (res[1]) card.querySelectorAll("[data-c-bal]").forEach(function (b) { b.textContent = fmt(res[1]); });
      if (res[0] && BigInt(res[0]) !== 0n) show("claimed"); else show("ready");
    });
  }

  function connect() {
    var p = provider();
    if (!p) { show("nowallet"); return; }
    p.request({ method: "eth_requestAccounts" }).then(function (accs) {
      account = accs && accs[0] ? accs[0] : null;
      return p.request({ method: "eth_chainId" });
    }).then(function (id) { chainId = id; refresh(); }).catch(function () {});
  }

  function waitReceipt(p, hash, tries) {
    return p.request({ method: "eth_getTransactionReceipt", params: [hash] }).then(function (r) {
      if (r) return r;
      if (tries <= 0) return null;
      return new Promise(function (res) { setTimeout(res, 4000); }).then(function () { return waitReceipt(p, hash, tries - 1); });
    });
  }

  function claim() {
    var p = provider();
    if (!p || !account || busy) return;
    busy = true;
    show("pending");
    setTx(null);
    // Pre-flight check: if claim() would revert, do not ask the wallet to send anything.
    p.request({ method: "eth_call", params: [{ from: account, to: CLAIM, data: SEL_CLAIM, value: VALUE }, "latest"] }).then(function () {
      return p.request({ method: "eth_sendTransaction", params: [{ from: account, to: CLAIM, data: SEL_CLAIM, value: VALUE }] });
    }).then(function (hash) {
      setTx(hash);
      return waitReceipt(p, hash, 150).then(function (rcpt) {
        busy = false;
        if (!rcpt) { fail("The transaction is still pending. Check Etherscan for the result.", hash); return; }
        if (rcpt.status === "0x1" || rcpt.status === 1) {
          show("success");
          rpc(TOKEN, SEL_BAL + pad(account)).then(function (b) { card.querySelectorAll("[data-c-bal]").forEach(function (x) { x.textContent = fmt(b); }); }).catch(function () {});
          loadPool();
        } else {
          fail("The transaction failed on Ethereum. No claim was made.", hash);
        }
      });
    }).catch(function (err) {
      busy = false;
      if (err && (err.code === 4001 || err.code === "ACTION_REJECTED")) { show("rejected"); return; }
      fail("The claim could not be completed. No claim was made.", null);
    });
  }

  document.getElementById("claimConnect").addEventListener("click", connect);
  document.getElementById("claimBtn").addEventListener("click", claim);
  document.getElementById("claimSwitch").addEventListener("click", function () {
    var p = provider(); if (!p) return;
    p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: MAINNET }] }).catch(function () {});
  });
  card.querySelectorAll("#claimRetry, [data-c-retry]").forEach(function (b) { b.addEventListener("click", function () { refresh(); }); });
  var claimCopy = document.getElementById("claimCopy");
  if (claimCopy) claimCopy.addEventListener("click", function () {
    var btn = this;
    var done = function () { var old = btn.textContent; btn.textContent = t("Copied"); setTimeout(function () { btn.textContent = old; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(CLAIM).then(done, function () {});
  });

  var p = provider();
  if (p) {
    p.request({ method: "eth_accounts" }).then(function (accs) {
      account = accs && accs[0] ? accs[0] : null;
      return p.request({ method: "eth_chainId" });
    }).then(function (id) { chainId = id; refresh(); }).catch(function () { refresh(); });
    if (p.on) {
      p.on("accountsChanged", function (accs) { account = accs && accs[0] ? accs[0] : null; refresh(); });
      p.on("chainChanged", function (id) { chainId = id; refresh(); });
    }
  } else {
    show("nowallet");
  }
  loadPool();
})();
