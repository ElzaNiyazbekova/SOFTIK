/* Section-aware language switching.
 * Language links ship with a "#home" fallback (works without JavaScript).
 * This script rewrites each link's href to "<language folder>#<current section>".
 * "Current section" comes from: the URL hash on load, hashchange (nav clicks / deep links),
 * and scrolling. No storage, cookies or network requests are used. */
(function () {
  "use strict";
  var links = document.querySelectorAll("a[data-lang-base]");
  var sections = document.querySelectorAll("main > section[id]");
  if (!links.length || !sections.length) { return; }
  var ids = Array.prototype.map.call(sections, function (s) { return s.id; });
  var current = "";
  var lockUntil = 0;
  var ticking = false;

  function update(id) {
    if (ids.indexOf(id) === -1 || id === current) { return; }
    current = id;
    Array.prototype.forEach.call(links, function (a) {
      a.setAttribute("href", a.getAttribute("data-lang-base") + "#" + id);
    });
  }
  function hashId() {
    try { return decodeURIComponent(window.location.hash.slice(1)); } catch (e) { return ""; }
  }
  function fromScroll() {
    var line = 64; /* a section counts as current once its top is within 64px of the viewport top */
    var found = ids[0];
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      found = ids[ids.length - 1];
    } else {
      Array.prototype.forEach.call(sections, function (s) {
        if (s.getBoundingClientRect().top <= line) { found = s.id; }
      });
    }
    update(found);
  }
  window.addEventListener("hashchange", function () {
    lockUntil = Date.now() + 900; /* let a clicked link win over smooth-scroll updates */
    update(hashId());
  });
  window.addEventListener("scroll", function () {
    if (ticking || Date.now() < lockUntil) { return; }
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; fromScroll(); });
  }, { passive: true });

  if (ids.indexOf(hashId()) !== -1) {
    lockUntil = Date.now() + 900; /* the browser is still jumping to the deep-linked section */
    update(hashId());
  } else {
    fromScroll();
  }
})();
