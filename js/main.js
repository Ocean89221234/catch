// 作品篩選
(function () {
  var bar = document.querySelector('.filters');
  if (!bar) return;
  var works = document.querySelectorAll('.work');
  bar.hidden = false;
  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    bar.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    document.querySelector('.board').classList.toggle('filtered', btn.dataset.f !== 'all');
    works.forEach(function (w) {
      w.hidden = btn.dataset.f !== 'all' && w.dataset.group !== btn.dataset.f;
    });
  });
})();
