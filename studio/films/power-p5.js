// «سجّل الأغنية من الراديو» — طفولة الألفينات، الحلقة 5
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 23;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  E.hudAdd('year', `<div class="ps2p" style="font-size:64px;color:#ffd35a">2003</div><div style="font-size:84px;line-height:1.3;margin-top:16px">بدك الأغنية؟<br>استنّاها عالراديو.</div>`, `top:200px;${hz}`, '2003 بدك الأغنية؟ استناها عالراديو.').className = 'big';
  const wt = E.hudAdd('wait', '<div style="font-size:44px;color:#f5d777">بانتظار الأغنية...</div><div class="n ps2p" style="direction:ltr;font-size:60px;margin-top:12px">00:00</div>', 'left:190px;width:700px;top:290px;box-sizing:border-box;padding:24px 34px;text-align:center', 'بانتظار الأغنية');
  wt.className = 'panel'; wt.dataset.pass = '1';
  E.hudAdd('now', '<div class="hd">⚠ بدت الأغنية ⚠</div><div class="bd">اضغط REC هلّأ!</div>', 'top:1150px', 'بدت الأغنية اضغط REC هلأ!').className = 'panel mission';
  const rec = E.hudAdd('rec', '<div style="display:flex;justify-content:space-between"><span>التسجيل</span><span class="v ps2p" style="direction:ltr;color:#ff5a4a;font-size:32px;padding-top:8px">0%</span></div><div class="track"><div class="fill" style="width:0%"></div></div>', 'width:520px', 'التسجيل');
  rec.className = 'panel bar'; rec.dataset.pass = '1';
  const dlg = (id, n, txt) => { E.hudAdd(id, `<div class="name">${n}</div>${txt}<div class="tri"></div>`, '', n + ' ' + txt).className = 'panel dlg'; };
  dlg('sh', 'إنت', 'ششش... ولا نَفَس!');
  dlg('mom', 'الإم', 'يلّااا! الأكل بِرِد!!');
  dlg('cry', 'إنت', 'يمّااا! انطبع صوتك عالشريط!');
  E.hudAdd('later', `<div style="font-size:90px;line-height:1.3">بعد أكتر<br>من 20 سنة</div>`, `top:700px;${hz}`, 'بعد أكتر من 20 سنة').className = 'big';
  dlg('tape', 'الشريط', '«يلّااا! الأكل بِرِد!!»');
  E.hudAdd('gen', `<div style="font-size:84px;line-height:1.3">نسيت الأغنية.<br><span style="color:#ffd35a">بس ضلّ صوت إمي.</span></div>`, `top:220px;${hz}`, 'نسيت الأغنية. بس ضل صوت إمي.').className = 'big';

  // ---------- the boombox (faces +z) ----------
  const grey = mat(0x3a3c42), silver = mat(0xb4b8c0), black = mat(0x17181c);
  function boombox() {
    const g = new THREE.Group();
    g.add(box(.62, .3, .16, grey, 0, .15, 0), box(.6, .05, .165, silver, 0, .275, 0), box(.5, .025, .03, black, 0, .4, 0), box(.025, .1, .03, black, -.25, .35, 0), box(.025, .1, .03, black, .25, .35, 0));
    for (const x of [-.2, .2]) { const a = cyl(.092, .092, .02, silver, 14, x, .135, .08); a.rotation.x = PI / 2; const b = cyl(.078, .078, .025, black, 14, x, .135, .082); b.rotation.x = PI / 2; const c = cyl(.026, .026, .03, silver, 10, x, .135, .084); c.rotation.x = PI / 2; g.add(a, b, c); }
    g.add(box(.18, .125, .01, black, 0, .14, .082), box(.155, .09, .012, mat(0xe8dcc0), 0, .145, .084), box(.155, .02, .013, mat(0xc8402a), 0, .175, .085));
    const reels = [-.035, .035].map(x => { const r = new THREE.Group(); r.position.set(x, .135, .093); const d = cyl(.02, .02, .006, mat(0xffffff), 8); d.rotation.x = PI / 2; r.add(d, box(.034, .007, .009, black), box(.007, .034, .009, black)); g.add(r); return r; });
    const keys = [0, 1, 2, 3, 4].map(i => { const k = box(.034, .022, .045, i === 0 ? mat(0xd02a20) : silver, -.08 + i * .04, .31, .04); g.add(k); return k; });
    const led = box(.016, .016, .01, new THREE.MeshBasicMaterial({ color: 0x3a0a0a }), .25, .275, .085); g.add(led);
    g.add(box(.2, .022, .01, glow(0xffc070), -.06, .275, .084));
    const ant = cyl(.005, .005, .55, silver, 5, .27, .52, -.05); ant.rotation.z = -.35; g.add(ant);
    return { g, reels, keys, led };
  }

  // ---------- 2003: the boys' room ----------
  const sc = E.newScene(0x2a2420, 5, 14);
  const hemi = new THREE.HemisphereLight(0xfff0d8, 0x5a4a3a, .95); sc.add(hemi);
  const sunL = new THREE.DirectionalLight(0xffd8a0, .75); sunL.position.set(2.5, 3.5, 4); sc.add(sunL);
  const bulb = new THREE.PointLight(0xffd8a0, 1.4, 5, 1.2); bulb.position.set(0, 2.2, .8); sc.add(bulb);
  sc.add(plane(8, 8, mat(0, { map: E.tileTex('#c8b89a', '#b5a586', 4, 191, [8, 8]) }), 0, 0, 0, -PI / 2));
  sc.add(plane(2.6, 1.8, mat(0, { map: E.plaidTex('#7a2a2a', '#c8a04a', '#2a2a5a') }), 0, .005, .2, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0xa8c0c8, 14, 192, 64, [3, 2]) });
  sc.add(plane(8, 3, wallM, 0, 1.5, -1.5), plane(8, 3, wallM, 2.1, 1.5, 0, 0, -PI / 2), plane(8, 3, wallM, -2.1, 1.5, 0, 0, PI / 2));
  // door frame with a bright corridor, back left
  const DX = -.95;
  sc.add(box(.96, 2.12, .04, mat(0x8a6a4a), DX, 1.06, -1.49), plane(.8, 2.0, glow(0xffe0a8), DX, 1.0, -1.465));
  // posters, shelf with tapes
  const poster = (x, y, c1, c2) => sc.add(plane(.5, .68, mat(0, { map: E.canvasTex(32, 44, (g) => { g.fillStyle = c1; g.fillRect(0, 0, 32, 44); g.fillStyle = c2; g.beginPath(); g.arc(16, 16, 9, 0, 7); g.fill(); g.fillRect(4, 30, 24, 8); }) }), x, y, -1.48));
  poster(.15, 1.6, '#1a2a6a', '#e8c83a'); poster(.85, 1.65, '#6a1a1a', '#f0f0f0');
  sc.add(box(.9, .04, .2, mat(0x6a4a2a), .5, 1.1, -1.4));
  for (let i = 0; i < 12; i++) sc.add(box(.03, .13, .1, mat([0xc8402a, 0x3a6ac0, 0xe8dcc0, 0x3a8a5a][i % 4]), .18 + i * .045, 1.185, -1.4));
  // low table + boombox, turned to the kid and the camera
  const tbl = mat(0x6a4a2a);
  sc.add(box(.8, .04, .45, tbl, .33, .4, .05)); for (const [x, z] of [[-.03, -.13], [.69, -.13], [-.03, .23], [.69, .23]]) sc.add(box(.04, .4, .04, tbl, x, .2, z));
  const bb = boombox(); bb.g.position.set(.36, .42, .05); bb.g.rotation.y = -.3; sc.add(bb.g);
  sc.add(box(.11, .02, .07, mat(0xe8dcc0), .02, .43, .16), box(.11, .02, .07, mat(0xc8402a), .03, .45, .15));
  sc.add(cyl(.14, .14, .04, mat(0x3a6ac0), 10, -.3, .24, .05)); for (const a of [0, 2.1, 4.2]) sc.add(cyl(.015, .015, .24, mat(0x444444), 5, -.3 + Math.cos(a) * .1, .12, .05 + Math.sin(a) * .1));
  const kid = E.makePerson({ shirt: 0xc94a3a, pants: 0x2a3a6a, hairStyle: 'short', skin: 0xc8946c, scale: .6 });
  kid.root.position.set(-.3, .02, .05); sc.add(kid.root);
  const hand = new THREE.Group(); { const sk = mat(0xc8946c); const fa = cyl(.026, .03, .34, sk, 6, -.2, .155, .06); fa.rotation.z = PI / 2 - .35; const sl = cyl(.05, .05, .2, mat(0xc94a3a), 6, -.42, .235, .06); sl.rotation.z = PI / 2 - .35; hand.add(box(.022, .06, .024, sk, 0, .03, 0), box(.075, .06, .08, sk, -.025, .085, .01), fa, sl); } bb.g.add(hand);
  const mom = E.makePerson({ shirt: 0x4b5c7a, skirt: 0x3d4a66, pants: 0x3d4a66, hairStyle: 'scarf', scarf: 0x6b2f45, skin: 0xc28b63, scale: .85 });
  mom.root.position.set(DX, 0, -1.15); sc.add(mom.root);
  mom.R.el.add(box(.03, .3, .03, mat(0xb8863a), 0, -.45, .05), box(.08, .1, .03, mat(0xb8863a), 0, -.62, .05)); // wooden spoon

  // ---------- today: same boombox, night, a desk lamp ----------
  const nw = E.newScene(0x10121c, 5, 14);
  nw.add(new THREE.HemisphereLight(0x8a9ac8, 0x3a2e28, .6));
  const lampL = new THREE.PointLight(0xffb868, 4.2, 4.5, 1.1); lampL.position.set(.75, 1.35, .6); nw.add(lampL);
  const wall2 = mat(0, { map: E.noiseTex(0x7a7e88, 10, 193, 64, [3, 2]) });
  nw.add(plane(8, 3, wall2, 0, 1.5, -1.2), plane(8, 8, mat(0x5a4636), 0, 0, 0, -PI / 2));
  nw.add(box(.9, 1.0, .04, mat(0xd8d8d8), -.75, 1.75, -1.18), plane(.8, .9, new THREE.MeshBasicMaterial({ color: 0x141c38, fog: false }), -.75, 1.75, -1.15));
  for (let i = 0; i < 9; i++) nw.add(box(.03, .03, .01, glow(0xffd08a), -1.08 + (i * .37 % .66), 1.4 + (i * .23 % .5), -1.14));
  nw.add(box(1.5, .05, .65, mat(0x7a5634), .25, .72, .1)); for (const x of [-.45, .95]) nw.add(box(.05, .72, .6, mat(0x7a5634), x, .36, .1));
  const bb2 = boombox(); bb2.g.position.set(.38, .745, .1); bb2.g.rotation.y = -.35; nw.add(bb2.g);
  nw.add(cyl(.07, .09, .03, black, 10, .88, .76, -.05), cyl(.012, .012, .5, black, 5, .88, 1.0, -.05), cyl(.05, .11, .12, mat(0xc8402a), 10, .84, 1.28, 0));
  const man = E.makePerson({ shirt: 0x3a4a5a, pants: 0x2a2a30, hairStyle: 'short', beard: 0x1c130e, skin: 0xc8946c });
  man.root.position.set(-.24, 0, -.36); nw.add(man.root);
  nw.add(box(.45, .05, .42, mat(0x3a3a40), -.24, .46, -.4));
  const cam = E.camera(46);
  const SIT = { hy: -.6, llF: 1.45, rlF: 1.45, lk: 1.45, rk: 1.45, llO: .12, rlO: .12, tx: .1, laF: .3, raF: .3, leF: .7, reF: .7 };
  const W0 = 3.2, NOW = 6.0, REC = 7.3, MOM = 10.2, CRY = 12.2, LATER = 14.4, TODAY = 15.6;

  function render(t) {
    let c, fov = 46, fx = {};
    if (t < LATER + .3) {
      const p = { ...SIT, blink: (t % 3.2) < .07 };
      let ry = .75;
      if (t < W0) { p.nx = .2; p.tx = .2; p.browUp = .3; }
      else if (t < NOW) { const k = (t - W0) / (NOW - W0); p.tx = .25; p.nx = .15 + Math.max(0, Math.sin(t * 3)) * .4 * k; p.raF = .9; p.reF = 1.9; p.raO = -.2; p.blink = Math.sin(t * 3) > .2 || p.blink; }
      else if (t < REC) { p.browUp = 1; p.mouth = .5; p.tx = -.02; p.laF = lerp(.5, 1.25, ss(REC - .45, REC, t)); p.leF = .3; }
      else if (t < MOM) { p.browUp = 1; p.laF = 1.25 - ss(REC + .3, REC + .7, t) * .7; p.leF = lerp(.3, 1.2, ss(REC + .3, REC + .7, t)); p.raF = 1.1; p.reF = 2.2; p.raO = -.35; p.tx = .12 + Math.sin(t * 30) * .006; p.mouth = 0; }
      else if (t < CRY) { p.browUp = 1; p.brow = .9; p.mouth = .9; p.laF = 2.5; p.raF = 2.5; p.leF = 1.9; p.reF = 1.9; p.laO = .25; p.raO = .25; p.tx = -.08; }
      else { p.brow = .9; p.browUp = .6; p.mouth = E.talkMouth(t); p.laF = 1.0 + Math.sin(t * 9) * .25; p.raF = 1.0 - Math.sin(t * 9) * .25; p.laO = .3; p.raO = .3; p.leF = .9; p.reF = .9; ry = .35; p.nx = -.1; }
      kid.setPose(p); kid.root.rotation.y = ry;
      const momOn = t > MOM - .05 && t < CRY; mom.root.visible = momOn;
      const mk = ss(MOM - .05, MOM + .2, t);
      mom.root.position.x = DX - (1 - mk) * .4; mom.root.rotation.y = .35;
      mom.setPose({ raF: 1.5 + Math.sin(t * 9) * .25, reF: .9, raO: .2, laF: .3, leF: 1.5, laO: .45, tx: .1, mouth: t < CRY ? Math.max(.3, E.talkMouth(t)) : 0, brow: t < CRY ? -.5 : .2, browUp: t > CRY ? 1 : 0 });
      const spin = t > REC ? (t - REC) * 4 : 0; bb.reels.forEach(r => { r.rotation.z = -spin; });
      bb.keys[0].position.y = t > REC ? .3 : .31;
      bb.led.material.color.set(t > REC && (t * 3 % 1) < .6 ? 0xff2a1a : 0x3a0a0a);
      hand.visible = t > NOW + .5 && t < REC + .5; { const k = ss(NOW + .5, REC - .25, t), d = ss(REC - .2, REC, t); hand.position.set(-.08 - (1 - k) * .35, .322 + (1 - k) * .12 + (1 - d) * .045 - .006, .045); }
      const beat = t > NOW ? Math.abs(Math.sin(t * 6.5)) * .012 : 0; bb.g.scale.setScalar(1 + beat);

      if (t < W0) c = key([{ t: 0, p: [.2, 1.15, 2.3], l: [.05, .72, 0] }, { t: W0, p: [.15, 1.05, 1.9], l: [.05, .72, 0] }], t);
      else if (t < NOW) c = key([{ t: W0, p: [.2, .95, 1.6], l: [-.06, .68, .05] }, { t: NOW, p: [.15, .92, 1.4], l: [-.06, .68, .05] }], t);
      else if (t < REC + .5) { c = key([{ t: NOW, p: [.2, .92, 1.0], l: [.28, .6, .05] }, { t: REC, p: [.22, .9, .82], l: [.3, .58, .05] }], t); }
      else if (t < MOM) { c = key([{ t: REC + .5, p: [.2, .85, 1.05], l: [-.12, .62, .05] }, { t: MOM, p: [.1, .82, .85], l: [-.17, .64, .05] }], t); }
      else if (t < CRY) { c = key([{ t: MOM, p: [.35, 1.15, 2.1], l: [-.5, .95, -.6] }, { t: CRY, p: [.25, 1.15, 1.75], l: [-.55, 1.0, -.6] }], t); if (t < MOM + .4) { c = { p: [c.p[0] + Math.sin(t * 80) * .02, c.p[1], c.p[2]], l: c.l }; } }
      else c = key([{ t: CRY, p: [-.1, .9, 1.2], l: [-.22, .64, .05] }, { t: LATER, p: [-.12, .88, 1.05], l: [-.24, .64, .05] }], t);
      if (t > MOM && t < MOM + .15) fx.flash = .45;
      if (t > NOW && t < NOW + .12) fx.flash = .35;
      fx.tint = [1.04, 1.0, .94];
      if (t > LATER) fx.fade = ss(LATER, LATER + .3, t);
      E.setCam(cam, c.p, c.l, fov); E.draw(sc, cam, fx);
    } else {
      const p = { ...SIT, hy: -.5, tx: .12, nx: .12, laF: .75, raF: .75, leF: .75, reF: .75, laO: .1, raO: .1, blink: (t % 3.4) < .07 };
      const press = ss(15.9, 16.3, t) * (1 - ss(16.6, 17.0, t)); p.laF = lerp(.75, 1.2, press); p.leF = lerp(.75, .3, press);
      if (t > 17.0) { p.browUp = 1; p.mouth = .2 * ss(17.2, 17.8, t); p.nx = .05; p.brow = .4; }
      if (t > 19.0) { p.blink = true; p.nx = lerp(.05, .22, ss(19, 20, t)); p.mouth = .22; p.raF = lerp(.75, 1.15, ss(19, 20, t)); p.reF = lerp(.75, 2.2, ss(19, 20, t)); p.raO = -.2; }
      man.setPose(p); man.root.rotation.y = .3;
      const spin = t > 16.4 ? (t - 16.4) * 4 : 0; bb2.reels.forEach(r => { r.rotation.z = -spin; });
      c = t < 17.0 ? key([{ t: TODAY, p: [.15, 1.35, 2.2], l: [.1, .98, 0] }, { t: 17.0, p: [.15, 1.32, 2.0], l: [.1, .98, 0] }], t)
        : t < 19.2 ? key([{ t: 17.0, p: [.05, 1.22, 1.35], l: [-.15, 1.0, -.3] }, { t: 19.2, p: [.02, 1.2, 1.15], l: [-.17, 1.0, -.3] }], t)
        : key([{ t: 19.2, p: [.15, 1.3, 2.1], l: [.1, 1.1, 0] }, { t: 23, p: [.2, 1.45, 2.7], l: [.1, 1.12, 0] }], t);
      fx.fade = 1 - ss(TODAY, TODAY + .35, t); if (t < TODAY) fx.fade = 1;
      E.setCam(cam, c.p, c.l, 46); E.draw(nw, cam, fx);
    }

    // ---------- HUD ----------
    if (t > .1 && t < W0) E.hudShow('year', { o: ss(.1, .35, t) * (1 - ss(W0 - .2, W0, t)) });
    if (t > W0 && t < NOW) { const m = Math.floor(lerp(0, 187, ss(W0 + .1, NOW - .3, t))); wt.querySelector('.n').textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); E.hudShow('wait', { o: ss(W0, W0 + .2, t) * (1 - ss(NOW - .1, NOW, t)) }); }
    if (t > NOW && t < REC + .5) E.hudShow('now', { o: 1 - ss(REC + .3, REC + .5, t), s: back(ss(NOW, NOW + .3, t)) * .99 + .01, tx: t < NOW + .4 ? Math.sin(t * 80) * 6 : 0 });
    if (t > REC + .4 && t < LATER) {
      const v = lerp(0, 93, clamp((t - REC) / (MOM - REC))); document.querySelector('.bar .fill').style.width = v + '%'; document.querySelector('.bar .v').textContent = Math.round(v) + '%';
      E.hudShow('rec', { o: ss(REC + .4, REC + .6, t) * (1 - ss(LATER - .2, LATER, t)) * (t > MOM && Math.sin(t * 16) < 0 ? .5 : 1) });
    }
    if (t > 8.0 && t < MOM) E.hudShow('sh', { o: ss(8.0, 8.15, t) * (1 - ss(MOM - .08, MOM, t)) });
    if (t > MOM && t < CRY) E.hudShow('mom', { o: ss(MOM, MOM + .08, t) * (1 - ss(CRY - .15, CRY, t)), tx: t < MOM + .5 ? Math.sin(t * 80) * 10 : 0 });
    if (t > CRY && t < LATER) E.hudShow('cry', { o: ss(CRY + .05, CRY + .2, t) * (1 - ss(LATER - .15, LATER, t)) });
    if (t > LATER + .2 && t < 16.2) E.hudShow('later', { o: ss(LATER + .2, LATER + .4, t) * (1 - ss(15.95, 16.2, t)) });
    if (t > 17.0 && t < 19.2) E.hudShow('tape', { o: ss(17.0, 17.2, t) * (1 - ss(19.0, 19.2, t)) });
    if (t > 19.4) E.hudShow('gen', { o: ss(19.4, 19.8, t) });
  }

  ev(0, 'music', { sec: 'nostalgia' }); ev(.1, 'blip'); ev(.2, 'click');
  ev(W0, 'music', { sec: 'load' }); for (let s = W0 + .3; s < NOW - .2; s += .45) ev(s, 'tick'); ev(4.6, 'yawn');
  ev(NOW, 'music', { sec: 'home' }); ev(NOW, 'alert'); ev(REC, 'click'); ev(REC + .05, 'blip');
  for (let s = 8.0; s < MOM; s += .6) ev(s, 'heart');
  ev(8.0, 'whisper', { d: .8 });
  ev(MOM, 'music', { sec: 'stop' }); ev(MOM, 'door'); ev(MOM, 'shout'); ev(MOM + .9, 'shout');
  ev(CRY, 'fail'); ev(CRY + .1, 'shout');
  ev(LATER, 'powerdown');
  ev(16.4, 'click'); ev(16.45, 'hum', { d: 6 }); ev(17.0, 'mumble', { d: 1.4 });
  ev(19.2, 'music', { sec: 'nostalgia' }); ev(19.4, 'blip');
  return { DUR, EV, render };
}
