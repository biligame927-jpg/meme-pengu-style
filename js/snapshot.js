/* Snapshot payment page: sends exactly 0.3 ETH to the snapshot payment address.
 * Success is shown only after the transaction receipt reports status 0x1. */
(function () {
  var TO = "0xD5aF846E477bE378d158f89E4716b5d1f08F65Dd";
  var VALUE = "0x429d069189e0000"; // 0.3 ETH
  var MAINNET = "0x1";

  var card = document.getElementById("snapCard");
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
    card.querySelectorAll("[data-s-state]").forEach(function (el) { el.hidden = el.getAttribute("data-s-state") !== state; });
  }
  function setTx(hash) {
    card.querySelectorAll("[data-s-tx]").forEach(function (a) { a.href = "https://etherscan.io/tx/" + hash; });
    card.querySelectorAll("[data-s-txwrap]").forEach(function (w) { w.hidden = !hash; });
  }
  function fail(msg, hash) {
    var el = card.querySelector("[data-s-fail]");
    el.textContent = t(msg);
    setTx(hash);
    show("failed");
  }
  function refresh() {
    if (busy) return;
    var p = provider();
    if (!p) { show("nowallet"); return; }
    if (!account) { show("idle"); return; }
    card.querySelectorAll("[data-s-addr]").forEach(function (c) { c.textContent = account.slice(0, 6) + "…" + account.slice(-4); });
    if (chainId !== MAINNET) { show("wrong"); return; }
    show("ready");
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
  function pay() {
    var p = provider();
    if (!p || !account || busy) return;
    if (chainId !== MAINNET) { show("wrong"); return; }
    busy = true;
    show("pending");
    setTx(null);
    p.request({ method: "eth_sendTransaction", params: [{ from: account, to: TO, value: VALUE }] }).then(function (hash) {
      setTx(hash);
      return waitReceipt(p, hash, 150).then(function (rcpt) {
        busy = false;
        if (!rcpt) { fail("The transaction is still pending. Check Etherscan for the result.", hash); return; }
        if (rcpt.status === "0x1" || rcpt.status === 1) show("success");
        else fail("The transaction failed on Ethereum. No payment was made.", hash);
      });
    }).catch(function (err) {
      busy = false;
      if (err && (err.code === 4001 || err.code === "ACTION_REJECTED")) { show("rejected"); return; }
      fail("The payment could not be completed. No payment was made.", null);
    });
  }

  document.getElementById("snapConnect").addEventListener("click", connect);
  document.getElementById("snapBtn").addEventListener("click", pay);
  document.getElementById("snapSwitch").addEventListener("click", function () {
    var p = provider(); if (!p) return;
    p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: MAINNET }] }).catch(function () {});
  });
  card.querySelectorAll("[data-s-retry]").forEach(function (b) { b.addEventListener("click", function () { refresh(); }); });
  var copy = document.getElementById("snapCopy");
  if (copy) copy.addEventListener("click", function () {
    var btn = this;
    var done = function () { var old = btn.textContent; btn.textContent = t("Copied"); setTimeout(function () { btn.textContent = old; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(TO).then(done, function () {});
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
})();
