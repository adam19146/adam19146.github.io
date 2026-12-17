// «التلفون الأرضي: مين معي؟» — طفولة الألفينات، الحلقة 4
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 20;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  E.hudAdd('year', `<div class="ps2p" style="font-size:64px;color:#ffd35a">2005</div><div style="font-size:84px;line-height:1.3;margin-top:16px">بدك تحكي مع صاحبك.<br>ع التلفون الأرضي.</div>`, `top:230px;${hz}`, '2005 بدك تحكي مع صاحبك. ع التلفون الأرضي.').className = 'big';
  const dial = E.hudAdd('dial', '<div style="font-size:40px;color:#f5d777">جاري الاتصال…</div><div class="n ps2p" style="direction:ltr;font-size:52px;margin-top:10px;letter-spacing:4px">02-</div>', 'left:140px;width:800px;top:300px;box-sizing:border-box;padding:24px 34px;text-align:center', 'جاري الاتصال');
  dial.className = 'panel'; dial.dataset.pass = '1';
  E.hudAdd('brave', '<div>الشجاعة <span class="v" style="color:#ff7b6b">100%</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', '', 'الشجاعة').className = 'panel bar';
  const tm = E.hudAdd('timer', '<div style="font-size:36px;color:#f5d777">المكالمة</div><div class="n ps2p" style="direction:ltr;font-size:44px">00:00</div>', 'right:50px;top:120px;padding:16px 30px;text-align:center', 'المكالمة');
  tm.className = 'panel'; tm.dataset.pass = '1';
  E.hudAdd('boss', '<div class="hd">⚠ زعيم المرحلة ⚠</div><div class="bd">أبو صاحبك ردّ</div>', 'top:310px', 'زعيم المرحلة أبو صاحبك رد').className = 'panel mission';
  E.hudAdd('abu1', '<div class="name">أبو أحمد (عالخط)</div>ألو… مين معي؟<div class="tri"></div>', '', 'أبو أحمد عالخط ألو… مين معي؟').className = 'panel dlg';
  E.hudAdd('me', '<div class="name">إنت</div>ممـ… ممكن أحكي مع أحمد؟<div class="tri"></div>', '', 'إنت ممكن أحكي مع أحمد؟').className = 'panel dlg';
  E.hudAdd('abu2', '<div class="name">أبو أحمد (عالخط)</div>أحمد بيدرس. إنت ابن مين؟<div class="tri"></div>', '', 'أبو أحمد عالخط أحمد بيدرس. إنت ابن مين؟').className = 'panel dlg';
  E.hudAdd('me2', '<div class="name">إنت</div>…بحكيله بكرا بالمدرسة<div class="tri"></div>', '', 'إنت بحكيله بكرا بالمدرسة').className = 'panel dlg';
  E.hudAdd('gen', `<div style="font-size:80px;line-height:1.25">جيل كامل اتربّى<br>على رعب كلمة<br><span style="color:#ff5a4a">«مين معي؟»</span></div>`, `top:220px;${hz}`, 'جيل كامل اتربى على رعب كلمة مين معي؟').className = 'big';

  // ---------- the hallway ----------
  const sc = E.newScene(0x1a1612, 5, 14);
  const hemi = new THREE.HemisphereLight(0xfff0d8, 0x4a3a2a, .85); sc.add(hemi);
  const bulb = new THREE.PointLight(0xffd8a0, 2.6, 5, 1.2); bulb.position.set(.2, 2.2, .6); sc.add(bulb);
  sc.add(plane(8, 8, mat(0, { map: E.tileTex('#c8b89a', '#b5a586', 4, 151, [8, 8]) }), 0, 0, 0, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0xd8c8a8, 14, 152, 64, [3, 2]) });
  sc.add(plane(8, 3, wallM, 0, 1.5, -.55), plane(8, 3, wallM, -1.6, 1.5, 0, 0, PI / 2));
  sc.add(box(8, .12, .03, mat(0x8a6a4a), 0, .06, -.53));
  // wall calendar 2005 + framed picture
  sc.add(plane(.36, .5, mat(0, { map: E.canvasTex(32, 44, (g, w, h) => { g.fillStyle = '#f2ece0'; g.fillRect(0, 0, w, h); g.fillStyle = '#b83a2a'; g.fillRect(0, 0, w, 14); g.fillStyle = '#555'; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) g.fillRect(3 + c * 6, 18 + r * 6, 4, 3); }) }), -.55, 1.45, -.54));
  sc.add(box(.5, .4, .03, mat(0x5a3a22), .9, 1.6, -.53), plane(.42, .32, mat(0, { map: E.noiseTex(0x6a8a9a, 40, 153, 16) }), .9, 1.6, -.51));
  // phone table with a doily and the beige phone
  const tbl = mat(0x6a4a2a);
  sc.add(box(.5, .04, .36, tbl, .42, .62, -.3));
  for (const [x, z] of [[.21, -.45], [.63, -.45], [.21, -.15], [.63, -.15]]) sc.add(box(.035, .62, .035, tbl, x, .31, z));
  sc.add(cyl(.17, .17, .006, mat(0xf2f0e8), 12, .42, .645, -.3));
  const beige = mat(0xd8ccb0);
  const base = new THREE.Group(); base.position.set(.42, .65, -.3); base.rotation.y = -.35; sc.add(base);
  base.add(box(.2, .07, .22, beige, 0, .035, 0), box(.2, .04, .1, beige, 0, .08, -.07));
  const keys = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const k = box(.03, .012, .025, mat(0xf4f0e6, { noCache: true }), -.04 + c * .04, .074, .02 + r * .03 - .02); base.add(k); keys.push(k); }
  const hs = new THREE.Group(); hs.add(box(.05, .04, .22, beige), box(.06, .05, .05, beige, 0, -.02, .1), box(.06, .05, .05, beige, 0, -.02, -.1));
  sc.add(hs);
  // coiled cord: a chain of small boxes from the base to the handset
  const cord = []; for (let i = 0; i < 14; i++) { const c = box(.018, .018, .018, mat(0xc8bca0)); sc.add(c); cord.push(c); }
  // stool
  sc.add(cyl(.14, .14, .04, mat(0x8a3a2a), 10, 0, .22, 0)); for (const a of [0, 2.1, 4.2]) sc.add(cyl(.015, .015, .22, mat(0x444444), 5, Math.cos(a) * .1, .11, Math.sin(a) * .1));
  // kitchen doorway glow on the left wall
  sc.add(box(.03, 2.0, .9, glow(0xffe8c0), -1.58, 1.0, 1.0));

  const kid = E.makePerson({ shirt: 0xc94a3a, pants: 0x2a3a6a, hairStyle: 'short', skin: 0xc8946c, scale: .6 });
  kid.root.position.set(0, .0, 0); sc.add(kid.root);
  const cam = E.camera(46);
  const SIT = { hy: -.62, llF: 1.45, rlF: 1.45, lk: 1.45, rk: 1.45, llO: .15, rlO: .15, tx: .05, laF: .3, raF: .3, leF: .6, reF: .6, laO: .1, raO: .1 };
  const NUM = '02-2456781';
  const DIAL0 = 3.4, DIAL1 = 5.0, PICK = 6.4, HANG = 15.6;

  function render(t) {
    // ---------- kid ----------
    const p = { ...SIT };
    let ear = false;
    if (t < DIAL0) { p.ny = -.45 * ss(1.0, 1.6, t); p.nx = .2; p.browUp = .3; }
    else if (t < DIAL1 + .2) {                // left hand holds the handset at the ear, right hand dials
      ear = true; const tap = Math.max(0, Math.sin((t - DIAL0) * PI * 5)) * .12;
      p.raF = .95; p.reF = .55 + tap; p.raO = .05; p.ny = -.5; p.nx = .35; p.tx = .15;
    } else { ear = true; p.ny = -.1; p.nx = .05; }
    if (ear) { p.laF = .35; p.leF = 2.6; p.laO = .55; p.nz = .1; }
    if (t > PICK && t < HANG) { p.browUp = 1; p.mouth = (t > 11.2 && t < 13.4) ? E.talkMouth(t) * .7 : .25; p.nx = 0; p.tx = -.06 - ss(PICK, 7.0, t) * .05; }
    if (t > 13.4 && t < HANG) { p.ny = Math.sin(t * 25) * .04; p.tx = -.12; }
    if (t > HANG) { ear = false; const k = ss(HANG, HANG + .25, t); p.raF = lerp(1.1, .3, ss(HANG + .3, HANG + .7, t)); p.reF = .6; p.tx = .25 * (1 - ss(16.0, 16.6, t)); p.nx = .3; p.mouth = t > 15.8 && t < 17.6 ? E.talkMouth(t) * .5 : 0; p.browUp = .5; p.ny = -.3 * k * (1 - ss(17.6, 18.0, t)); }
    if (t > 17.7) { p.nx = .1; p.tx = .12; p.laF = .5; p.raF = .5; p.leF = .9; p.reF = .9; p.brow = .2; p.ny = 0; }
    p.blink = (t % 3.3) < .07;
    kid.setPose(p);
    // handset
    if (ear) { kid.L.el.add(hs); hs.position.set(.03, -.34, .02); hs.rotation.set(0, 0, 0); }
    else if (t > HANG && t < HANG + .3) { kid.L.el.add(hs); hs.position.set(0, -.33, .05); hs.rotation.set(0, 0, 0); }
    else { sc.add(hs); hs.position.set(.42, .755, -.3); hs.rotation.set(0, -.35 + PI / 2, 0); }
    // dialled key flashes
    const digits = NUM.replace('-', '');
    const nd = clamp(Math.floor((t - DIAL0) / ((DIAL1 - DIAL0) / 8)) + 2, 2, 9);
    keys.forEach((k, i) => k.material.color.set(t > DIAL0 && t < DIAL1 && i === (+digits[nd] || 10) % 12 ? 0xffd35a : 0xf4f0e6));
    // cord
    const a = new THREE.Vector3(.42 - .08, .72, -.24), b = new THREE.Vector3(); hs.getWorldPosition(b);
    cord.forEach((c, i) => { const k = (i + .5) / cord.length; c.position.lerpVectors(a, b, k); c.position.y -= Math.sin(k * PI) * .12; c.position.x += Math.sin(i * 2.2) * .012; });

    bulb.intensity = t > 17.7 ? 1.6 : 2.6;

    // ---------- camera ----------
    let fov = 46, fx = {};
    if (t < DIAL0) { const c = key([{ t: 0, p: [.75, 1.3, 2.4], l: [.15, .55, -.1] }, { t: DIAL0, p: [.6, 1.15, 1.8], l: [.15, .55, -.1] }], t); E.setCam(cam, c.p, c.l); }
    else if (t < PICK) { const c = key([{ t: DIAL0, p: [.4, .95, .7], l: [.3, .6, -.2] }, { t: PICK, p: [.35, .92, .6], l: [.28, .62, -.2] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else if (t < 11.2) { const c = key([{ t: PICK, p: [.08, .8, 1.05], l: [0, .68, 0] }, { t: 9.0, p: [.07, .78, .95], l: [0, .62, 0] }, { t: 11.2, p: [.06, .76, .85], l: [0, .58, 0] }], t); E.setCam(cam, c.p, c.l); fov = 40; if (t < PICK + .1) fx.flash = .35; }
    else if (t < 13.4) { const c = key([{ t: 11.2, p: [-.45, .82, .95], l: [.05, .55, 0] }, { t: 13.4, p: [-.4, .8, .85], l: [.05, .55, 0] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else if (t < HANG) { const c = key([{ t: 13.4, p: [.08, .76, .9], l: [0, .58, 0] }, { t: HANG, p: [.05, .74, .7], l: [0, .6, 0] }], t); E.setCam(cam, c.p, c.l); fov = 40; cam.position.x += Math.sin(t * 40) * .004; }
    else if (t < 17.7) { E.setCam(cam, [.55, 1.05, 1.5], [.15, .55, -.1]); fov = 46; if (t < HANG + .1) fx.flash = .3; }
    else { const c = key([{ t: 17.7, p: [.55, .95, 1.4], l: [.1, .6, -.1] }, { t: 20, p: [.7, 1.15, 2.0], l: [.1, .6, -.1] }], t); E.setCam(cam, c.p, c.l); fov = 46; fx.desat = .3; }
    cam.fov = fov; cam.updateProjectionMatrix();
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .2 && t < DIAL0) E.hudShow('year', { o: ss(.2, .5, t) * (1 - ss(DIAL0 - .25, DIAL0, t)) });
    if (t > DIAL0 && t < PICK) {
      const shown = NUM.slice(0, clamp(Math.floor((t - DIAL0) / ((DIAL1 - DIAL0) / 8)) + 3, 3, NUM.length));
      dial.querySelector('.n').textContent = shown;
      dial.firstElementChild.textContent = t > DIAL1 ? 'ترررن… ترررن…' : 'جاري الاتصال…';
      E.hudShow('dial', { o: ss(DIAL0, DIAL0 + .15, t) * (1 - ss(PICK - .15, PICK, t)) });
    }
    if (t > DIAL0 && t < 17.6) {
      const br = t < PICK ? lerp(100, 70, ss(DIAL0, PICK, t)) : t < 9 ? lerp(70, 30, ss(PICK, 7.2, t)) : t < 13.4 ? lerp(30, 12, ss(11.2, 13.4, t)) : lerp(12, 0, ss(13.6, 15.0, t));
      document.querySelector('.bar .fill').style.width = br + '%'; document.querySelector('.bar .v').textContent = Math.round(br) + '%';
      E.hudShow('brave', { o: ss(DIAL0, DIAL0 + .2, t) * (1 - ss(17.4, 17.6, t)) * (br < 15 && Math.sin(t * 16) < 0 ? .5 : 1) });
      const sec = t < PICK ? 0 : Math.floor(Math.min(t, HANG) - PICK);
      tm.querySelector('.n').textContent = '00:' + String(sec).padStart(2, '0');
      E.hudShow('timer', { o: ss(DIAL0, DIAL0 + .2, t) * (1 - ss(17.4, 17.6, t)) });
    }
    if (t > PICK && t < 9.0) E.hudShow('boss', { o: 1 - ss(8.8, 9.0, t), s: back(ss(PICK, PICK + .3, t)) * .99 + .01, tx: t < PICK + .4 ? Math.sin(t * 80) * 6 : 0 });
    if (t > 9.0 && t < 11.2) E.hudShow('abu1', { o: ss(9.0, 9.15, t) * (1 - ss(11.05, 11.2, t)) });
    if (t > 11.2 && t < 13.4) E.hudShow('me', { o: ss(11.2, 11.35, t) * (1 - ss(13.25, 13.4, t)) });
    if (t > 13.4 && t < HANG) E.hudShow('abu2', { o: ss(13.4, 13.55, t) * (1 - ss(15.45, HANG, t)) });
    if (t > 15.8 && t < 17.6) E.hudShow('me2', { o: ss(15.8, 15.95, t) * (1 - ss(17.45, 17.6, t)) });
    if (t > 17.8) E.hudShow('gen', { o: ss(17.8, 18.1, t) });
  }

  ev(0, 'music', { sec: 'nostalgia' }); ev(.2, 'blip');
  ev(DIAL0 - .3, 'cloth');
  for (let i = 0; i < 8; i++) ev(DIAL0 + i * (DIAL1 - DIAL0) / 8, 'blip');
  ev(DIAL1 + .15, 'buzz'); ev(DIAL1 + .55, 'buzz'); ev(DIAL1 + 1.0, 'buzz');
  ev(PICK, 'music', { sec: 'load' }); ev(PICK, 'click'); ev(PICK + .05, 'alert');
  for (let s = PICK + .6; s < HANG; s += .7) ev(s, 'heart');
  ev(9.0, 'mumble', { d: 1.4 });
  ev(11.3, 'shout');
  ev(13.4, 'mumble', { d: 1.8 });
  ev(HANG, 'music', { sec: 'stop' }); ev(HANG, 'thud'); ev(HANG + .05, 'click');
  ev(15.8, 'mumble', { d: 1.0 });
  ev(17.7, 'music', { sec: 'sad' }); ev(17.8, 'blip');
  return { DUR, EV, render };
}
