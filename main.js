/* site scripts */
(function () {
  document.addEventListener('DOMContentLoaded', function () {

    /* brand fades in on scroll (home page only) */
    var nav = document.getElementById('navbar');
    if (nav && nav.classList.contains('at-top')) {
      var onScroll = function () {
        nav.classList.toggle('at-top', window.scrollY < 90);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* news show rest / show less */
    var toggle = document.getElementById('toggleNews');
    var more = document.getElementById('moreNews');
    if (toggle && more) {
      toggle.addEventListener('click', function () {
        var hidden = more.classList.toggle('news-hidden');
        toggle.textContent = hidden ? 'Show rest \u2193' : 'Show less \u2191';
      });
    }
  });
})();
