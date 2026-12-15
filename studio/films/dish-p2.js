// «أبو العبد بيشوي» — شخصية وحدة، مواقف كتير، الحلقة 2
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 20;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  const stat = (n, v, w, c) => `<div style="display:flex;align-items:center;gap:20px;margin-top:10px"><div style="width:190px;font-size:44px">${n}</div>
    <div style="flex:1;height:30px;background:#111;border:3px solid #000;position:relative"><div style="position:absolute;right:0;top:0;bottom:0;width:${w}%;background:${c}"></div></div>
    <div style="width:250px;font-size:40px;text-align:left">${v}</div></div>`;
  E.hudAdd('name', `<div style="font-size:150px;line-height:1;color:#ffd35a;${hz}">أبو العبد</div>`, 'top:170px', 'أبو العبد').className = 'big';
  E.hudAdd('stats', stat('القوة', '90', 90, '#e04a3a') + stat('الصبر', '3', 3, '#3ab0e0') + stat('الشوي', 'بيفكّر حاله شيف', 100, '#e0c03a'),
    'left:60px;width:960px;top:1060px;box-sizing:border-box;padding:24px 36px 30px', 'القوة 90 الصبر 3 الشوي بيفكر حاله شيف').className = 'panel';
  E.hudAdd('kids1', '<div class="name">الولاد</div>جعاااانين!<div class="tri"></div>', '', 'الولاد جعاااانين!').className = 'panel dlg';
  E.hudAdd('abu1', '<div class="name">أبو العبد</div>دقيقة وبتصير!<div class="tri"></div>', '', 'أبو العبد دقيقة وبتصير!').className = 'panel dlg';
  E.hudAdd('fire', '<div>النار <span style="color:#ff7b6b">2%</span></div><div class="track"><div class="fill" style="width:2%"></div></div>', '', 'النار 2%').className = 'panel bar';
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('kaz', ach('تم فتح قدرة جديدة', 'كاز زيادة شوي'), 'left:70px;width:940px;top:200px;box-sizing:border-box;padding:24px 34px', 'تم فتح قدرة جديدة كاز زيادة شوي').className = 'panel';
  E.hudAdd('kids2', '<div class="name">الولاد</div>بابا… هاد لحمة ولا فحم؟<div class="tri"></div>', '', 'الولاد بابا… هاد لحمة ولا فحم؟').className = 'panel dlg';
  E.hudAdd('done', ach('إنجاز جديد', 'لحمة مدخّنة 100%'), 'left:70px;width:940px;top:200px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد لحمة مدخنة 100%').className = 'panel';

  // ---------- character select stage ----------
  const sel = new THREE.Scene(); sel.background = new THREE.Color(0x1a0f2e);
  sel.add(new THREE.HemisphereLight(0xb8a8ff, 0x2a1a3a, .7));
  const key1 = new THREE.SpotLight(0xffe6c0, 40, 10, .5, .5, 1); key1.position.set(1.5, 4, 3); sel.add(key1); key1.target.position.set(0, 1, 0); sel.add(key1.target);
  sel.add(cyl(1.0, 1.1, .2, mat(0x3a2a5a), 16, 0, .1, 0), cyl(1.02, 1.02, .02, glow(0xffd35a), 16, 0, .21, 0));
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; if (Math.sin(a) > -.2) continue; const r = box(.05, 6, .05, glow(0x6a4ab0), Math.cos(a) * 3.5, 3, Math.sin(a) * 3.5 - 2); sel.add(r); }
  const abuOpts = { shirt: 0xeeeeea, shortSleeve: true, pants: 0x5a5a62, hairStyle: 'bald', hair: 0x7a7570, mustache: 0x2a1e14, belly: true, skin: 0xbf8a62, scale: .9 };
  const abuSel = E.makePerson(abuOpts); abuSel.root.position.y = .2; sel.add(abuSel.root);
  const slipM = mat(0x2a6ad0);
  const slip1 = box(.1, .03, .27, slipM, 0, -.37, .06); abuSel.R.el.add(slip1);

  // ---------- rooftop ----------
  const rf = E.newScene(0xa9cbe8, 14, 45);
  E.lights(rf, { sky: 0xeaf2ff, ground: 0x8a7b62, hemi: .85, sun: 0xfff0d2, sunI: .9, dir: [4, 9, 6] });
  const roofM = mat(0, { map: E.noiseTex(0xb9ae98, 20, 61, 64, [6, 6]) });
  rf.add(box(8, .2, 8, roofM, 0, -.1, 0));
  rf.add(box(8, .7, .2, mat(0xcfc3a8), 0, .35, 3.9), box(.2, .7, 8, mat(0xcfc3a8), -3.9, .35, 0), box(.2, .7, 8, mat(0xcfc3a8), 3.9, .35, 0));
  rf.add(box(8, 6, 8, mat(0, { map: E.noiseTex(0xd6c9ab, 20, 62, 64, [4, 3]) }), 0, -3.2, 0));
  rf.add(box(14, .1, 10, mat(0, { map: E.tileTex('#bfb6a2', '#ada490', 2, 63, [10, 8]) }), 0, -6.2, 9));
  for (const [x, z, h] of [[-7, -2, 9], [7, -1, 7], [-6, 13, 8], [7, 12, 10], [0, -8, 11]]) rf.add(box(5, h, 5, mat(0, { map: E.noiseTex([0xd9ccb0, 0xc7b995, 0xe3d8c2][(x + z + 30) % 3], 20, 70 + x, 64, [3, 3]) }), x, -6.2 + h / 2, z));
  for (const [x, z] of [[-2.6, -2.6], [-1.6, -2.7]]) { rf.add(cyl(.42, .42, .8, mat(0x1e1e1e), 10, x, .6, z), box(.9, .2, .9, mat(0x777777), x, .1, z)); }
  rf.add(box(.04, 2.2, .04, mat(0x666666), 3.2, 1.1, -3.2), box(.04, 2.2, .04, mat(0x666666), 3.2, 1.1, 3.2));
  const line = []; for (let z = -3.2; z <= 3.2; z += .4) line.push(new THREE.Vector3(3.2, 2.0 - Math.sin((z + 3.2) / 6.4 * PI) * .25, z));
  rf.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(line), new THREE.LineBasicMaterial({ color: 0x333333 })));
  for (let i = 0; i < 4; i++) rf.add(box(.4, .5, .02, mat([0xd04a4a, 0x4a8ad0, 0xe0d0a0, 0x5aa05a][i]), 3.2, 1.7, -2.4 + i * .9)); // laundry
  // the grill (mangal)
  const GX = .5, GZ = 3.2;
  const grill = new THREE.Group(); grill.position.set(GX, 0, GZ); rf.add(grill);
  const ironM = mat(0x2a2a2c);
  grill.add(box(.36, .16, .8, ironM, 0, .62, 0));
  for (const [x, z] of [[-.15, -.36], [.15, -.36], [-.15, .36], [.15, .36]]) grill.add(box(.03, .56, .03, ironM, x, .28, z));
  const coalM = mat(0x18120e, { noCache: true });
  const coals = []; for (let i = 0; i < 14; i++) { const c = box(.07, .05, .07, coalM, ((i % 3) - 1) * .09, .7, -.32 + Math.floor(i / 3) * .15); grill.add(c); coals.push(c); }
  const meatM = mat(0x9a4030, { noCache: true });
  for (let i = 0; i < 4; i++) {
    const sk = box(.5, .012, .012, mat(0x9a9a9a), 0, .76, -.27 + i * .18); grill.add(sk);
    for (let j = 0; j < 4; j++) grill.add(box(.045, .045, .045, meatM, -.12 + j * .08, .76, -.27 + i * .18));
  }
  // flame + smoke
  const flame = new THREE.Group(); flame.position.set(GX, .7, GZ); rf.add(flame);
  const fo = new THREE.Mesh(new THREE.ConeGeometry(.45, 1, 7), glow(0xff7a1a)); fo.position.y = .5; flame.add(fo);
  const fi = new THREE.Mesh(new THREE.ConeGeometry(.25, .7, 7), glow(0xffd35a)); fi.position.y = .35; flame.add(fi);
  for (const [x, z] of [[.18, .1], [-.15, -.12], [.05, -.2]]) { const tg = new THREE.Mesh(new THREE.ConeGeometry(.14, .8, 5), glow(0xff5a12)); tg.position.set(x, .45, z); flame.add(tg); }
  const fireL = new THREE.PointLight(0xff9a3a, 0, 5, 1.2); fireL.position.set(GX, 1.2, GZ); rf.add(fireL);
  const smokeM = mat(0x4a4642, { noCache: true });
  const smoke = []; for (let i = 0; i < 10; i++) { const s = box(.25, .25, .25, smokeM); rf.add(s); smoke.push(s); }
  // abu
  const abu = E.makePerson(abuOpts); abu.root.position.set(-.1, 0, 3.3); rf.add(abu.root);
  const slip2 = box(.1, .03, .27, slipM, 0, -.37, .06); abu.R.el.add(slip2);
  const card = box(.02, .26, .32, mat(0xb08a5a), 0, -.4, .12); abu.R.el.add(card);
  const bottle = new THREE.Group(); bottle.add(box(.08, .22, .08, mat(0x3a8a3a)), box(.03, .06, .03, mat(0xdddddd), 0, .14, 0)); abu.L.el.add(bottle); bottle.position.set(0, -.36, .04);
  const sootM = mat(0x241a14);
  const soot = [box(.07, .05, .012, sootM, .07, .11, .128), box(.07, .05, .012, sootM, -.075, .12, .127), box(.06, .03, .012, sootM, .0, .23, .125)];
  abu.head.add(...soot);
  const kids = [0xd04a4a, 0x3aa0d0, 0xe0b03a].map((c, i) => { const k = E.makePerson({ shirt: c, pants: 0x2a3a6a, hairStyle: 'short', scale: .6, skin: 0xc8946c }); k.root.position.set(-1.3 + i * .8, -6.15, 7.6 + (i % 2) * .4); k.root.rotation.y = PI; rf.add(k.root); return k; });
  const cam = E.camera(46);
  const BOOM = 12.6;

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
    // ---------- rooftop ----------
    const boom = t > BOOM;
    const fk = boom ? ss(BOOM, BOOM + .25, t) * (1 - ss(BOOM + .9, BOOM + 1.6, t)) : 0;
    flame.visible = fk > .02;
    flame.scale.set(.4 + fk * .5, .2 + fk * 1.7 + Math.sin(t * 30) * .15 * fk, .4 + fk * .5); flame.rotation.y = t * 9;
    fireL.intensity = fk * 8 + (boom ? 1.2 : 0);
    coalM.color.set(boom ? 0x6a1a0a : 0x18120e);
    meatM.color.set(t > BOOM + .4 ? 0x1c1410 : 0x9a4030);
    smoke.forEach((s, i) => {
      const st = BOOM + .2 + i * .15, u = t - st;
      s.visible = u > 0;
      if (u > 0) { s.position.set(GX + Math.sin(i * 2.1) * .25 + u * .1, .9 + u * .55, GZ + Math.cos(i * 1.7) * .2); s.scale.setScalar(.5 + u * .4); s.rotation.set(u, i, 0); }
    });
    soot.forEach(s => s.visible = t > BOOM + .2);
    card.visible = t > 7.9 && t < 10.6;
    bottle.visible = t > 10.6 && t < BOOM + .3;

    const p = { tx: .12, nx: -.05, laF: .2, laO: .2, leF: .4, brow: .4, browUp: 0 };
    if (t < 7.9) { p.laF = .5; p.raF = .4; p.reF = .6; p.nx = .3; p.tx = .25; if (t > 5.8 && t < 7.6) { p.ny = 0; p.nx = .25; p.tx = .2; p.mouth = E.talkMouth(t); p.raF = .9; p.reF = 1.3; } }
    else if (t < 10.6) { const f = Math.sin(t * 22); p.tx = .3; p.nx = .3; p.raF = 1.0 + f * .35; p.reF = .8 + f * .3; p.raO = .2; p.brow = .8 + ss(9.5, 10.5, t) * .4; p.mouth = .2; }
    else if (t < BOOM) { const pour = ss(10.9, 11.3, t); p.laF = lerp(.4, 1.5, pour); p.leF = lerp(.4, 1.2, pour); p.tx = .2; p.nx = .2; p.brow = -.2; p.mouth = .5 * pour; }
    else { const k = ss(BOOM, BOOM + .15, t); p.tx = lerp(.2, -.25, k); p.nx = -.15; p.laF = .3; p.raF = .3; p.laO = .5; p.raO = .5; p.browUp = 1; p.brow = 0; p.mouth = .1; }
    p.blink = (t % 3.3) < .07 && t < BOOM;
    abu.setPose(p);
    const toKids = ss(5.75, 6.0, t) * (1 - ss(7.6, 7.9, t));
    abu.root.rotation.y = t > 16 ? lerp(1.86, .25, ss(16.0, 16.5, t)) : lerp(1.86, .35, toKids);
    abu.root.position.x = -.1 - (boom ? ss(BOOM, BOOM + .2, t) * .15 : 0);
    kids.forEach((k, i) => {
      const yell = t > 3.4 && t < 5.6, talk2 = t > 13.8 && t < 16;
      k.setPose({ laF: yell ? 2.4 : .1, raF: yell ? 1.6 + Math.sin(t * 9 + i) * .4 : (talk2 && i === 1 ? 1.4 : .1), nx: -.55, mouth: yell || (talk2 && i === 1) ? E.talkMouth(t + i) : 0, browUp: talk2 ? 1 : 0 });
    });

    let fov = 46, fx = {};
    if (t < 8.0) {
      const c = key([{ t: 3.0, p: [2.4, 1.35, 6.6], l: [.3, 1.0, 2.9] }, { t: 5.8, p: [1.9, 1.35, 6.0], l: [.2, 1.1, 3.0] }, { t: 8.0, p: [1.7, 1.4, 5.6], l: [.2, 1.15, 3.1] }], t);
      E.setCam(cam, c.p, c.l);
      if (t > 3.3 && t < 5.7) { const u = ss(3.3, 5.7, t); E.setCam(cam, [-.5, -5.0, 10.7 - u * .4], [-.2, -1.5, 3.6]); fov = 66; }
    } else if (t < BOOM) {
      const c = key([{ t: 8.0, p: [1.6, 1.5, 5.7], l: [.35, 1.05, 3.15] }, { t: BOOM, p: [1.4, 1.45, 5.2], l: [.35, 1.1, 3.15] }], t);
      E.setCam(cam, c.p, c.l); fov = 46;
    } else if (t < 13.8) {
      E.setCam(cam, [1.7, 1.5, 5.3], [.15, 1.2, 3.2]); fov = 50;
      if (t < BOOM + .5) { cam.position.x += Math.sin(t * 110) * .05; cam.position.y += Math.cos(t * 97) * .04; }
      fx.flash = t < BOOM + .12 ? .8 : 0;
    } else if (t < 16.0) {
      if (t < 14.9) { E.setCam(cam, [-.5, -5.0, 10.4], [-.2, -1.5, 3.6]); fov = 66; }
      else { const u = ss(14.9, 16, t); E.setCam(cam, [GX + .9 - u * .2, 1.15, GZ + .9], [GX, .72, GZ]); fov = 44; }
    } else {
      const c = key([{ t: 16, p: [.35, 1.55, 5.4], l: [-.15, 1.42, 3.3] }, { t: 20, p: [.25, 1.52, 4.65], l: [-.15, 1.45, 3.3] }], t);
      E.setCam(cam, c.p, c.l); fov = 40;
    }
    cam.fov = fov; cam.updateProjectionMatrix();
    E.draw(rf, cam, fx);

    if (t > 3.4 && t < 5.7) E.hudShow('kids1', { o: ss(3.4, 3.55, t) * (1 - ss(5.5, 5.7, t)) });
    if (t > 5.8 && t < 8.0) E.hudShow('abu1', { o: ss(5.8, 5.95, t) * (1 - ss(7.8, 8.0, t)) });
    if (t > 8.2 && t < 10.6) {
      E.hudShow('fire', { o: ss(8.2, 8.4, t) * (1 - ss(10.45, 10.6, t)), tx: t > 9.8 && t < 10.3 ? Math.sin(t * 80) * 6 : 0 });
    }
    if (t > 10.6 && t < BOOM) E.hudShow('kaz', { o: 1 - ss(12.48, BOOM, t), s: back(ss(10.6, 10.9, t)) * .99 + .01 });
    if (t > 13.8 && t < 16.0) E.hudShow('kids2', { o: ss(13.8, 13.95, t) * (1 - ss(15.85, 16.0, t)) });
    if (t > 17.0) E.hudShow('done', { o: 1, s: back(ss(17.0, 17.3, t)) * .99 + .01 });
  }

  ev(0, 'music', { sec: 'boss' }); ev(0, 'achieve'); ev(.4, 'blip');
  ev(3.0, 'music', { sec: 'roof' }); ev(3.0, 'whoosh'); ev(3.4, 'shout');
  ev(5.8, 'mumble', { d: .8 });
  for (let s = 8.0; s < 10.6; s += .29) ev(s, 'cloth');
  ev(8.2, 'blip'); ev(9.8, 'buzz');
  ev(10.6, 'achieve'); ev(11.0, 'bag');
  ev(BOOM - .05, 'music', { sec: 'stop' }); ev(BOOM, 'whoosh'); ev(BOOM, 'sting'); ev(BOOM + .1, 'thud');
  ev(13.8, 'shout');
  ev(17.0, 'achieve');
  return { DUR, EV, render };
}
