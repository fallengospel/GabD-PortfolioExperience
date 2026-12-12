/* Small enhancements only: the pages work without this file. */
(function () {
  "use strict";

  /* Filter work cards by role */
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#cards .card"));
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      cards.forEach(function (card) {
        var roles = (card.getAttribute("data-roles") || "").split(" ");
        card.hidden = !(key === "all" || roles.indexOf(key) !== -1);
      });
    });
  });

  /* Highlight the section in view in the top bar (home page only) */
  var links = Array.prototype.slice.call(document.querySelectorAll(".bar__nav a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      if (byId[e.target.id]) byId[e.target.id].setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(byId).forEach(function (id) {
    var s = document.getElementById(id);
    if (s) io.observe(s);
  });
})();
