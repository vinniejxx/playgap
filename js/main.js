/* 游隙 PLAYGAP · 全站公共交互
   1. 移动端汉堡菜单展开/收起
   2. 返回顶部按钮
   3. 页脚年份
*/
(function () {
  'use strict';

  /* ---------- mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var toggleText = toggle ? toggle.querySelector('.nav-toggle__text') : null;

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    if (toggleText) toggleText.textContent = open ? '收起' : '菜单';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setNav(!nav.classList.contains('is-open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setNav(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setNav(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) setNav(false);
    });
  }

  /* ---------- back to top ---------- */
  var topButton = document.querySelector('.back-to-top');
  if (topButton) {
    var updateTopButton = function () {
      topButton.classList.toggle('is-visible', window.scrollY > 480);
    };

    window.addEventListener('scroll', updateTopButton, { passive: true });
    updateTopButton();

    topButton.addEventListener('click', function () {
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
