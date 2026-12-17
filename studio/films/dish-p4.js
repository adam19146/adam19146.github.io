// «أبو العبد والصوبة» — ليلة شتا، الحلقة 4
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
  E.hudAdd('stats', stat('القوة', '90', 90, '#e04a3a') + stat('الصبر', '3', 3, '#3ab0e0') + stat('البرد', 'ما بحسّ', 100, '#9ad8ff'),
    'left:60px;width:960px;top:1060px;box-sizing:border-box;padding:24px 36px 30px', 'القوة 90 الصبر 3 البرد ما بحس').className = 'panel';
  E.hudAdd('um1', '<div class="name">أم العبد</div>يا رجل شغّل الصوبة، متنا من البرد!<div class="tri"></div>', '', 'أم العبد يا رجل شغل الصوبة، متنا من البرد!').className = 'panel dlg';
  E.hudAdd('abu1', '<div class="name">أبو العبد</div>إلبسوا كنزة كمان! الغاز مش ببلاش<div class="tri"></div>', '', 'أبو العبد إلبسوا كنزة كمان! الغاز مش ببلاش').className = 'panel dlg';
  E.hudAdd('mission', '<div class="hd">★ وضع البقاء ★</div><div class="bd">ليلة شتا بلا صوبة</div>', '', 'وضع البقاء ليلة شتا بلا صوبة').className = 'panel mission';
  E.hudAdd('warm', '<div>الدفا <span class="v" style="color:#ff7b6b">60%</span></div><div class="track"><div class="fill" style="width:60%"></div></div>', '', 'الدفا').className = 'panel bar';
  const tp = E.hudAdd('temp', '<div style="font-size:36px;color:#f5d777">الحرارة</div><div class="n ps2p" style="direction:ltr;font-size:44px">12°</div>', 'right:50px;top:120px;padding:16px 28px;text-align:center', 'الحرارة');
  tp.className = 'panel'; tp.dataset.pass = '1';
  E.hudAdd('abu2', '<div class="name">أبو العبد</div>…بس خمس دقايق<div class="tri"></div>', '', 'أبو العبد بس خمس دقايق').className = 'panel dlg';
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('lit', ach('تم استعمال', 'الصوبة 🔥'), 'left:70px;width:940px;top:300px;box-sizing:border-box;padding:24px 34px', 'تم استعمال الصوبة').className = 'panel';
  E.hudAdd('um2', '<div class="name">أم العبد</div>وإحنا؟! حاضن الصوبة لحالك؟!<div class="tri"></div>', '', 'أم العبد وإحنا؟! حاضن الصوبة لحالك؟!').className = 'panel dlg';
  E.hudAdd('abu3', '<div class="name">أبو العبد</div>سكّروا الباب… طالع الدفا!<div class="tri"></div>', '', 'أبو العبد سكروا الباب طالع الدفا!').className = 'panel dlg';
  E.hudAdd('done', ach('إنجاز جديد', 'حارس الصوبة 100%'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد حارس الصوبة 100%').className = 'panel';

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

  // ---------- living room, winter night ----------
  const sc = E.newScene(0x1a1e2a, 6, 18);
  const hemi = new THREE.HemisphereLight(0xc8d4ff, 0x4a4038, .95); sc.add(hemi);
  const ceil = new THREE.PointLight(0xe8f0ff, 2.2, 7, 1.2); ceil.position.set(0, 2.6, .2); sc.add(ceil);
  sc.add(plane(8, 8, mat(0, { map: E.tileTex('#b9ad98', '#a89c86', 4, 131, [6, 6]) }), 0, 0, 0, -PI / 2));
  // carpet
  sc.add(plane(2.4, 1.6, mat(0, { map: E.plaidTex('#7a2a2a', '#c8a04a', '#2a2a5a') }), 0, .005, -.3, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0xd8cfb8, 14, 132, 64, [3, 2]) });
  sc.add(plane(8, 3, wallM, 0, 1.5, -1.8), plane(8, 3, wallM, -2.0, 1.5, 0, 0, PI / 2), plane(8, 3, wallM, 2.0, 1.5, 0, 0, -PI / 2));
  // window with the night and rain streaks
  const winM = new THREE.MeshBasicMaterial({ color: 0x0e1830, fog: false });
  sc.add(box(1.0, 1.0, .05, mat(0xeeeeee), -1.1, 1.7, -1.79), plane(.88, .88, winM, -1.1, 1.7, -1.76));
  const rain = [];
  for (let i = 0; i < 9; i++) { const r = box(.008, .12, .005, glow(0x9ab0d0), -1.5 + i * .1, 1.7, -1.74); sc.add(r); rain.push(r); }
  // couch
  const couchM = mat(0x5a6a3a);
  sc.add(box(1.8, .42, .7, couchM, -.3, .21, -1.35), box(1.8, .5, .18, couchM, -.3, .67, -1.66), box(.2, .3, .7, couchM, -1.2, .52, -1.35), box(.2, .3, .7, couchM, .6, .52, -1.35));
  // the soba (gas heater) against the right wall, facing -x
  const soba = new THREE.Group(); soba.position.set(1.62, 0, .35); sc.add(soba);
  soba.add(box(.34, .62, .52, mat(0x4a4a50), 0, .33, 0), box(.36, .04, .54, mat(0x2a2a2e), 0, .66, 0));
  soba.add(box(.3, .03, .5, mat(0x2a2a2e), 0, .02, 0));
  const flameM = new THREE.MeshBasicMaterial({ color: 0x2a1a14 });
  const grille = [];
  for (let i = 0; i < 3; i++) { const g = box(.02, .12, .4, flameM, -.18, .2 + i * .14, 0); soba.add(g); grille.push(g); }
  soba.add(box(.03, .05, .05, mat(0xd04a3a), -.18, .58, .18)); // knob
  const fire = new THREE.PointLight(0xff8a3a, 0, 3.6, 1.1); fire.position.set(1.2, .55, .35); sc.add(fire);
  // stool by the soba
  const stool = box(.34, .36, .34, mat(0x7a5634), 1.02, .18, .35); sc.add(stool);
  // small tv on a cabinet left
  sc.add(box(.7, .5, .4, mat(0x6a4a2a), -1.65, .25, .2), box(.5, .38, .35, mat(0x2a2a2c), -1.65, .7, .2));

  // family on the couch under blankets
  const um = E.makePerson({ shirt: 0x7a3a4a, skirt: 0x3a3a4a, pants: 0x3a3a4a, hairStyle: 'scarf', scarf: 0x2a5a4a, skin: 0xc28b63, scale: .84 });
  um.root.position.set(-.55, .02, -1.3); sc.add(um.root);
  const kid1 = E.makePerson({ shirt: 0xd8b03a, pants: 0x2a3a6a, hairStyle: 'messy', scale: .6 });
  kid1.root.position.set(-.05, .02, -1.32); sc.add(kid1.root);
  const kid2 = E.makePerson({ shirt: 0x3a8a9a, pants: 0x3a3a4a, hairStyle: 'short', scale: .58 });
  kid2.root.position.set(.3, .02, -1.32); sc.add(kid2.root);
  const blanket = box(1.35, .3, .45, mat(0, { map: E.plaidTex('#a83a3a', '#e8d8a8', '#3a2a5a') }), -.22, .58, -1.1); sc.add(blanket);

  const abu = E.makePerson(abuOpts); sc.add(abu.root);
  abu.R.el.add(box(.1, .03, .27, slipM, 0, -.37, .06)); // the slipper, always within reach
  const cam = E.camera(46);
  const SIT = { hy: -.5, llF: 1.5, rlF: 1.5, lk: 1.5, rk: 1.5, llO: .1, rlO: .1, laF: .5, raF: .5, leF: 1.2, reF: 1.2, laO: .15, raO: .15, tx: .1 };
  const ON = 13.2;
  const tempAt = t => t < 8.0 ? 12 : t < ON ? Math.round(lerp(12, 5, ss(8.0, 12.2, t))) : Math.round(lerp(5, 24, ss(ON, 15.5, t)));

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
    const temp = tempAt(t);
    const cold = clamp((14 - temp) / 9);
    // ---------- family: shiver on the couch ----------
    for (const [p, ph, talk] of [[um, 0, (t > 3.2 && t < 5.6) || (t > 14.1 && t < 16.0)], [kid1, 1.3, false], [kid2, 2.1, false]]) {
      const sh = Math.sin(t * 38 + ph) * .03 * cold;
      p.setPose({ ...SIT, laF: .9, raF: .9, leF: 1.6, reF: 1.6, laO: .05, raO: .05, tx: .2 + sh, nx: .05 + sh, ny: p === um && t > 14 ? .25 : 0, mouth: talk ? E.talkMouth(t) : (cold > .5 ? .15 : 0), brow: p === um && t > 14 ? .8 : 0, blink: ((t + ph) % 3.3) < .07 });
    }
    // ---------- abu ----------
    let ax = 0, az = .25, ary = 0;
    const p = {};
    const walk = ss(12.3, 12.9, t);
    if (t < 12.3) {
      Object.assign(p, { laF: .6, raF: .6, leF: 1.3, reF: 1.3, laO: .1, raO: .1, tx: -.06, nx: -.05, brow: .5 });
      if (t > 3.2 && t < 5.6) { ary = .45; p.ny = .3; }
      if (t > 5.7 && t < 7.8) { p.mouth = E.talkMouth(t); p.brow = .9; p.raF = 1.1 + Math.sin(t * 6) * .25; p.reF = .6; ary = .3; }
      if (t > 8.0) { const s = Math.sin(t * 40) * .035 * cold; p.tx += s; p.hry = s; p.laF = .9; p.raF = .9; p.leF = 1.0; p.reF = 1.0; p.laO = -.05; p.raO = -.05; p.mouth = cold > .4 ? .12 + Math.abs(Math.sin(t * 30)) * .15 : 0; p.brow = .2; }
      if (t > 10.4 && t < 12.3) { p.ny = Math.sin((t - 10.4) * 3.2) * .6; p.browUp = .6; }
    } else if (t < 13.8) {
      ax = lerp(0, .95, walk); az = lerp(.25, .35, walk); ary = lerp(0, PI / 2, ss(12.3, 12.6, t));
      if (walk < 1) Object.assign(p, E.walkPose(t * PI * 3, 1));
      if (t > 12.9) { const c = ss(12.9, 13.1, t) * (1 - ss(13.5, 13.8, t)); p.hy = -.25 * c; p.tx = .3 * c; p.nx = -.15 * c; p.raF = .2 + 1.1 * c; p.reF = .2; p.lk = .5 * c; p.rk = .5 * c; p.llF = .3 * c; p.rlF = .3 * c; }
    } else {
      ax = .95; az = .35; ary = PI / 2;
      Object.assign(p, { ...SIT, hy: -.62, laF: 1.35, raF: 1.35, leF: .5, reF: .5, laO: .1, raO: .1, tx: .08, nx: -.2, mouth: .15, blink: true });
      if (t > 15.9 && t < 17.7) { p.blink = false; p.ny = ss(15.9, 16.2, t) * -1.0; p.tx = .1; p.mouth = E.talkMouth(t); p.brow = .8; p.raF = .9; p.reF = 1.3; }
      if (t > 17.7) { p.ny = 0; p.blink = true; p.mouth = .15; p.tx = .08; p.nx = -.25; }
    }
    if (!p.blink && t < 13.8) p.blink = (t % 3.4) < .07;
    abu.setPose(p);
    abu.root.position.set(ax, 0, az); abu.root.rotation.y = ary;
    stool.visible = true;

    // ---------- soba + light ----------
    const on = t > ON;
    const fl = on ? .85 + Math.sin(t * 23) * .08 + Math.sin(t * 7.1) * .07 : 0;
    grille.forEach((g, i) => g.material.color.setRGB(on ? 1.0 * fl : .16, on ? (.38 + i * .08) * fl : .1, on ? .08 : .08));
    fire.intensity = on ? 3.2 * fl * ss(ON, ON + .4, t) : 0;
    for (let i = 0; i < rain.length; i++) rain[i].position.y = 2.1 - ((t * 1.6 + i * .37) % .8);

    // ---------- camera ----------
    let fov = 46, fx = {};
    if (t < 5.6) { const c = key([{ t: 3, p: [-.2, 1.2, .2], l: [-.5, .95, -1.3] }, { t: 5.6, p: [-.25, 1.18, 0], l: [-.52, .97, -1.3] }], t); E.setCam(cam, c.p, c.l); fov = 48; if (t < 3.2) fx.flash = .4 * (1 - ss(3.0, 3.2, t)); }
    else if (t < 7.8) { const c = key([{ t: 5.6, p: [.15, 1.5, 2.0], l: [0, 1.3, .25] }, { t: 7.8, p: [.12, 1.48, 1.7], l: [0, 1.3, .25] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else if (t < 10.4) { const c = key([{ t: 7.8, p: [-.3, 2.0, 3.0], l: [0, .85, -.5] }, { t: 10.4, p: [-.2, 1.85, 2.7], l: [0, .85, -.5] }], t); E.setCam(cam, c.p, c.l); fov = 50; }
    else if (t < 12.3) { const c = key([{ t: 10.4, p: [.2, 1.45, 1.7], l: [0, 1.28, .25] }, { t: 12.3, p: [.18, 1.43, 1.5], l: [0, 1.3, .25] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else if (t < 14.0) { E.setCam(cam, [1.95, 1.35, 1.35], [.95, 1.18, .25]); fov = 50; }
    else if (t < 15.9) { const c = key([{ t: 14.0, p: [1.85, 1.15, 1.7], l: [.45, .6, -.55] }, { t: 15.9, p: [1.84, 1.13, 1.6], l: [.45, .6, -.55] }], t); E.setCam(cam, c.p, c.l); fov = 50; }
    else if (t < 17.7) { E.setCam(cam, [1.45, 1.15, 1.3], [.95, .82, .35]); fov = 46; }
    else { const c = key([{ t: 17.7, p: [1.88, 1.15, 1.35], l: [.45, .6, -.55] }, { t: 20, p: [1.92, 1.3, 1.7], l: [.4, .6, -.6] }], t); E.setCam(cam, c.p, c.l); fov = 50; }
    cam.fov = fov; cam.updateProjectionMatrix();
    const warmK = on ? ss(ON, ON + 1.2, t) : 0;
    fx.tint = [lerp(.86, 1.08, warmK), lerp(.94, .98, warmK), lerp(1.12, .86, warmK)];
    if (t > ON && t < ON + .1) fx.flash = .35;
    if (t > 17.7) fx.desat = .15;
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > 3.3 && t < 5.6) E.hudShow('um1', { o: ss(3.3, 3.45, t) * (1 - ss(5.4, 5.6, t)) });
    if (t > 5.7 && t < 7.8) E.hudShow('abu1', { o: ss(5.7, 5.85, t) * (1 - ss(7.6, 7.8, t)) });
    if (t > 7.9 && t < 10.3) E.hudShow('mission', { o: 1 - ss(10.1, 10.3, t), s: back(ss(7.9, 8.2, t)) * .99 + .01 });
    if (t > 3.2 && t < 17.6) {
      const w = on ? lerp(8, 100, ss(ON, 15.0, t)) : lerp(60, 8, ss(8.0, 12.2, t));
      document.querySelector('.bar .fill').style.width = w + '%'; document.querySelector('.bar .v').textContent = Math.round(w) + '%';
      E.hudShow('warm', { o: ss(3.2, 3.4, t) * (1 - ss(17.4, 17.6, t)) * (w < 15 && Math.sin(t * 16) < 0 ? .5 : 1) });
      const n = tp.querySelector('.n'); n.textContent = temp + '°'; n.style.color = temp <= 6 ? '#9ad8ff' : temp >= 20 ? '#ffb24a' : '#fff';
      E.hudShow('temp', { o: ss(3.2, 3.4, t) * (1 - ss(17.4, 17.6, t)), s: temp <= 6 && (t * 2) % 1 < .2 ? 1.12 : 1 });
    }
    if (t > 10.4 && t < 12.3) E.hudShow('abu2', { o: ss(10.6, 10.75, t) * (1 - ss(12.1, 12.3, t)) });
    if (t > ON + .1 && t < 14.1) E.hudShow('lit', { o: 1 - ss(13.95, 14.1, t), s: back(ss(ON + .1, ON + .4, t)) * .99 + .01 });
    if (t > 14.1 && t < 15.9) E.hudShow('um2', { o: ss(14.1, 14.25, t) * (1 - ss(15.75, 15.9, t)) });
    if (t > 16.0 && t < 17.7) E.hudShow('abu3', { o: ss(16.0, 16.15, t) * (1 - ss(17.55, 17.7, t)), tx: t < 16.3 ? Math.sin(t * 80) * 6 : 0 });
    if (t > 17.8) E.hudShow('done', { o: 1, s: back(ss(17.8, 18.1, t)) * .99 + .01 });
  }

  ev(0, 'music', { sec: 'boss' }); ev(0, 'achieve'); ev(.4, 'blip');
  ev(3.0, 'music', { sec: 'home' }); ev(3.0, 'whoosh'); ev(3.0, 'wind', { d: 10.2 }); ev(3.3, 'shout');
  ev(5.7, 'mumble', { d: 1.6 });
  ev(7.8, 'music', { sec: 'load' }); ev(7.9, 'mission');
  for (let s = 8.6; s < 12.2; s += 1.1) ev(s, 'tick');
  for (let s = 9.0; s < 10.4; s += .12) ev(s, 'click');
  ev(10.6, 'mumble', { d: 1.2 });
  for (let s = 12.35; s < 12.9; s += .3) ev(s, 'step');
  ev(12.95, 'click'); ev(13.05, 'click'); ev(ON, 'whoosh'); ev(ON, 'music', { sec: 'street' }); ev(ON + .1, 'achieve');
  ev(14.1, 'shout');
  ev(16.0, 'mumble', { d: 1.4 });
  ev(17.7, 'whoosh'); ev(17.8, 'achieve'); ev(17.9, 'music', { sec: 'sad' });
  return { DUR, EV, render };
}
