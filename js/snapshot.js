/* Snapshot payment: sends exactly 0.3 ETH to the snapshot payment address.
 * Works on the homepage (buttons [data-snap-pay] + #snapModal) and on snapshot.html (#snapCard).
 * Success is shown only after the transaction receipt reports status 0x1. */
(function () {
  var TO = "0xD5aF846E477bE378d158f89E4716b5d1f08F65Dd";
  var VALUE = "0x429d069189e0000"; // 0.3 ETH
  var MAINNET = "0x1";

  function t(s) { return window.PENGU_I18N ? window.PENGU_I18N.t(s) : s; }
  function provider() {
    var eth = window.ethereum;
    if (!eth) return null;
    if (Array.isArray(eth.providers) && eth.providers.length) return eth.providers.find(function (p) { return p.isMetaMask; }) || eth.providers[0];
    return eth;
  }
  function waitReceipt(p, hash, tries) {
    return p.request({ method: "eth_getTransactionReceipt", params: [hash] }).then(function (r) {
      if (r) return r;
      if (tries <= 0) return null;
      return new Promise(function (res) { setTimeout(res, 4000); }).then(function () { return waitReceipt(p, hash, tries - 1); });
    });
  }
  function rejected(err) { return err && (err.code === 4001 || err.code === "ACTION_REJECTED"); }

  /* ---------- Homepage inline payment ---------- */
  var modal = document.getElementById("snapModal");
  if (modal) {
    var mBusy = false;
    var mShow = function (state) {
      modal.hidden = false;
      modal.querySelectorAll("[data-m-state]").forEach(function (el) { el.hidden = el.getAttribute("data-m-state") !== state; });
    };
    var mTx = function (hash) {
      modal.querySelectorAll("[data-m-tx]").forEach(function (a) { a.href = "https://etherscan.io/tx/" + hash; });
      modal.querySelectorAll("[data-m-txwrap]").forEach(function (w) { w.hidden = !hash; });
    };
    var mFail = function (msg, hash) {
      modal.querySelector("[data-m-fail]").textContent = t(msg);
      mTx(hash);
      mShow("failed");
    };
    var sendPay = function (p, from) {
      mShow("confirm");
      mTx(null);
      return p.request({ method: "eth_sendTransaction", params: [{ from: from, to: TO, value: VALUE }] }).then(function (hash) {
        mTx(hash);
        mShow("pending");
        return waitReceipt(p, hash, 150).then(function (rcpt) {
          mBusy = false;
          if (!rcpt) { mFail("The transaction is still pending. Check Etherscan for the result.", hash); return; }
          if (rcpt.status === "0x1" || rcpt.status === 1) mShow("success");
          else mFail("The transaction failed on Ethereum. No payment was made.", hash);
        });
      });
    };
    var startPay = function () {
      if (mBusy) { modal.hidden = false; return; }
      var p = provider();
      if (!p) { mShow("nowallet"); return; }
      mBusy = true;
      mShow("connecting");
      var from = null;
      p.request({ method: "eth_requestAccounts" }).then(function (accs) {
        from = accs && accs[0] ? accs[0] : null;
        if (!from) throw new Error("no account");
        return p.request({ method: "eth_chainId" });
      }).then(function (id) {
        if (id === MAINNET) return sendPay(p, from);
        return p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: MAINNET }] }).then(function () {
          return p.request({ method: "eth_chainId" });
        }).then(function (id2) {
          if (id2 === MAINNET) return sendPay(p, from);
          mBusy = false;
          mShow("wrong");
        }, function () {
          mBusy = false;
          mShow("wrong");
        });
      }).catch(function (err) {
        mBusy = false;
        if (rejected(err)) { mShow("rejected"); return; }
        if (!from) { modal.hidden = true; return; }
        mFail("The payment could not be completed. No payment was made.", null);
      });
    };
    document.querySelectorAll("[data-snap-pay]").forEach(function (b) { b.addEventListener("click", startPay); });
    document.getElementById("snapModalClose").addEventListener("click", function () { modal.hidden = true; });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });
    document.getElementById("snapModalSwitch").addEventListener("click", function () {
      var p = provider(); if (!p) return;
      p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: MAINNET }] }).then(startPay, function () {});
    });
  }

  /* ---------- snapshot.html ---------- */
  var card = document.getElementById("snapCard");
  if (!card) return;
  var account = null, chainId = null, busy = false;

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
      if (rejected(err)) { show("rejected"); return; }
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
