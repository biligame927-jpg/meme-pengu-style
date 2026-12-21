/* Renders values from js/config.js into the page. */
(function () {
  var C = window.SITE_CONFIG || {};

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function isPlaceholder(v) { return typeof v === "string" && /^\s*\[.*\]\s*$/.test(v); }

  // Text fields
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = get(el.getAttribute("data-cfg"));
    if (v !== undefined && v !== null && v !== "") el.textContent = v;
  });
  if (C.coinName) document.title = C.coinName + " (" + (C.ticker || "") + ") | Community-led meme coin";

  // Mascot / logo images: one config path drives every mascot spot on the page
  var mascot = C.mascotImage || "assets/mascot.svg";
  var logo = C.logoImage || mascot;
  document.querySelectorAll("img[data-mascot]").forEach(function (img) {
    img.src = img.classList.contains("brand-logo") ? logo : mascot;
  });
  var fav = document.querySelector("link[data-favicon]");
  if (fav) fav.href = logo;

  // Buy buttons
  document.querySelectorAll("[data-buy]").forEach(function (a) {
    if (C.buyUrl) { a.href = C.buyUrl; a.target = "_blank"; a.rel = "noopener"; }
  });

  // Social links
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var url = a.getAttribute("data-social") === "x" ? C.xUrl : C.telegramUrl;
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });

  // Stats
  function fmt(v) {
    if (v === null || v === undefined || v === "") return null;
    return typeof v === "number" ? v.toLocaleString("en-US") : String(v);
  }
  var anyNumber = false;
  document.querySelectorAll("[data-stat]").forEach(function (el) {
    var v = fmt(get(el.getAttribute("data-stat")));
    if (v === null) return;
    anyNumber = true;
    var num = Number(String(get(el.getAttribute("data-stat"))));
    if (!isNaN(num) && typeof get(el.getAttribute("data-stat")) === "number") {
      // count-up animation
      var start = performance.now(), dur = 1400;
      (function tick(t) {
        var p = Math.min(1, (t - start) / dur);
        el.textContent = Math.round(num * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    } else {
      el.textContent = v;
    }
  });
  if (anyNumber && C.statsAreSample) {
    document.querySelectorAll("[data-sample-note]").forEach(function (n) { n.hidden = false; });
  }

  // Holder trend chart (only drawn when real data is provided)
  var trend = C.token && C.token.holderTrend;
  if (Array.isArray(trend) && trend.length > 1) {
    var max = Math.max.apply(null, trend), min = Math.min.apply(null, trend);
    var pts = trend.map(function (v, i) {
      var x = 40 + (i * 550) / (trend.length - 1);
      var y = 230 - ((v - min) / (max - min || 1)) * 190;
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    document.getElementById("trendPath").setAttribute("d", "M" + pts.join(" L"));
    document.getElementById("chartEmpty").style.display = "none";
  }

  // Tokenomics donut + list
  var colors = ["#3aa6e0", "#8fd3f4", "#ffc24d", "#ffb3cc", "#7fd1b9", "#b8a6f0"];
  var alloc = Array.isArray(C.tokenomics) ? C.tokenomics : [];
  var list = document.getElementById("allocList");
  var hasPct = alloc.length && alloc.every(function (a) { return typeof a.pct === "number"; });
  (list ? alloc : []).forEach(function (a, i) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="nm"><span class="sw"></span><span></span></span><span class="pc"></span>';
    li.querySelector(".sw").style.background = colors[i % colors.length];
    li.querySelector(".nm span:last-child").textContent = a.label;
    li.querySelector(".pc").textContent = typeof a.pct === "number" ? a.pct + "%" : "TBD";
    list.appendChild(li);
  });
  var donut = document.getElementById("donut");
  if (alloc.length && donut) {
    var stops = [], acc = 0;
    alloc.forEach(function (a, i) {
      var share = hasPct ? a.pct : 100 / alloc.length;
      stops.push(colors[i % colors.length] + " " + acc + "% " + (acc + share) + "%");
      acc += share;
    });
    donut.style.background = "conic-gradient(" + stops.join(",") + ")";
  }

  // Copy contract address
  function copyCA(btn) {
    var text = C.contractAddress || "";
    var done = function () {
      var old = btn.textContent; btn.textContent = window.PENGU_I18N ? window.PENGU_I18N.t("Copied") : "Copied";
      var t = document.getElementById("toast"); t.textContent = window.PENGU_I18N ? window.PENGU_I18N.t("Copied!") : "Copied!"; t.classList.add("show");
      setTimeout(function () { btn.textContent = old; t.classList.remove("show"); }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, done);
    else { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta); done(); }
  }
  var c1 = document.getElementById("copyCa"); if (c1) c1.addEventListener("click", function () { copyCA(c1); });
  document.querySelectorAll("[data-copy-ca]").forEach(function (b) { b.addEventListener("click", function () { copyCA(b); }); });

  // Mobile menu
  var mb = document.getElementById("menuBtn"), nl = document.getElementById("navLinks");
  mb.addEventListener("click", function () {
    var open = nl.classList.toggle("open");
    mb.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nl.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nl.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }); });

  // Reveal on scroll
  var targets = document.querySelectorAll(".section .section-head, .stat-grid, .stats-layout, .steps, .comm-grid, .airdrop-card, .timeline, .logo-wall, .two-col, .hero-copy, .hero-art");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.05 });
    targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
  }

  // Live X follower count for the bound account
  function xHandle() {
    var url = C.xUrl || "";
    var m = url.match(/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})/i);
    return m ? m[1] : "";
  }
  function showFollowers(n) {
    var el = document.querySelector('[data-stat="influence.xFollowers"]');
    if (!el || typeof n !== "number" || !isFinite(n)) return;
    el.textContent = Math.round(n).toLocaleString("en-US");
  }
  function refreshFollowers() {
    var handle = xHandle();
    if (!handle) return;
    fetch("https://api.vxtwitter.com/" + encodeURIComponent(handle), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("bad status"); return r.json(); })
      .then(function (d) {
        if (d && typeof d.followers_count === "number") showFollowers(d.followers_count);
      })
      .catch(function () {});
  }
  refreshFollowers();
  setInterval(refreshFollowers, 60000);

  document.getElementById("year").textContent = new Date().getFullYear();
})();
