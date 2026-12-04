/* eBath product configurator: turns iShop property selects into step tabs with image cards. Written without less-than characters (iShop WAF). */
(function () {
  if (window.__ebCfgDone) { return; }
  var NAVY = '#0a2540', BLUE = '#0077b6', SKY = '#0ea5e9', BG = '#f8fafd', BD = '#e2ecf5';
  function el(tag, css, text) { var e = document.createElement(tag); if (css) { e.style.cssText = css; } if (text) { e.textContent = text; } return e; }
  function money(n) { return Number(n).toLocaleString('he-IL') + ' ₪'; }
  function run() {
    var selects = Array.prototype.slice.call(document.querySelectorAll('select[id^="property_"]'));
    if (!selects.length) { return; }
    var wrap = document.querySelector('.product-properties-ul');
    if (!wrap) { return; }
    window.__ebCfgDone = true;
    var th = document.getElementById('product-thumbnails');
    if (th && th.querySelectorAll('img').length === 1) { th.style.display = 'none'; var big = document.getElementById('imgBigDIV'); if (big) { big.style.width = '100%'; big.style.maxWidth = '100%'; big.style.flex = '1 1 100%'; } }
    var steps = selects.map(function (s) {
      var box = s.closest('[data-property-id]');
      var lab = box ? box.querySelector('label') : null;
      var opts = Array.prototype.slice.call(s.options).filter(function (o) { return o.value !== ''; }).map(function (o) {
        var parts = o.text.split(' - תוספת ');
        var price = parts.length === 2 ? Number(parts[1].replace(/[^0-9.]/g, '')) : 0;
        var img = (o.getAttribute('image') || '').split('?')[0];
        return { o: o, name: parts[0].trim(), price: price, img: img };
      });
      return { s: s, box: box, title: lab ? lab.textContent.trim() : '', opts: opts };
    });
    function setVal(st, v) { st.s.value = v; if (window.jQuery) { window.jQuery(st.s).trigger('change'); } else { st.s.dispatchEvent(new Event('change', { bubbles: true })); } }
    steps.forEach(function (st, i) { var hasNone = st.opts.some(function (x) { return x.name.indexOf('ללא') === 0; }); if (!hasNone && i) { st.parent = steps[i - 1]; } });
    function shown(st) { if (!st.parent) { return true; } var pv = st.parent.s.value; var pc = null; st.parent.opts.forEach(function (x) { if (x.o.value === pv) { pc = x; } }); if (!(pc && pc.price)) { return false; } if (st.title.indexOf('\u05d2\u05d5\u05d5\u05df') === 0) { return pc.name.indexOf('\u05e4\u05dc\u05e1\u05d8\u05d9\u05e7') !== -1; } return true; }
    function syncDeps() { if (CON && jacOn() && CON.s.value) { setVal(CON, ''); } steps.forEach(function (st) { if (!st.parent) { return; } if (shown(st)) { if (!st.s.value && st.opts.length) { setVal(st, st.opts[0].o.value); } } else if (st.s.value) { setVal(st, ''); } }); }
    var JAC = null, CON = null;
    steps.forEach(function (st) { if (st.title.indexOf('ג\'קוזי') === 0) { JAC = st; } if (st.title.indexOf('קונסטרוקציה') === 0) { CON = st; } });     if (JAC) { JAC.disp = 'סוג האמבטיה'; JAC.opts.forEach(function (x) { if (x.name.indexOf('ללא') === 0) { x.disp = 'אמבטיה רגילה (ללא ג\'קוזי)'; } }); }     function T(st) { return st.disp || st.title; }     function N(x) { return x.disp || x.name; }
    function jacOn() { if (!JAC) { return false; } var v = JAC.s.value; var on = false; JAC.opts.forEach(function (x) { if (x.o.value === v && x.price) { on = true; } }); return on; }
    function vis() { return steps.filter(function (st) { return !st.parent && !(st === CON && jacOn()); }); }
    wrap.style.display = 'none';
    steps.forEach(function (st) { var d = document.getElementById('property_image_' + st.box.getAttribute('data-property-id')); if (d) { d.style.display = 'none'; d.setAttribute('data-eb-hide', '1'); } });

    var root = el('div', 'direction:rtl;font-family:inherit;color:' + NAVY + ';margin:14px 0 18px;border:1px solid ' + BD + ';border-radius:14px;background:#fff;overflow:hidden');
    root.appendChild(el('div', 'background:' + NAVY + ';color:#fff;font-weight:700;font-size:16px;padding:12px 16px', 'התאימו את האמבטיה שלכם'));     root.appendChild(el('div', 'background:#eef6fc;color:' + NAVY + ';font-size:13.5px;padding:8px 16px', 'המחיר המוצג הוא לאמבטיה בלבד. כל התוספות לבחירתכם.'));
    var tabs = el('div', 'display:flex;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid ' + BD + ';background:' + BG);
    var body = el('div', 'padding:14px 14px 16px');
    root.appendChild(tabs); root.appendChild(body);
    var summary = el('div', 'border-top:1px solid ' + BD + ';padding:12px 16px;background:' + BG + ';font-size:14px');
    root.appendChild(summary);
    wrap.parentNode.insertBefore(root, wrap);

    var cur = 0;
    function SW(n) { var M = [['\u05e9\u05d7\u05d5\u05e8', '#1b1b1b'], ['\u05dc\u05d1\u05df', '#ffffff'], ['\u05e0\u05d9\u05e7\u05dc \u05de\u05d5\u05d1\u05e8\u05e9', 'linear-gradient(135deg,#b9b9b2,#8e8e86)'], ['\u05e0\u05d9\u05e7\u05dc', 'linear-gradient(135deg,#eef1f4,#a9b0b8)'], ['\u05d1\u05e8\u05d5\u05e0\u05d6\u05d4 \u05e2\u05ea\u05d9\u05e7\u05d4', 'linear-gradient(135deg,#c8b27a,#8f7a40)'], ['\u05d1\u05e8\u05d5\u05e0\u05d6\u05d4 \u05d0\u05d3\u05d5\u05de\u05d4', 'linear-gradient(135deg,#d99a78,#9c5a3c)'], ['\u05d6\u05d4\u05d1', 'linear-gradient(135deg,#f3dc8a,#c9a227)']]; var c = '#c9d6e3'; M.some(function (m) { if (n.indexOf(m[0]) !== -1) { c = m[1]; return true; } return false; }); return c; }
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function spin(d, sel) { if (sel || still || !d.animate) { return; } d.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 2600, iterations: Infinity }); }
    function chosen(st) { var v = st.s.value; var f = null; st.opts.forEach(function (x) { if (x.o.value === v) { f = x; } }); return f; }
    function pick(st, x) {
      setVal(st, x.o.value);
      syncDeps();
      steps.forEach(function (s2) { var d = document.getElementById('property_image_' + s2.box.getAttribute('data-property-id')); if (d) { d.style.display = 'none'; } });
      draw(); setTimeout(drawSummary, 80);
    }
    function drawTabs() {
      tabs.innerHTML = '';
      var narrow = 520 > (root.getBoundingClientRect().width || 999);
      tabs.style.flexWrap = narrow ? 'wrap' : 'nowrap';
      tabs.style.overflowX = narrow ? 'visible' : 'auto';
      vis().forEach(function (st, i) {
        var on = i === cur;
        var c = chosen(st);
        var done = c && c.price !== 0;
        var t = el('button', (narrow ? 'flex:1 1 25%;min-width:0;' : 'flex:1 1 0;min-width:64px;') + 'border:0;background:' + (on ? '#fff' : 'transparent') + ';border-bottom:3px solid ' + (on ? SKY : 'transparent') + ';padding:' + (narrow ? '8px 3px 7px' : '10px 8px 8px') + ';cursor:pointer;font:inherit;color:' + NAVY + ';display:flex;flex-direction:column;align-items:center');
        t.type = 'button';
        var n = el('span', 'width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;margin-bottom:4px;background:' + (on ? NAVY : (done ? SKY : '#fff')) + ';color:' + (on || done ? '#fff' : NAVY) + ';border:1px solid ' + (on ? NAVY : BD), String(i + 1));
        t.appendChild(n);
        t.appendChild(el('span', 'font-size:12.5px;line-height:1.25;text-align:center;font-weight:' + (on ? '700' : '400'), T(st)));
        t.addEventListener('click', function () { cur = i; draw(); });
        tabs.appendChild(t);
      });
    }
    function drawBody() {
      body.innerHTML = '';
      var V = vis(); if (cur > V.length - 1) { cur = V.length - 1; }
      var st = V[cur];
      body.appendChild(el('div', 'font-size:13px;color:' + BLUE, 'שלב ' + (cur + 1) + ' מתוך ' + V.length));
      body.appendChild(el('div', 'font-size:19px;font-weight:700;margin:2px 0 12px', T(st)));
      var c = chosen(st);
      var pills = el('div', 'display:flex;flex-direction:column;margin-bottom:6px');
      var grid = el('div', 'display:flex;flex-wrap:wrap;margin:0 -5px');
      var dflt = null; st.opts.forEach(function (x) { if (!dflt && x.price === 0) { dflt = x; } });
      st.opts.forEach(function (x) {
        var sel = c ? c === x : x === dflt;
        if (!x.img) {
          var p = el('button', 'display:flex;align-items:center;width:100%;margin:0 0 8px;background:#fff;border:' + (sel ? '1.5px solid ' + NAVY : '1px solid ' + BD) + ';border-radius:12px;padding:12px 14px;cursor:pointer;font:inherit;color:' + NAVY + ';text-align:right;box-shadow:' + (sel ? '0 3px 10px #0a25401a' : 'none'));
          p.type = 'button';
          var dot = el('span', 'flex:none;width:24px;height:24px;border-radius:50%;margin-left:12px;display:flex;align-items:center;justify-content:center;font-size:13px;color:#fff;' + (sel ? 'background:' + NAVY + ';border:2px solid ' + NAVY : 'border:2.5px dashed ' + BLUE + ';background:#fff'), sel ? '✓' : '');
          spin(dot, sel);
          p.appendChild(dot);
          p.appendChild(el('span', 'flex:1;font-size:15px;font-weight:' + (sel ? '700' : '500'), N(x)));
          p.appendChild(el('span', 'flex:none;font-size:15px;font-weight:700;margin-right:10px;color:' + (x.price ? BLUE : '#7a8aa0'), x.price ? '+ ' + money(x.price) : 'ללא תוספת'));
          p.addEventListener('click', function () { pick(st, x); });
          pills.appendChild(p);
          return;
        }
        var card = el('button', 'flex:1 1 140px;max-width:220px;margin:5px;background:#fff;border:' + (sel ? '2px solid ' + NAVY : '1px solid ' + BD) + ';border-radius:12px;padding:8px 8px 10px;cursor:pointer;font:inherit;color:' + NAVY + ';text-align:center;position:relative;box-shadow:' + (sel ? '0 4px 14px #0a254022' : 'none'));
        card.type = 'button';
        var ph = el('div', 'height:140px;border-radius:8px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:8px');
        var im = el('img', 'width:100%;height:140px;object-fit:contain'); im.src = x.img; im.alt = x.name; im.loading = 'lazy'; ph.appendChild(im);
        card.appendChild(ph);
        card.appendChild(el('div', 'font-size:14px;font-weight:600;line-height:1.35;min-height:38px', N(x)));
        card.appendChild(el('div', 'font-size:15px;font-weight:700;margin-top:6px;color:' + BLUE, '+ ' + money(x.price)));
        var dt = el('span', 'position:absolute;top:8px;right:8px;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;' + (sel ? 'background:' + NAVY + ';border:2px solid ' + NAVY : 'border:2.5px dashed ' + BLUE + ';background:#fff'), sel ? '✓' : '');
        spin(dt, sel);
        card.appendChild(dt);
        card.addEventListener('click', function () { pick(st, x); });
        grid.appendChild(card);
      });
      if (pills.childNodes.length) { body.appendChild(pills); }
      if (grid.childNodes.length) { body.appendChild(grid); }
      steps.forEach(function (d) {
        if (d.parent !== st || !shown(d)) { return; }
        var pc = chosen(st);
        var box = el('div', 'margin-top:12px;padding:12px 14px;border:1px solid ' + BD + ';border-radius:12px;background:' + BG);
        box.appendChild(el('div', 'font-size:15px;font-weight:700;margin-bottom:10px', d.title + (pc ? ' \u2013 ' + pc.name : '')));
        var row = el('div', 'display:flex;flex-wrap:wrap');
        var dc = chosen(d);
        d.opts.forEach(function (x) {
          var on = dc === x;
          var b = el('button', 'display:flex;align-items:center;margin:0 0 0 10px;background:#fff;border:' + (on ? '2px solid ' + NAVY : '1px solid ' + BD) + ';border-radius:24px;padding:8px 14px 8px 16px;cursor:pointer;font:inherit;color:' + NAVY + ';font-weight:' + (on ? '700' : '500'));
          b.type = 'button';
          if (x.img) { b.style.flexDirection = 'column'; b.style.borderRadius = '12px'; b.style.padding = '8px 10px'; b.style.margin = '0 0 10px 10px'; b.style.width = '104px'; var im = el('img', 'width:72px;height:72px;object-fit:contain;margin-bottom:6px'); im.src = x.img; im.alt = x.name; im.loading = 'lazy'; b.appendChild(im); } else {
          var sw = SW(x.name);
          b.appendChild(el('span', 'width:20px;height:20px;border-radius:50%;margin-left:8px;background:' + sw + ';border:2px solid ' + (on ? NAVY : '#9fb1c7'))); }
          b.appendChild(el('span', x.img ? 'font-size:13px;text-align:center;line-height:1.3' : '', x.name + (on ? ' ✓' : ''))); if (x.price) { b.appendChild(el('span', (x.img ? 'margin-top:3px;' : 'margin-right:6px;') + 'font-size:13px;color:' + BLUE + ';font-weight:700', '+ ' + money(x.price))); }
          b.addEventListener('click', function () { pick(d, x); });
          row.appendChild(b);
        });
        box.appendChild(row);
        body.appendChild(box);
      });
      var last = cur === V.length - 1;
      var nx = el('button', 'display:block;width:100%;margin-top:14px;border:1.5px solid ' + NAVY + ';background:' + (last ? NAVY : '#fff') + ';color:' + (last ? '#fff' : NAVY) + ';border-radius:10px;padding:12px;font:inherit;font-weight:700;font-size:16px;cursor:pointer', last ? 'סיום – למעבר להזמנה' : 'הבא: ' + V[cur + 1].title + ' ←');
      nx.type = 'button';
      nx.addEventListener('click', function () {
        if (last) { var b = document.querySelector('.properties-button, .order-button, #AddToCartBtn'); if (b && b.scrollIntoView) { b.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
        else { cur = cur + 1; draw(); }
      });
      body.appendChild(nx);
    }
    function drawSummary() {
      summary.innerHTML = '';
      var any = false;
      steps.forEach(function (st) { if (st.parent) { return; } var c = chosen(st); if (c && c.price) { any = true; var r = el('div', 'display:flex;justify-content:space-between;padding:2px 0'); var sub = ''; var add = 0; steps.forEach(function (d) { if (d.parent === st && shown(d)) { var dc = chosen(d); if (dc) { sub = sub + ' (' + dc.name + ')'; add = add + dc.price; } } }); r.appendChild(el('span', '', T(st) + ': ' + N(c) + sub)); r.appendChild(el('span', 'font-weight:700;white-space:nowrap;margin-right:10px', '+ ' + money(c.price + add))); summary.appendChild(r); } });
      if (!any) { summary.appendChild(el('div', 'color:#7a8aa0', 'אמבטיה בלבד, ללא תוספות. המחיר מתעדכן לפי הבחירות.')); }
      var pp = document.querySelector('.properties-price');
      var tot = pp ? Number((pp.textContent.match(/[0-9][0-9,.]*/) || ['0'])[0].replace(/,/g, '')) : 0;
      if (tot) { var tr = el('div', 'display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid ' + BD + ';margin-top:8px;padding-top:8px'); tr.appendChild(el('span', 'font-weight:700', '\u05de\u05d7\u05d9\u05e8 \u05db\u05d5\u05dc\u05dc \u05de\u05e2\u05f4\u05de')); tr.appendChild(el('span', 'font-weight:800;font-size:22px;color:' + NAVY, money(Math.round(tot)))); summary.appendChild(tr); }
      summary.appendChild(el('div', 'color:#5b6b80;font-size:12px;margin-top:6px', 'הובלה משולמת ישירות למוביל ואינה נגבית באתר.'));
    }
    var acted = false;
    function draw() { drawTabs(); drawBody(); drawSummary(); if (acted) { var a = tabs.children[cur]; if (a && a.scrollIntoView) { a.scrollIntoView({ block: 'nearest', inline: 'center' }); } } acted = true; }
    syncDeps(); draw(); setTimeout(drawSummary, 300);
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();
