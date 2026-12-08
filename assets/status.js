(function () {
  var statusEls = document.querySelectorAll('.c8-status');
  var newsEls = document.querySelectorAll('.c8-news');
  if (!statusEls.length && !newsEls.length) return;

  function hideAll() {
    statusEls.forEach(function (el) { el.style.display = 'none'; });
    newsEls.forEach(function (el) {
      el.style.display = 'none';
      var sec = el.closest('[data-c8-news-section]');
      if (sec) sec.style.display = 'none';
    });
  }

  function injectStyles() {
    if (document.getElementById('c8-status-style')) return;
    var style = document.createElement('style');
    style.id = 'c8-status-style';
    style.textContent = [
      '.c8-status{background:#132238;border:1px solid rgba(14,165,233,0.35);border-radius:12px;padding:16px 18px;margin:0 auto 22px;max-width:720px;text-align:left;color:#e2e8f0;font-size:0.88rem;line-height:1.65;}',
      '.c8-status-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;}',
      '.c8-status-title{font-size:0.95rem;font-weight:700;color:#0ea5e9;display:inline-flex;align-items:center;gap:8px;}',
      '.c8-status-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,0.2);flex-shrink:0;}',
      '.c8-status-slots{list-style:none;margin:0 0 10px;padding:0;display:flex;flex-direction:column;gap:6px;}',
      '.c8-status-slots li{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:7px 10px;border-radius:8px;background:rgba(7,13,24,0.5);border:1px solid rgba(255,255,255,0.08);}',
      '.c8-status-label{color:#cbd5e1;font-size:0.84rem;}',
      '.c8-status-val{color:#86efac;font-weight:700;font-size:0.86rem;}',
      '.c8-status-meta{font-size:0.8rem;color:#94a3b8;border-top:1px dashed rgba(255,255,255,0.12);padding-top:9px;display:flex;flex-direction:column;gap:3px;}',
      '.c8-news{background:#132238;border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:18px 20px;max-width:860px;margin:0 auto;text-align:left;}',
      '.c8-news-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;}',
      '.c8-news-item{padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.08);font-size:0.88rem;line-height:1.6;}',
      '.c8-news-item:last-child{padding-bottom:0;border-bottom:none;}',
      '.c8-news-date{display:inline-block;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:0.78rem;color:#0ea5e9;margin-right:10px;}',
      '.c8-news-link{color:#e2e8f0;text-decoration:none;transition:color 0.2s;}',
      '.c8-news-link:hover{color:#7dd3fc;text-decoration:underline;}',
      '@media (max-width:640px){.c8-status,.c8-news{padding:14px 14px;}.c8-status-slots li{flex-direction:column;align-items:flex-start;gap:2px;}}'
    ].join('');
    document.head.appendChild(style);
  }

  function formatUpdated(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || ''));
    if (!m) return str ? String(str) + '更新' : '';
    return Number(m[2]) + '月' + Number(m[3]) + '日更新';
  }

  function formatDotDate(str) {
    return String(str || '').replace(/-/g, '.');
  }

  function renderStatus(el, data) {
    var slots = Array.isArray(data.slots) ? data.slots : [];
    if (!slots.length) { el.style.display = 'none'; return; }

    var head = document.createElement('div');
    head.className = 'c8-status-head';
    var title = document.createElement('div');
    title.className = 'c8-status-title';
    var dot = document.createElement('span');
    dot.className = 'c8-status-dot';
    var upd = formatUpdated(data.updated);
    title.appendChild(dot);
    title.appendChild(document.createTextNode('受付状況' + (upd ? '（' + upd + '）' : '')));
    head.appendChild(title);

    var ul = document.createElement('ul');
    ul.className = 'c8-status-slots';
    slots.forEach(function (s) {
      var li = document.createElement('li');
      var lbl = document.createElement('span');
      lbl.className = 'c8-status-label';
      lbl.textContent = s.label || '';
      var val = document.createElement('span');
      val.className = 'c8-status-val';
      val.textContent = s.text || '';
      li.appendChild(lbl);
      li.appendChild(val);
      ul.appendChild(li);
    });

    var meta = document.createElement('div');
    meta.className = 'c8-status-meta';
    if (data.hours) {
      var h = document.createElement('div');
      h.textContent = 'ご相談の時間：' + data.hours;
      meta.appendChild(h);
    }
    if (data.reply) {
      var r = document.createElement('div');
      r.textContent = data.reply;
      meta.appendChild(r);
    }

    el.innerHTML = '';
    el.appendChild(head);
    el.appendChild(ul);
    el.appendChild(meta);
    el.style.display = '';
  }

  function renderNews(el, data) {
    var items = Array.isArray(data.news) ? data.news.slice() : [];
    items.sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || ''));
    });
    items = items.slice(0, 3);
    if (!items.length) {
      el.style.display = 'none';
      var sec = el.closest('[data-c8-news-section]');
      if (sec) sec.style.display = 'none';
      return;
    }

    var ul = document.createElement('ul');
    ul.className = 'c8-news-list';
    items.forEach(function (item) {
      var li = document.createElement('li');
      li.className = 'c8-news-item';

      var dt = document.createElement('span');
      dt.className = 'c8-news-date';
      dt.textContent = formatDotDate(item.date);
      li.appendChild(dt);

      var textStr = (item.text || '') + (item.url ? ' →' : '');
      if (item.url) {
        var a = document.createElement('a');
        a.className = 'c8-news-link';
        a.href = item.url;
        a.textContent = textStr;
        li.appendChild(a);
      } else {
        var sp = document.createElement('span');
        sp.textContent = textStr;
        li.appendChild(sp);
      }
      ul.appendChild(li);
    });

    el.innerHTML = '';
    el.appendChild(ul);
    el.style.display = '';
  }

  var now = new Date();
  var ver = now.toISOString().slice(0, 10).replace(/-/g, '') + '-' + now.getTime();
  fetch('assets/status.json?v=' + encodeURIComponent(ver), { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      if (!data || typeof data !== 'object') throw new Error('Invalid JSON');
      injectStyles();
      statusEls.forEach(function (el) { renderStatus(el, data); });
      newsEls.forEach(function (el) { renderNews(el, data); });
    })
    .catch(function () {
      hideAll();
    });
})();
