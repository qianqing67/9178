/* ===========================================================
   个人教学网站 · 交互脚本
   1. 区块滚动淡入（IntersectionObserver + .show）
   2. 数据统计数字滚动
   3. 导航当前区块高亮
   4. 页脚年份
   =========================================================== */
   (function () {
    'use strict';
  
    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
    /* ---------------- 1. 滚动淡入 ---------------- */
    var revealEls = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window && revealEls.length) {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -80px 0px'
      });
  
      Array.prototype.forEach.call(revealEls, function (el) {
        revealObserver.observe(el);
      });
    } else {
      // 不支持时直接显示全部内容
      Array.prototype.forEach.call(revealEls, function (el) {
        el.classList.add('show');
      });
    }
  
    /* ---------------- 2. 数字滚动 ---------------- */
    var counters = document.querySelectorAll('.js-count');
  
    function runCounter(el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;
  
      if (prefersReducedMotion) {
        el.textContent = String(target);
        return;
      }
  
      var duration = 1400;
      var startTime = null;
  
      function tick(now) {
        if (startTime === null) startTime = now;
        var progress = Math.min((now - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = String(target);
        }
      }
  
      window.requestAnimationFrame(tick);
    }
  
    if ('IntersectionObserver' in window && counters.length) {
      var countObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.6 });
  
      Array.prototype.forEach.call(counters, function (el) {
        countObserver.observe(el);
      });
    }
  
    /* ---------------- 3. 导航当前区块高亮 ---------------- */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  
    var watchedSections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute('href'));
      })
      .filter(function (section) { return !!section; });
  
    if ('IntersectionObserver' in window && watchedSections.length) {
      var navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = '#' + entry.target.id;
  
          navLinks.forEach(function (link) {
            if (link.getAttribute('href') === id) {
              link.classList.add('is-active');
            } else {
              link.classList.remove('is-active');
            }
          });
        });
      }, {
        threshold: 0,
        rootMargin: '-45% 0px -45% 0px'
      });
  
      watchedSections.forEach(function (section) {
        navObserver.observe(section);
      });
    }
  
    /* ---------------- 4. 页脚年份 ---------------- */
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  })();
  