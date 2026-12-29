// 補回遺失的檔案：選單平滑捲動，手機版點選後自動收合
$(function () {
  $('a.page-scroll').on('click', function (e) {
    var t = $($(this).attr('href'));
    if (!t.length) return;
    e.preventDefault();
    $('html, body').stop().animate({ scrollTop: t.offset().top - 50 }, 800, 'easeInOutExpo');
  });
  $('.navbar-collapse a').on('click', function () { $('.navbar-toggle:visible').not('.collapsed').click(); });
});
