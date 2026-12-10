// Filter pills on the Writing page. No tracking, no outside code.
(function () {
  var bar = document.querySelector('.filters');
  if (!bar) return;
  var pills = bar.querySelectorAll('.pill');
  var cards = document.querySelectorAll('.archive .card');
  var empty = document.querySelector('[data-empty]');
  bar.hidden = false;

  function apply(slug) {
    var shown = 0;
    pills.forEach(function (p) { p.setAttribute('aria-pressed', p.dataset.filter === slug ? 'true' : 'false'); });
    cards.forEach(function (c) {
      var match = slug === 'all' || c.dataset.pillar === slug;
      c.hidden = !match;
      if (match) shown++;
    });
    if (empty) empty.hidden = shown !== 0 || cards.length === 0;
  }

  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('.pill');
    if (!btn) return;
    var slug = btn.dataset.filter;
    apply(slug);
    var url = new URL(window.location);
    if (slug === 'all') url.searchParams.delete('pillar'); else url.searchParams.set('pillar', slug);
    history.replaceState(null, '', url);
  });

  var start = new URLSearchParams(window.location.search).get('pillar');
  var valid = Array.prototype.some.call(pills, function (p) { return p.dataset.filter === start; });
  apply(valid ? start : 'all');
})();
