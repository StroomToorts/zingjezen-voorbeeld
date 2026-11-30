(function () {
  var b = document.querySelector('.burger');
  var nav = document.querySelector('.menu nav');
  function plaats() { var k = document.querySelector('.kop').getBoundingClientRect(); nav.style.top = (k.top + 58) + 'px'; }
  b.addEventListener('click', function () { plaats(); document.body.classList.toggle('menu-open'); });
  document.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); document.body.classList.remove('menu-open'); }); });
})();
