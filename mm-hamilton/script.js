/* MM Hamilton — all behaviour. Facts come from config.js, not from here. */
(function () {
  'use strict';
  var C = window.MM || {};

  function el(id) { return document.getElementById(id); }
  function set(id, val) { var e = el(id); if (e && val != null) e.innerHTML = val; }
  function attr(id, name, val) { var e = el(id); if (e && val != null) e.setAttribute(name, val); }

  var addr2 = (C.addressLine1 || '') + '<br>' + (C.suburb || '');
  var addr1 = (C.addressLine1 || '') + ', ' + (C.suburb || '');
  var hoursFull = (C.tradingDays || '') + ', ' + (C.tradingHours || '');
  var telHref = 'tel:' + String(C.phone || '').replace(/\s/g, '');
  var mapHref = 'https://maps.google.com/?q=' + encodeURIComponent(C.mapsQuery || addr1);

  /* ---------- fill the page from config ---------- */
  set('openDateText', C.openingDateText);
  set('openAddrText', C.suburb);
  set('addrLine', addr2);
  set('factDate', C.openingDateText);
  set('factTime', C.openingTimeText);
  set('factAddr', addr2);
  set('factHours', C.tradingHours);
  set('enquireName', C.enquiryName);
  set('enquireRole', C.enquiryRole);
  set('footAddr', addr1);
  set('footPhone', C.phone);
  set('footEmail', C.branchEmail);
  set('footHours', hoursFull);
  attr('footPhone', 'href', telHref);
  attr('footEmail', 'href', 'mailto:' + C.branchEmail);
  attr('mapBtn', 'href', mapHref);
  attr('closeMap', 'href', mapHref);
  attr('barCall', 'href', telHref);
  attr('barDir', 'href', mapHref);

  var yr = el('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- enquiry mailto ---------- */
  var enquire = el('enquireBtn');
  if (enquire && C.enquiryEmail) {
    enquire.href = 'mailto:' + C.enquiryEmail +
      '?subject=' + encodeURIComponent(C.enquirySubject || 'Account enquiry') +
      '&body=' + encodeURIComponent(C.enquiryBody || '');
  }
  var addrLink = el('enquireAddr');
  if (addrLink && C.enquiryEmail) {
    addrLink.textContent = C.enquiryEmail;
    addrLink.href = 'mailto:' + C.enquiryEmail;
  }

  /* ---------- social icons, only for the ones with a URL ---------- */
  var ICONS = {
    facebook:  '<path d="M14 8.5V7a1.5 1.5 0 011.5-1.5H17V2.6A15 15 0 0014.6 2.4C12.2 2.4 10.5 3.9 10.5 6.7v1.8H8V12h2.5v9h3.5v-9h2.6l.4-3.5H14z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="17.4" cy="6.6" r="1.2"/>',
    linkedin:  '<path d="M4.5 9H8v11H4.5zM6.2 3.2a2 2 0 110 4 2 2 0 010-4zM10.5 9H14v1.5a3.8 3.8 0 013.4-1.8c3 0 3.6 1.9 3.6 4.6V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20h-3.5z"/>'
  };
  var LABELS = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' };

  function renderSocial(node) {
    if (!node || !C.social) return;
    var html = '';
    Object.keys(ICONS).forEach(function (k) {
      var url = C.social[k];
      if (!url) return;
      html += '<li><a class="social__link" href="' + url + '" target="_blank" rel="noopener"' +
              ' aria-label="' + LABELS[k] + '">' +
              '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ICONS[k] + '</svg></a></li>';
    });
    node.innerHTML = html;
    if (!html) node.remove();
  }
  renderSocial(el('social'));
  renderSocial(el('socialFooter'));

  /* ---------- countdown ---------- */
  var cd = el('countdown');
  var target = C.openingISO ? new Date(C.openingISO) : null;
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function tick() {
    if (!cd || !target || isNaN(target)) return;
    var diff = target - new Date();
    if (diff <= 0) {
      cd.classList.add('is-open');
      var d = el('openDateText');
      if (d) d.textContent = C.openMessage || "We're open.";
      clearInterval(timer);
      return;
    }
    var s = Math.floor(diff / 1000);
    var q = function (k) { return cd.querySelector('[data-cd="' + k + '"]'); };
    q('days').textContent = Math.floor(s / 86400);
    q('hours').textContent = pad(Math.floor((s % 86400) / 3600));
    q('mins').textContent = pad(Math.floor((s % 3600) / 60));
    q('secs').textContent = pad(s % 60);
  }
  var timer = setInterval(tick, 1000);
  tick();

  /* ---------- calendar file ---------- */
  var calBtn = el('calendarBtn');
  if (calBtn && target && !isNaN(target)) {
    var end = new Date(target.getTime() + 3 * 60 * 60 * 1000);
    var fmt = function (dt) { return dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; };
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MM Hamilton//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:opening-2026-09-07@mmhamiltonopening.com',
      'DTSTAMP:' + fmt(new Date()),
      'DTSTART:' + fmt(target),
      'DTEND:' + fmt(end),
      'SUMMARY:MM Hamilton opening day',
      'LOCATION:' + addr1,
      'DESCRIPTION:MM Albion is now MM Hamilton. Doors at ' + (C.openingTimeText || '') + '. BBQ breakfast on.',
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:MM Hamilton opens tomorrow', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    calBtn.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
  }

  /* ---------- sticky nav + mobile bar reveal ---------- */
  var nav = el('nav');
  var bar = el('mobilebar');
  var onScroll = function () {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('is-stuck', y > 40);
    if (bar) bar.classList.toggle('is-up', y > window.innerHeight * 0.55);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- skip the hero video on phones and on slow or metered links ---------- */
  (function () {
    var v = document.querySelector('.hero__video');
    if (!v) return;
    var conn = navigator.connection || {};
    var thrifty = conn.saveData === true || /2g/.test(conn.effectiveType || '');
    var small = window.matchMedia('(max-width:767px)').matches;
    if (small || thrifty) {
      var poster = small ? '/img/hero-mobile.jpg' : v.getAttribute('poster');
      var fill = document.createElement('div');
      fill.className = 'hero__video';
      fill.style.cssText = 'background:#323233 center/cover no-repeat' + (poster ? " url('" + poster + "')" : '');
      v.replaceWith(fill);
    }
  })();

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var node = e.target;
        var i = Array.prototype.indexOf.call(node.parentElement.children, node);
        setTimeout(function () { node.classList.add('in'); }, Math.min(i, 5) * 70);
        io.unobserve(node);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (e) { io.observe(e); });
  }

  /* ---------- hide image placeholders that aren't there yet ---------- */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () { img.style.opacity = '0'; });
  });
})();
