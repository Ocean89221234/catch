(function () {
  'use strict';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); }, R = Math.random, TAU = 6.2832;
  function fit(c) { var d = Math.min(devicePixelRatio || 1, 1.5), g = c.getContext('2d'); c.width = c.clientWidth * d; c.height = c.clientHeight * d; g.setTransform(d, 0, 0, d, 0, 0); return g; }
  function sprite(stops) { var c = document.createElement('canvas'); c.width = c.height = 128; var g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(function (s) { q.addColorStop(s[0], s[1]); }); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return c; }
  var FIRE = sprite([[0, 'rgba(255,240,200,1)'], [.25, 'rgba(255,170,70,.8)'], [.6, 'rgba(255,80,20,.3)'], [1, 'rgba(120,20,0,0)']]), SMK = sprite([[0, 'rgba(38,30,28,.6)'], [.5, 'rgba(38,30,28,.32)'], [1, 'rgba(38,30,28,0)']]);

  /* 主視覺：餘燼、曳光彈、遠方爆炸 */
  var fx = $('fx'), g, W, H, em = [], tr = [], ex = [], nx = 1, mx = 0, my = 0, px = 0, py = 0, on = false, last = 0;
  function size() { g = fit(fx); W = fx.clientWidth; H = fx.clientHeight; }
  function spark(a) { return { x: R() * W, y: a ? R() * H : H + 10, v: 40 + R() * 130, s: .7 + R() * R() * 3.2, p: R() * 6, w: 10 + R() * 50 }; }
  function frame(t) {
    t /= 1000; var d = Math.min(.05, t - last); last = t;
    px += (mx - px) * .05; py += (my - py) * .05; $('herobg').style.transform = 'translate(' + px * -26 + 'px,' + py * -14 + 'px) scale(1.02)';
    g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
    if (t > nx) { nx = t + 1.6 + R() * 2.6; ex.push({ x: W * (.05 + R() * .9), y: H * (.7 + R() * .1), a: 0, r: H * (.16 + R() * .2) }); }
    if (R() < d * 1.6) { var l = R() > .5; tr.push({ x: l ? -60 : W + 60, y: H * (.45 + R() * .35), v: (l ? 1 : -1) * (1500 + R() * 900), k: (R() - .6) * 260, n: 0 }); }
    ex = ex.filter(function (e) { e.a += d; var k = e.a / 1.3, o = Math.max(0, 1 - k); g.globalAlpha = o * .8; var r = e.r * (.55 + Math.sqrt(k) * .8); g.drawImage(FIRE, e.x - r, e.y - r, r * 2, r * 2); return k < 1; });
    g.lineCap = 'round';
    tr = tr.filter(function (b) { b.x += b.v * d; b.y += b.k * d; g.globalAlpha = 1; g.strokeStyle = '#ffd08a'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x - b.v * .045, b.y - b.k * .045); g.stroke(); return b.x > -200 && b.x < W + 200; });
    em.forEach(function (e, i) {
      e.y -= e.v * d; e.x += (Math.sin(t * 1.4 + e.p) * e.w + 26) * d; if (e.y < -10) em[i] = spark();
      g.globalAlpha = .45 + Math.sin(t * 9 + e.p * 7) * .35 + .15; g.fillStyle = e.s > 2 ? '#ffe0a6' : '#ff9440'; g.fillRect(e.x, e.y, e.s, e.s * 1.7);
      if (e.s > 2.2) { g.globalAlpha *= .4; g.drawImage(FIRE, e.x - 12, e.y - 12, 26, 26); }
    });
    g.globalAlpha = 1; if (on) requestAnimationFrame(frame);
  }
  size(); for (var i = 0; i < Math.min(170, W / 7); i++) em.push(spark(true));
  if (!still) {
    new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !on) { on = true; last = performance.now() / 1000; requestAnimationFrame(frame); } on = v; }).observe(fx);
    addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    addEventListener('resize', size);
  }

  /* 戰場切換 */
  var M = [['焦土之城', '整座城市都在燃燒。每一棟樓都能打穿，也都可能倒在你頭上。'], ['白色死線', '暴風雪吞掉一切聲音。等你看見敵人，他已經看你很久了。'], ['熔金沙海', '四十八度高溫，戰車輾過一切。沒有掩體，只有更大的砲。'], ['黑潮灣', '暴雨、斷電、探照燈。整片海岸只剩槍口的火光。']];
  var tb = document.querySelectorAll('.thumbs button'), vw = document.querySelectorAll('.views img');
  tb.forEach(function (b, n) { b.addEventListener('click', function () { tb.forEach(function (o, k) { o.setAttribute('aria-pressed', k === n); vw[k].classList.toggle('on', k === n); }); $('mt').textContent = M[n][0]; $('md').textContent = M[n][1]; }); });

  /* 呼叫支援：戰機掠過、連環爆炸、畫面震動 */
  var bt = $('strike'), bm = $('boom'), lg = $('log'), JET = new Path2D('M0 62 60 50 130 44C150 30 190 26 214 40L300 40 350 0H376L362 44 410 52V66L300 74 180 78 60 72ZM170 58 250 118H290L262 58ZM330 62 370 92H392L372 60Z');
  bt.addEventListener('click', function () {
    var pad = function (n) { return ('0' + Math.floor(n)).slice(-2); };
    $('co').textContent = '25°0' + Math.floor(R() * 9) + '′' + pad(R() * 60) + '″ N 121°3' + Math.floor(R() * 9) + '′' + pad(R() * 60) + '″ E';
    if (still) { lg.textContent = '轟炸完成，目標已清除'; return; }
    bt.disabled = true; lg.textContent = '收到座標，戰機進場'; bm.style.display = 'block';
    var c = fit(bm), w = innerWidth, h = innerHeight, s = Math.max(.9, w / 1100), t0 = performance.now(), P = [], B = [], k;
    for (k = 0; k < 6; k++) B.push({ t: 1.05 + k * .2, x: w * (.92 - k * .165), y: h * (.74 + (k % 2) * .1), d: 0 });
    (function step(n) {
      var t = (n - t0) / 1000, q = 0; c.clearRect(0, 0, w, h);
      B.forEach(function (b) {
        if (t < b.t) return;
        if (!b.d) { b.d = 1; if (b === B[2]) lg.textContent = '命中目標'; for (var i = 0; i < 46; i++) { var a = -R() * Math.PI, v = (90 + R() * 620) * s; P.push({ x: b.x, y: b.y, vx: Math.cos(a) * v * .7, vy: Math.sin(a) * v, r: (16 + R() * R() * 110) * s, b: t, l: .6 + R() * 1.5, f: i % 2 === 0 }); } }
        q = Math.max(q, 1 - (t - b.t) / .9);
      });
      [0, 1].forEach(function (o) { P.forEach(function (p) {
        if (+p.f !== o) return; var a = (t - p.b) / p.l; if (a > 1) return; p.vx *= .955; p.vy = p.vy * .955 + 3; p.x += p.vx / 60; p.y += p.vy / 60;
        c.globalCompositeOperation = o ? 'lighter' : 'source-over'; c.globalAlpha = (1 - a) * (o ? .42 : .9); var r = p.r * (.5 + a * 1.7); c.drawImage(o ? FIRE : SMK, p.x - r, p.y - r, r * 2, r * 2);
      }); });
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = '#0b0e12';
      [[0, .2, 1], [.22, .36, .6]].forEach(function (j) { var u = t - .55 - j[0]; if (u < 0) return; c.save(); c.translate(w + 80 - u * w * 1.9, h * j[1] - u * 50); c.scale(s * j[2] * 1.5, s * j[2] * 1.5); c.rotate(.04); c.fill(JET); c.restore(); });
      $('shake').style.transform = q > 0 ? 'translate(' + (R() - .5) * 26 * q + 'px,' + (R() - .5) * 20 * q + 'px)' : '';
      if (t < 4.6) requestAnimationFrame(step); else { bm.style.display = 'none'; $('shake').style.transform = ''; bt.disabled = false; bt.textContent = '再轟一次'; lg.textContent = '轟炸完成，目標已清除'; }
    })(t0);
  });

  $('claim').addEventListener('click', function () { var o = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', o); this.textContent = o ? 'KR-7 已放入武器庫' : '領取 KR-7'; });
})();
