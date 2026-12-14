/* IRSL 홈페이지 스크립트: 메뉴, 메인 슬라이드, 논문 검색, 사진 필터, 사진 확대 보기 */
(function () {
  'use strict';
  var mobile = window.matchMedia('(max-width: 1000px)');

  /* ---------- 다크 모드 ---------- */
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-toggle');
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- 장비 사양 탭 ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var nt = tabs[(i + d + tabs.length) % tabs.length];
        select(nt); nt.focus();
      });
    });
  });

  /* ---------- 모바일 메뉴 ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    });
  }

  /* ---------- 드롭다운 (모바일은 탭으로 펼침, 데스크톱은 클릭도 지원) ---------- */
  var parents = document.querySelectorAll('.nav-parent');
  parents.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var open = !item.classList.contains('is-open');
      if (!mobile.matches) {
        document.querySelectorAll('.has-children.is-open').forEach(function (o) {
          if (o !== item) { o.classList.remove('is-open'); o.querySelector('.nav-parent').setAttribute('aria-expanded', 'false'); }
        });
      }
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  // 모바일 메뉴를 열면 현재 페이지가 속한 그룹을 펼쳐 둠
  if (mobile.matches) {
    document.querySelectorAll('.has-children.is-active').forEach(function (i) {
      i.classList.add('is-open');
      i.querySelector('.nav-parent').setAttribute('aria-expanded', 'true');
    });
  }
  document.addEventListener('click', function (e) {
    if (mobile.matches) return;
    if (!e.target.closest('.has-children')) {
      document.querySelectorAll('.has-children.is-open').forEach(function (o) {
        o.classList.remove('is-open'); o.querySelector('.nav-parent').setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* ---------- 메인 사진 슬라이드 ---------- */
  var show = document.querySelector('[data-slideshow]');
  if (show) {
    var slides = show.querySelectorAll('.hero-slide');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (slides.length > 1 && !reduce) {
      var idx = 0;
      setInterval(function () {
        if (document.hidden) return;
        slides[idx].classList.remove('is-active');
        idx = (idx + 1) % slides.length;
        var img = slides[idx].querySelector('img');
        if (img) img.loading = 'eager';
        slides[idx].classList.add('is-active');
      }, 5000);
    }
  }

  /* ---------- 논문 검색 ---------- */
  var search = document.getElementById('pub-search');
  if (search) {
    var items = document.querySelectorAll('.pub-item');
    var years = document.querySelectorAll('[data-year]');
    var empty = document.getElementById('pub-empty');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var hit = !q || li.getAttribute('data-search').indexOf(q) !== -1;
        li.hidden = !hit;
        if (hit) shown++;
      });
      years.forEach(function (sec) {
        sec.hidden = !sec.querySelector('.pub-item:not([hidden])');
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  /* ---------- 사진첩 필터 ---------- */
  var chips = document.querySelectorAll('.chip-btn[data-filter]');
  if (chips.length) {
    var albums = document.querySelectorAll('.album[data-category]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        albums.forEach(function (a) {
          a.hidden = !(f === 'all' || a.getAttribute('data-category') === f);
        });
      });
    });
  }

  /* ---------- 사진 확대 보기 (라이트박스) ---------- */
  var triggers = document.querySelectorAll('[data-lightbox]');
  if (triggers.length) {
    var lang = document.documentElement.lang;
    var label = lang === 'en' ? { close: 'Close', prev: 'Previous', next: 'Next' } : { close: '닫기', prev: '이전', next: '다음' };
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button class="lb-btn lb-close" type="button" aria-label="' + label.close + '">&times;</button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="' + label.prev + '">&#8249;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lb-btn lb-next" type="button" aria-label="' + label.next + '">&#8250;</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('figcaption');
    var group = [], pos = 0, lastFocus = null;

    function render() {
      var el = group[pos];
      lbImg.src = el.getAttribute('data-lightbox');
      lbImg.alt = el.getAttribute('data-caption') || '';
      lbCap.textContent = (el.getAttribute('data-caption') || '') + (group.length > 1 ? '  (' + (pos + 1) + ' / ' + group.length + ')' : '');
      lb.querySelector('.lb-prev').hidden = group.length < 2;
      lb.querySelector('.lb-next').hidden = group.length < 2;
    }
    function open(el) {
      var g = el.getAttribute('data-group');
      group = g ? Array.prototype.slice.call(document.querySelectorAll('[data-group="' + g + '"]')) : [el];
      pos = Math.max(0, group.indexOf(el));
      lastFocus = el;
      render();
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    }
    function close() {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
      lbImg.removeAttribute('src');
      if (lastFocus) lastFocus.focus();
    }
    function step(d) { pos = (pos + d + group.length) % group.length; render(); }

    triggers.forEach(function (el) { el.addEventListener('click', function () { open(el); }); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft' && group.length > 1) step(-1);
      if (e.key === 'ArrowRight' && group.length > 1) step(1);
    });
  }
})();
