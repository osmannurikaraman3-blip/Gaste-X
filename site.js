// Çerez onayı, reklamların onaydan sonra yüklenmesi ve küçük yardımcılar
(function () {
  var KEY = "gx_consent";
  var box = document.getElementById("cookie");
  var consent = null;
  try { consent = localStorage.getItem(KEY); } catch (e) {}

  function loadAds() {
    if (!window.GX_ADS || window.__gxAds) return;
    window.__gxAds = true;
    var s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(window.GX_ADS);
    document.head.appendChild(s);
    document.querySelectorAll(".ad-slot .ad-box").forEach(function (el) {
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", window.GX_ADS);
      ins.setAttribute("data-ad-format", "auto");
      ins.setAttribute("data-full-width-responsive", "true");
      el.appendChild(ins);
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    });
  }

  if (box && consent === null) box.hidden = false;
  if (consent === "1") loadAds();

  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!(t instanceof Element)) return;
    var c = t.getAttribute("data-c");
    if (c !== null) {
      try { localStorage.setItem(KEY, c); } catch (e) {}
      box.hidden = true;
      if (c === "1") loadAds();
    }
    if (t.hasAttribute("data-cookie-settings")) {
      ev.preventDefault();
      box.hidden = false;
    }
    var copy = t.getAttribute("data-copy");
    if (copy && navigator.clipboard) {
      navigator.clipboard.writeText(copy).then(function () {
        var old = t.textContent;
        t.textContent = "Kopyalandı";
        setTimeout(function () { t.textContent = old; }, 1500);
      });
    }
  });

  // Kategori girişindeki haber sayısı sıfırdan sayarak gelir
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var n = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduce || n < 2) return;
    var t0 = null, dur = 900;
    el.textContent = "0";
    function step(t) {
      if (t0 === null) t0 = t + 800;
      var p = Math.min(1, Math.max(0, (t - t0) / dur));
      el.textContent = String(Math.round(n * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
})();
