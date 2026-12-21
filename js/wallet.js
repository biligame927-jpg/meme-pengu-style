/* Wallet connect: reads the address and $PENGU balance through the browser's
 * injected Ethereum provider (MetaMask and similar). Only eth_requestAccounts,
 * eth_accounts, eth_chainId, eth_call and wallet_switchEthereumChain are used.
 * No signatures, transactions or approvals are ever requested. */
(function () {
  var C = window.SITE_CONFIG || {};
  var TOKEN = (C.contractAddress || "0xE53A9fD34fFa1E2e67959353d21596DB9736a37c").toLowerCase();
  var DECIMALS = 18;
  var MAINNET = "0x1";

  var wrap = document.getElementById("walletWrap");
  var btn = document.getElementById("walletBtn");
  var panel = document.getElementById("walletPanel");
  if (!wrap || !btn || !panel) return;
  var label = btn.querySelector("[data-w-label]");
  var dot = btn.querySelector("[data-w-dot]");

  var account = null;      // connected address, or null
  var chainId = null;
  var listening = null;    // provider we attached events to
  var busy = false;

  function provider() {
    var eth = window.ethereum;
    if (!eth) return null;
    if (Array.isArray(eth.providers) && eth.providers.length) {
      return eth.providers.find(function (p) { return p.isMetaMask; }) || eth.providers[0];
    }
    return eth;
  }

  function show(state) {
    panel.querySelectorAll("[data-w-state]").forEach(function (el) {
      el.hidden = el.getAttribute("data-w-state") !== state;
    });
  }
  function short(a) { return a.slice(0, 6) + "…" + a.slice(-4); }
  function setLabel() {
    label.textContent = account ? short(account) : (window.PENGU_I18N ? window.PENGU_I18N.t("Connect wallet") : "Connect wallet");
    btn.classList.toggle("is-connected", !!account);
    dot.hidden = !account;
    if (account) dot.classList.toggle("warn", chainId !== MAINNET);
  }
  function openPanel(o) {
    panel.hidden = !o;
    btn.setAttribute("aria-expanded", o ? "true" : "false");
  }

  function formatUnits(hex) {
    var v = BigInt(hex);
    var base = 10n ** BigInt(DECIMALS);
    var whole = v / base, frac = v % base;
    var ws = whole.toLocaleString("en-US");
    if (frac === 0n) return ws;
    var fs = frac.toString().padStart(DECIMALS, "0").slice(0, 4).replace(/0+$/, "");
    return fs ? ws + "." + fs : ws;
  }

  function refreshBalance() {
    var p = provider();
    var out = panel.querySelector("[data-w-balance]");
    var note = panel.querySelector("[data-w-bal-note]");
    if (!p || !account) return;
    if (chainId !== MAINNET) { out.textContent = "—"; note.hidden = true; return; }
    var data = "0x70a08231" + account.toLowerCase().replace(/^0x/, "").padStart(64, "0");
    var forAccount = account;
    p.request({ method: "eth_call", params: [{ to: TOKEN, data: data }, "latest"] }).then(function (res) {
      if (account !== forAccount) return;
      if (typeof res !== "string" || !/^0x[0-9a-fA-F]*$/.test(res)) throw new Error("bad result");
      out.textContent = formatUnits(res === "0x" ? "0x0" : res);
      note.hidden = true;
    }).catch(function () {
      if (account !== forAccount) return;
      out.textContent = "—";
      note.hidden = false;
    });
  }

  function renderConnected() {
    show("connected");
    panel.querySelector("[data-w-addr]").textContent = short(account);
    panel.querySelector("[data-w-addr]").title = account;
    var net = panel.querySelector("[data-w-net]");
    net.textContent = chainId === MAINNET ? "Ethereum" : (chainId ? "Chain " + parseInt(chainId, 16) : "—");
    net.classList.toggle("bad", chainId !== MAINNET);
    panel.querySelector("[data-w-wrong]").hidden = chainId === MAINNET;
    setLabel();
    refreshBalance();
  }

  function listen(p) {
    if (listening === p || typeof p.on !== "function") return;
    listening = p;
    p.on("accountsChanged", function (accs) {
      if (!account) return; // locally disconnected: stay disconnected
      if (Array.isArray(accs) && accs.length) { account = accs[0]; renderConnected(); }
      else { account = null; setLabel(); show("idle"); }
    });
    p.on("chainChanged", function (id) {
      chainId = typeof id === "string" ? id.toLowerCase() : id;
      if (account) renderConnected();
    });
  }

  function connect() {
    var p = provider();
    if (!p || typeof p.request !== "function") { show("nowallet"); return; }
    if (busy) return;
    busy = true;
    show("connecting");
    p.request({ method: "eth_requestAccounts" }).then(function (accs) {
      if (!Array.isArray(accs) || !accs.length) throw new Error("no accounts");
      account = accs[0];
      listen(p);
      return p.request({ method: "eth_chainId" }).then(function (id) { chainId = String(id).toLowerCase(); });
    }).then(function () {
      busy = false;
      renderConnected();
    }).catch(function () {
      busy = false;
      account = null;
      setLabel();
      show(provider() ? "rejected" : "nowallet");
    });
  }

  function switchChain() {
    var p = provider();
    if (!p) return;
    p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: MAINNET }] }).then(function () {
      return p.request({ method: "eth_chainId" });
    }).then(function (id) {
      chainId = String(id).toLowerCase();
      if (account) renderConnected();
    }).catch(function () {});
  }

  function disconnect() {
    account = null;
    setLabel();
    show(provider() ? "idle" : "nowallet");
  }

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    var opening = panel.hidden;
    openPanel(opening);
    if (!opening) return;
    if (account) renderConnected();
    else show(provider() ? "idle" : "nowallet");
  });
  document.getElementById("walletClose").addEventListener("click", function () { openPanel(false); btn.focus(); });
  document.getElementById("walletConnect").addEventListener("click", connect);
  panel.querySelector("[data-w-retry]").addEventListener("click", connect);
  document.getElementById("walletSwitch").addEventListener("click", switchChain);
  document.getElementById("walletDisconnect").addEventListener("click", disconnect);
  panel.addEventListener("click", function (e) { e.stopPropagation(); });
  document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) openPanel(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { openPanel(false); btn.focus(); } });

  setLabel();
  // Re-translate the button label after a language change (the button text is set by script).
  if (window.MutationObserver) {
    new MutationObserver(function () { if (!account) setLabel(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  }
})();
