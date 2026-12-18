// «أبو العبد بيفاصل» — معركة السوق، الحلقة 5
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 21;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  const stat = (n, v, w, c) => `<div style="display:flex;align-items:center;gap:20px;margin-top:10px"><div style="width:210px;font-size:44px">${n}</div>
    <div style="flex:1;height:30px;background:#111;border:3px solid #000;position:relative"><div style="position:absolute;right:0;top:0;bottom:0;width:${w}%;background:${c}"></div></div>
    <div style="width:230px;font-size:40px;text-align:left">${v}</div></div>`;
  E.hudAdd('name', `<div style="font-size:150px;line-height:1;color:#ffd35a;${hz}">أبو العبد</div>`, 'top:170px', 'أبو العبد').className = 'big';
  E.hudAdd('stats', stat('القوة', '90', 90, '#e04a3a') + stat('الصبر', '3', 3, '#3ab0e0') + stat('المفاصلة', 'أسطوري', 100, '#ffd35a'),
    'left:60px;width:960px;top:1060px;box-sizing:border-box;padding:24px 36px 30px', 'القوة 90 الصبر 3 المفاصلة أسطوري').className = 'panel';
  E.hudAdd('boss', '<div class="hd">⚔ معركة مفاصلة ⚔</div><div class="bd">أبو العبد ضد البيّاع</div>', 'top:310px', 'معركة مفاصلة أبو العبد ضد البياع').className = 'panel mission';
  const pr = E.hudAdd('price', '<div style="display:flex;justify-content:space-between"><span>السعر</span><span class="v ps2p" style="direction:ltr;color:#ffd35a;font-size:34px;padding-top:8px">80₪</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', 'width:520px', 'السعر');
  pr.className = 'panel bar';
  const dlg = (id, n, txt) => { E.hudAdd(id, `<div class="name">${n}</div>${txt}<div class="tri"></div>`, '', n + ' ' + txt).className = 'panel dlg'; };
  dlg('s1', 'البيّاع', 'هاد الإبريق أصلي... بتمانين');
  dlg('a1', 'أبو العبد', 'تمانين؟! بعشرين وبتربح!');
  dlg('s2', 'البيّاع', 'يا عمّي راسماله علينا ستين!');
  dlg('a2', 'أبو العبد', 'خلص... بلاش منه. سلام');
  dlg('s3', 'البيّاع', 'تعال تعال! خده بتلاتين!');
  dlg('a3', 'أبو العبد', 'شوفي شو جبتلك! وبتلاتين بس');
  dlg('um', 'أم العبد', 'يا رجل! عنا تلاتة زيّه!');
  const ic = (bg, ch, hd, bd, col) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;flex:none;background:${bg};border:4px solid #000;border-radius:10px;font-size:76px;text-align:center;line-height:118px;color:#3a2606">${ch}</div>
    <div><div style="font-size:40px;color:${col}">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  const pop = 'left:70px;width:940px;top:300px;box-sizing:border-box;padding:24px 34px';
  E.hudAdd('spec', ic('linear-gradient(#ff8a5a,#b51e1e)', '⚡', 'ضربة خاصة', 'عمل حاله ماشي', '#ff9a8a'), pop, 'ضربة خاصة عمل حاله ماشي').className = 'panel';
  E.hudAdd('done', ic('linear-gradient(#ffd35a,#b8862a)', '★', 'إنجاز جديد', 'الإبريق رقم 4', '#f5d777'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد الإبريق رقم 4').className = 'panel';
  const hit = E.hudAdd('hit', '<span class="ps2p" style="direction:ltr;display:inline-block;font-size:90px;color:#ff5a4a;text-shadow:6px 6px 0 #000">-20</span>', 'top:560px', 'hit'); hit.className = 'big'; hit.dataset.pass = '1';

  // ---------- character select stage (same as every part) ----------
  const sel = new THREE.Scene(); sel.background = new THREE.Color(0x1a0f2e);
  sel.add(new THREE.HemisphereLight(0xb8a8ff, 0x2a1a3a, .7));
  const key1 = new THREE.SpotLight(0xffe6c0, 40, 10, .5, .5, 1); key1.position.set(1.5, 4, 3); sel.add(key1); key1.target.position.set(0, 1, 0); sel.add(key1.target);
  sel.add(cyl(1.0, 1.1, .2, mat(0x3a2a5a), 16, 0, .1, 0), cyl(1.02, 1.02, .02, glow(0xffd35a), 16, 0, .21, 0));
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; if (Math.sin(a) > -.2) continue; sel.add(box(.05, 6, .05, glow(0x6a4ab0), Math.cos(a) * 3.5, 3, Math.sin(a) * 3.5 - 2)); }
  const abuOpts = { shirt: 0xeeeeea, shortSleeve: true, pants: 0x5a5a62, hairStyle: 'bald', hair: 0x7a7570, mustache: 0x2a1e14, belly: true, skin: 0xbf8a62, scale: .9 };
  const abuSel = E.makePerson(abuOpts); abuSel.root.position.y = .2; sel.add(abuSel.root);
  const slipM = mat(0x2a6ad0);
  abuSel.R.el.add(box(.1, .03, .27, slipM, 0, -.37, .06));

  // ---------- a tea pot (the prize) ----------
  const potM = mat(0x2a7ac0), potD = mat(0x1a3a6a);
  const pot = (s = 1) => { const g = new THREE.Group(); g.add(cyl(.085, .11, .16, potM, 10, 0, .08, 0), cyl(.06, .085, .03, potD, 10, 0, .175, 0), box(.03, .03, .03, mat(0x111111), 0, .2, 0));
    const sp = cyl(.014, .026, .13, potM, 6, .135, .1, 0); sp.rotation.z = -.7; const h = new THREE.Mesh(new THREE.TorusGeometry(.055, .013, 5, 10), potD); h.position.set(-.12, .09, 0); g.add(sp, h); g.scale.setScalar(s); return g; };

  // ---------- the market: abu on the left, the seller on the right behind his stall ----------
  const sc = E.newScene(0x9cc0d8, 7, 22);
  E.lights(sc, { sky: 0xf0f4ff, ground: 0x8a7458, hemi: .95, sun: 0xfff0d0, sunI: .95, dir: [-1.5, 5, 5] });
  sc.add(plane(30, 30, mat(0, { map: E.tileTex('#a89a84', '#988a74', 4, 181, [16, 16]) }), 0, 0, 0, -PI / 2));
  const stone = mat(0, { map: E.tileTex('#cbbd9e', '#bdae8e', 3, 182, [5, 3]) });
  sc.add(box(14, 5, .4, stone, 0, 2.5, -4.6));
  for (const x of [-3.6, -.9, 1.8, 4.5]) { sc.add(box(1.7, 2.3, .1, mat(0x3a2e26), x, 1.15, -4.36)); const a = box(2.1, .06, 1.2, mat(0, { map: E.canvasTex(32, 8, (g) => { g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 32, 8); g.fillStyle = x > 1 || x < -2 ? '#b83a2a' : '#2a7a5a'; for (let i = 0; i < 32; i += 8) g.fillRect(i, 0, 4, 8); }, [2, 1]) }), x, 2.65, -3.9); a.rotation.x = .3; sc.add(a); }
  // crates of vegetables in the back
  [[-2.0, 0xd0402a], [-1.35, 0x4a9a3a], [-.7, 0xe8a02a]].forEach(([x, c]) => { sc.add(box(.55, .5, .45, mat(0x8a6238), x, .25, -2.7)); for (let i = 0; i < 9; i++) sc.add(new THREE.Mesh(new THREE.SphereGeometry(.085, 6, 5), mat(c)).translateX(x - .17 + (i % 3) * .17).translateY(.54).translateZ(-2.85 + Math.floor(i / 3) * .15)); });
  // the stall
  const woodM = mat(0x7a5634);
  sc.add(box(1.15, .78, .7, woodM, .72, .39, .12), box(1.25, .05, .8, mat(0xb03a3a), .72, .8, .12));
  for (const x of [.15, 1.3]) sc.add(box(.05, 2.5, .05, woodM, x, 1.25, -1.15));
  sc.add(plane(1.5, .42, mat(0, { map: E.signTex('أدوات منزلية', { bg: '#1d3b5a', fg: '#f4e6b0', size: 50 }) }), .72, 2.3, -1.1));
  for (const y of [1.15, 1.6]) { sc.add(box(1.2, .04, .25, woodM, .72, y, -1.2)); for (let i = 0; i < 4; i++) sc.add(cyl(.09, .075, .14, mat([0xc8ccd0, 0xb8863a, 0x9a3a3a, 0x3a8a6a][(i + (y > 1.3 ? 2 : 0)) % 4]), 8, .3 + i * .28, y + .09, -1.2)); }
  for (const [x, z, c] of [[1.12, .2, 0xc8ccd0], [1.0, -.1, 0xb8863a]]) sc.add(cyl(.11, .08, .12, mat(c), 8, x, .89, z));
  const thePot = pot(1.15); sc.add(thePot);
  const abu = E.makePerson(abuOpts); sc.add(abu.root);
  abu.R.el.add(box(.1, .03, .27, slipM, 0, -.37, .06));
  const seller = E.makePerson({ shirt: 0x3a6a4a, vest: 0x3a2a1e, pants: 0x3a3a3a, hairStyle: 'cap', capColor: 0x8a8070, hair: 0x2a2018, beard: 0x2a2018, skin: 0xb8845c, scale: .92 });
  sc.add(seller.root);
  // passers-by
  const pb = [[0x8a3a5a, 'scarf', 1], [0x4a5a8a, 'short', -1]].map(([c, h, d], i) => { const p = E.makePerson({ shirt: c, pants: 0x2a2a30, hairStyle: h, scarf: 0xd8c8b0, skirt: h === 'scarf' ? 0x3a2a3a : undefined }); sc.add(p.root); return { p, d, i }; });

  // ---------- home: the kitchen shelf ----------
  const hm = E.newScene(0x3a3630, 6, 16);
  E.lights(hm, { sky: 0xfff2dc, ground: 0x6a5a48, hemi: 1.0, sun: 0xffe8c8, sunI: .85, dir: [1, 4, 6] });
  hm.add(plane(8, 8, mat(0, { map: E.tileTex('#d6ccb8', '#b8a890', 4, 183, [6, 6]) }), 0, 0, 0, -PI / 2));
  hm.add(plane(8, 3.2, mat(0, { map: E.noiseTex(0xe2d6bc, 12, 184, 64, [3, 2]) }), 0, 1.6, -1.2), plane(4.5, 1.3, mat(0, { map: E.tileTex('#e8f0ee', '#cfe0dc', 4, 185, [6, 2]) }), 0, 1.0, -1.19));
  hm.add(box(3.4, .85, .55, mat(0x8a6a4a), 0, .43, -.95), box(3.5, .05, .6, mat(0xd0ccc4), 0, .88, -.95));
  hm.add(box(1.7, .05, .28, woodM, 0, 1.92, -1.05));
  for (const x of [-.7, .7]) hm.add(box(.05, .2, .2, woodM, x, 1.82, -1.08));
  const shelfPots = [-.48, 0, .48].map(x => { const g = pot(1.35); g.position.set(x, 1.945, -1.02); g.rotation.y = .25; hm.add(g); return g; });
  const um = E.makePerson({ shirt: 0x7a3a4a, skirt: 0x3a3a4a, pants: 0x3a3a4a, hairStyle: 'scarf', scarf: 0x2a5a4a, skin: 0xc28b63, scale: .84 });
  um.root.position.set(.4, 0, -.15); hm.add(um.root);
  const abuH = E.makePerson(abuOpts); abuH.root.position.set(-.42, 0, 0); hm.add(abuH.root);
  const potH = pot(1.2); abuH.L.el.add(potH); potH.position.set(0, -.36, .1); potH.rotation.x = PI / 2 + .0;
  const cam = E.camera(46);
  const HOME = 15.5;

  function render(t) {
    if (t < 3.0) {
      abuSel.root.rotation.y = -.5 + t * .35;
      abuSel.setPose({ laO: .25, raO: .25, raF: .3 + Math.sin(t * 3) * .1, reF: .9, tx: -.05, nx: -.05, brow: .3 });
      const c = key([{ t: 0, p: [0, 1.6, 4.6], l: [0, 1.15, 0] }, { t: 3, p: [0, 1.45, 3.9], l: [0, 1.2, 0] }], t);
      E.setCam(cam, c.p, c.l, 40);
      E.draw(sel, cam, { flash: t < .1 ? .7 * (1 - t / .1) : 0 });
      E.hudShow('name', { o: 1, s: back(ss(.05, .35, t)) * .99 + .01 });
      E.hudShow('stats', { o: ss(.4, .6, t), tx: (1 - ss(.4, .6, t)) * -80 });
      return;
    }
    let fov = 46, fx = {}, c;
    if (t < HOME) {
      // ---------- abu ----------
      const p = { tx: -.06, nx: -.04, laF: .2, raF: .3, reF: .6, leF: .4, brow: -.4, blink: (t % 3.4) < .07 };
      let ax = -.6, az = .2, ary = 1.0;
      if (t > 7.3 && t < 9.3) { p.mouth = E.talkMouth(t); p.brow = -.8; p.raF = .7 + Math.sin(t * 8) * .2; p.reF = .75; p.raO = .12; p.laF = .8; p.leF = 1.2; }
      if (t > 9.3 && t < 11.2) { p.laF = .9; p.leF = 1.9; p.raF = .9; p.reF = 1.9; p.laO = -.2; p.raO = -.2; }
      if (t > 11.2) {
        const k = clamp((t - 11.5) / 1.9); ary = lerp(1.0, -.1, ss(11.2, 11.6, t));
        if (t < 13.4) { az = .2 + k * 1.1; ax = -.6 + k * .12; Object.assign(p, E.walkPose(t * PI * 2.6, t > 11.5 ? .8 : 0)); p.brow = -.2; p.nx = -.1; p.mouth = t < 13 ? E.talkMouth(t) : 0; if (t > 12.5) { p.ny = .35; } }
        else { az = 1.3; ax = -.48; p.browUp = 1; p.mouth = .25; p.raF = .2; p.ny = .3; }
      }
      abu.setPose(p); abu.root.position.set(ax, 0, az); abu.root.rotation.y = ary;
      // ---------- seller ----------
      const s = { laF: .9, raF: .9, leF: .6, reF: .6, tx: .1, blink: ((t + 1.2) % 3.1) < .07 };
      if (t > 5.2 && t < 7.3) { s.mouth = E.talkMouth(t); s.browUp = 1; s.raF = 1.35; s.reF = .3 + Math.sin(t * 6) * .1; }
      if (t > 7.6 && t < 9.3) { s.browUp = 1; s.mouth = .4; s.tx = -.12; }
      if (t > 9.3 && t < 11.2) { s.mouth = E.talkMouth(t); s.brow = .9; s.browUp = .6; s.raF = 1.2; s.laF = 1.2; s.reF = 1.0; s.leF = 1.0; s.raO = .35; s.laO = .35; }
      if (t > 11.2 && t < 13.4) { s.browUp = 1; s.mouth = t > 12.2 ? .3 : 0; }
      if (t > 13.4) { s.mouth = E.talkMouth(t); s.brow = .7; s.browUp = 1; s.raF = 1.7; s.reF = .3 + Math.sin(t * 12) * .5; s.tx = .22; }
      seller.setPose(s); seller.root.position.set(.72, 0, -.5); seller.root.rotation.y = -.45;
      thePot.position.set(.5, .825, .22); thePot.rotation.y = -.3; thePot.scale.setScalar(1.15);
      for (const { p: q, d, i } of pb) { const x = d * (((t * .7 + i * 3.1) % 7) - 3.5); q.root.position.set(x, 0, -2.0 - i * .4); q.root.rotation.y = d * PI / 2; q.setPose(E.walkPose(t * PI * 1.8 + i, .8)); }

      if (t < 5.2) { c = key([{ t: 3, p: [-.15, 1.6, 4.3], l: [.05, 1.15, -.2] }, { t: 5.2, p: [-.1, 1.5, 3.8], l: [.05, 1.15, -.2] }], t); if (t < 3.2) fx.flash = .4 * (1 - ss(3, 3.2, t)); }
      else if (t < 7.3) { c = key([{ t: 5.2, p: [.25, 1.45, 1.6], l: [.65, 1.22, -.4] }, { t: 7.3, p: [.28, 1.42, 1.4], l: [.65, 1.22, -.4] }], t); }
      else if (t < 9.3) { c = key([{ t: 7.3, p: [.35, 1.5, 1.75], l: [-.52, 1.25, .2] }, { t: 9.3, p: [.25, 1.5, 1.6], l: [-.52, 1.27, .2] }], t); }
      else if (t < 11.2) { c = key([{ t: 9.3, p: [.35, 1.5, 1.2], l: [.7, 1.3, -.45] }, { t: 11.2, p: [.38, 1.48, 1.0], l: [.7, 1.32, -.45] }], t); }
      else if (t < 13.4) { c = key([{ t: 11.2, p: [0, 1.45, 4.1], l: [.02, 1.15, 0] }, { t: 13.4, p: [.02, 1.5, 4.35], l: [.02, 1.17, 0] }], t); }
      else { c = key([{ t: 13.4, p: [.06, 1.5, 4.3], l: [.04, 1.17, 0] }, { t: HOME, p: [.06, 1.48, 4.05], l: [.04, 1.17, 0] }], t); }
      E.setCam(cam, c.p, c.l, fov);
      if ((t > 7.7 && t < 7.95) || (t > 13.5 && t < 13.75)) { cam.position.x += Math.sin(t * 90) * .03; fx.flash = .25; }
      E.draw(sc, cam, fx);
    } else {
      const proud = t < 17.6;
      const ap = { laF: 1.1, leF: .5, laO: -.05, raF: .3, reF: 1.3, raO: .3, tx: -.08, nx: -.06, mouth: proud ? E.talkMouth(t) : 0, browUp: 1, blink: (t % 3.2) < .07 };
      if (!proud) { const k = ss(17.9, 18.4, t); ap.ny = lerp(0, -.1, k); ap.nx = lerp(-.06, t > 19.6 ? .15 : -.35, k); ap.mouth = .3; ap.brow = .6; ap.laF = lerp(1.1, 1.0, k); ap.tx = 0; }
      abuH.setPose(ap); abuH.root.rotation.y = proud ? .55 : .2;
      const ut = t > 17.6 && t < 19.6;
      um.setPose({ laF: .2, raF: ut ? .4 : .5, reF: 1.5, raO: .2, leF: 1.4, laO: .3, ...(ut ? { raF: 2.75, reF: .1, raO: .1 } : {}), mouth: ut ? E.talkMouth(t) : 0, brow: t > 17.2 ? -.8 : 0, browUp: t < 17.2 ? .3 : 0, blink: ((t + .8) % 3) < .07 });
      um.root.rotation.y = t < 17.6 ? -.5 : -.15;
      shelfPots.forEach((g, i) => { const k = t - 18.0 - i * .3; g.position.y = 1.945 + (k > 0 && k < .25 ? Math.sin(k / .25 * PI) * .08 : 0); });
      if (t < 17.6) c = key([{ t: HOME, p: [.05, 1.4, 3.0], l: [-.02, 1.22, -.1] }, { t: 17.6, p: [.05, 1.4, 2.75], l: [-.02, 1.22, -.1] }], t);
      else c = key([{ t: 17.6, p: [.05, 1.45, 2.65], l: [0, 1.42, -.3] }, { t: 21, p: [.05, 1.5, 3.1], l: [0, 1.45, -.3] }], t);
      fov = 46; E.setCam(cam, c.p, c.l, fov);
      if (t < HOME + .25) fx.fade = 1 - ss(HOME, HOME + .25, t);
      if (t > 19.6) fx.desat = .2;
      E.draw(hm, cam, fx);
    }

    // ---------- HUD ----------
    if (t > 3.1 && t < 5.2) E.hudShow('boss', { o: 1 - ss(5.0, 5.2, t), s: back(ss(3.1, 3.4, t)) * .99 + .01 });
    if (t > 3.3 && t < HOME) {
      let v = 80; if (t > 7.7) v = lerp(80, 60, ss(7.7, 8.1, t)); if (t > 13.5) v = lerp(60, 30, ss(13.5, 14.0, t));
      document.querySelector('.bar .fill').style.width = v / 80 * 100 + '%'; document.querySelector('.bar .v').textContent = Math.round(v) + '₪';
      E.hudShow('price', { o: ss(3.3, 3.5, t) * (1 - ss(HOME - .2, HOME, t)), tx: (t > 7.7 && t < 8) || (t > 13.5 && t < 13.8) ? Math.sin(t * 80) * 8 : 0 });
    }
    if (t > 5.3 && t < 7.3) E.hudShow('s1', { o: ss(5.3, 5.45, t) * (1 - ss(7.15, 7.3, t)) });
    if (t > 7.35 && t < 9.3) E.hudShow('a1', { o: ss(7.35, 7.5, t) * (1 - ss(9.15, 9.3, t)) });
    for (const [h, n] of [[7.7, '-20'], [13.5, '-30']]) if (t > h && t < h + 1.1) { hit.firstElementChild.textContent = n; E.hudShow('hit', { o: 1 - ss(h + .7, h + 1.1, t), ty: -(t - h) * 70 - (n === '-30' ? 130 : 220), s: back(ss(h, h + .2, t)) }); }
    if (t > 9.35 && t < 11.2) E.hudShow('s2', { o: ss(9.35, 9.5, t) * (1 - ss(11.05, 11.2, t)) });
    if (t > 11.3 && t < 13.4) { E.hudShow('spec', { o: 1 - ss(13.2, 13.4, t), s: back(ss(11.3, 11.6, t)) * .99 + .01 }); E.hudShow('a2', { o: ss(11.3, 11.45, t) * (1 - ss(13.25, 13.4, t)) }); }
    if (t > 13.5 && t < HOME) E.hudShow('s3', { o: ss(13.5, 13.6, t) * (1 - ss(HOME - .15, HOME, t)) });
    if (t > HOME + .1 && t < 17.6) E.hudShow('a3', { o: ss(HOME + .1, HOME + .25, t) * (1 - ss(17.45, 17.6, t)) });
    if (t > 17.7 && t < 19.6) E.hudShow('um', { o: ss(17.7, 17.8, t) * (1 - ss(19.45, 19.6, t)), tx: t < 18 ? Math.sin(t * 80) * 6 : 0 });
    if (t > 18.9) E.hudShow('done', { o: 1, s: back(ss(18.9, 19.2, t)) * .99 + .01 });
  }

  ev(0, 'music', { sec: 'boss' }); ev(0, 'achieve'); ev(.4, 'blip');
  ev(3.0, 'music', { sec: 'street' }); ev(3.0, 'whoosh'); ev(3.1, 'mission');
  ev(5.3, 'mumble', { d: 1.6 });
  ev(7.3, 'music', { sec: 'boss' }); ev(7.35, 'shout'); ev(7.7, 'slap');
  ev(9.35, 'mumble', { d: 1.6 });
  ev(11.2, 'music', { sec: 'load' }); ev(11.3, 'alert'); ev(11.4, 'mumble', { d: 1.0 });
  for (let s = 11.6; s < 13.4; s += .385) ev(s, 'step');
  ev(13.4, 'music', { sec: 'street' }); ev(13.5, 'shout'); ev(13.5, 'slap'); ev(14.3, 'achieve');
  ev(HOME, 'music', { sec: 'home' }); ev(HOME, 'door'); ev(HOME + .2, 'mumble', { d: 1.5 });
  ev(17.6, 'music', { sec: 'stop' }); ev(17.7, 'shout'); for (const i of [0, 1, 2]) ev(18.05 + i * .3, 'tick');
  ev(18.9, 'achieve'); ev(19.4, 'music', { sec: 'sad' });
  return { DUR, EV, render };
}
