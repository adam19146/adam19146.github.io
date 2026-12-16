// «أبو العبد والأكياس» — طلعة وحدة وبس، الحلقة 3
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
  E.hudAdd('stats', stat('القوة', '90', 90, '#e04a3a') + stat('الصبر', '3', 3, '#3ab0e0') + stat('المشاوير', 'وحدة وبس', 100, '#e0c03a'),
    'left:60px;width:960px;top:1060px;box-sizing:border-box;padding:24px 36px 30px', 'القوة 90 الصبر 3 المشاوير وحدة وبس').className = 'panel';
  E.hudAdd('um1', '<div class="name">أم العبد (من فوق)</div>طلّعهم عمشوارين يا رجل!<div class="tri"></div>', '', 'أم العبد من فوق طلعهم عمشوارين يا رجل!').className = 'panel dlg';
  E.hudAdd('abu1', '<div class="name">أبو العبد</div>مشوارين؟! عيب عليكي<div class="tri"></div>', '', 'أبو العبد مشوارين؟! عيب عليكي').className = 'panel dlg';
  E.hudAdd('mission', '<div class="hd">★ وضع التحدي ★</div><div class="bd">14 كيس… طلعة وحدة</div>', '', 'وضع التحدي 14 كيس طلعة وحدة').className = 'panel mission';
  E.hudAdd('stam', '<div>النَّفَس <span class="v" style="color:#ff7b6b">100%</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', '', 'النفس').className = 'panel bar';
  const stairs = E.hudAdd('stairs', '<div style="font-size:36px;color:#f5d777">الدرج</div><div class="n ps2p" style="direction:ltr;font-size:40px">0/12</div>', 'right:50px;top:120px;padding:16px 28px;text-align:center', 'الدرج');
  stairs.className = 'panel'; stairs.dataset.pass = '1';
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('win', ach('إنجاز', 'بطل الطلعة الوحدة'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز بطل الطلعة الوحدة').className = 'panel';
  E.hudAdd('um2', '<div class="name">أم العبد</div>طيب… وين كيس البيض؟<div class="tri"></div>', '', 'أم العبد طيب… وين كيس البيض؟').className = 'panel dlg';
  E.hudAdd('done', ach('إنجاز جديد', 'عجّة عالدرج 100%'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد عجة عالدرج 100%').className = 'panel';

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

  // ---------- stairwell: 12 steps up toward +z, landing on top ----------
  const sc = E.newScene(0x2a2620, 7, 20);
  E.lights(sc, { sky: 0xfff2dc, ground: 0x6a5a48, hemi: 1.15, sun: 0xffe8c8, sunI: 1.0, dir: [1, 5, 7] });
  const bulb = new THREE.PointLight(0xffe0a8, 3, 6, 1.2); bulb.position.set(0, 4.2, 3.6); sc.add(bulb);
  const SH = .17, SD = .28, NS = 12, TOPY = SH * NS, TOPZ = SD * NS;
  const stepM = mat(0, { map: E.noiseTex(0xd8d0c0, 18, 91, 32, [1, 1]) }), noseM = mat(0x9a9080);
  for (let i = 0; i < NS; i++) { sc.add(box(1.3, SH * (i + 1), SD, stepM, 0, SH * (i + 1) / 2, i * SD + SD / 2)); sc.add(box(1.3, .02, .03, noseM, 0, SH * (i + 1), i * SD + .015)); }
  sc.add(plane(1.3, 4, mat(0, { map: E.tileTex('#c9c0ae', '#bab09c', 2, 92, [2, 6]) }), 0, .001, -1.8, -PI / 2));
  sc.add(box(1.3, TOPY, 1.6, stepM, 0, TOPY / 2, TOPZ + .8));
  const wallM = mat(0, { map: E.noiseTex(0xd9cfae, 14, 93, 64, [3, 4]) });
  sc.add(box(.1, 6, 10, wallM, -.7, 3, 1.5), box(.1, 6, 10, wallM, .7, 3, 1.5), box(1.5, 6, .1, wallM, 0, 3, TOPZ + 1.6), box(1.5, 6, .1, wallM, 0, 3, -3.4));
  // handrail
  const railM = mat(0x3a3a3a);
  const rail = box(.04, .04, Math.hypot(TOPZ, TOPY), railM, -.6, TOPY / 2 + .9, TOPZ / 2); rail.rotation.x = -Math.atan2(TOPY, TOPZ); sc.add(rail);
  for (let i = 0; i < NS; i += 2) sc.add(box(.02, .9, .02, railM, -.6, SH * (i + 1) + .45, i * SD + SD / 2));
  // apartment door on the right wall of the landing
  sc.add(box(.03, 2.05, .95, mat(0x0c0a08), .64, TOPY + 1.02, TOPZ + .75));
  const door = new THREE.Group(); door.position.set(.63, TOPY, TOPZ + .28); sc.add(door);
  door.add(box(.05, 2.0, .92, mat(0x6a3d22), 0, 1.0, .46), box(.06, .05, .12, mat(0xd8b04a), -.03, 1.0, .82));
  sc.add(box(.02, .14, .24, glow(0xeeeeee), .64, TOPY + 2.2, TOPZ + .75));
  // street door glow at the bottom
  sc.add(box(1.0, 2.1, .05, glow(0xfff4dc), 0, 1.05, -3.33));

  const abu = E.makePerson(abuOpts); sc.add(abu.root);
  abu.R.el.add(box(.1, .03, .27, slipM, 0, -.37, .06)); // the slipper rides on the wrist even today
  // bags: 7 per arm
  const bagCols = [0xf0f0ec, 0x5a8ad0, 0xf0f0ec, 0xd04a4a, 0xf0f0ec, 0x3a9a5a, 0xf0f0ec];
  const bags = [];
  function bagMesh(c) { const g = new THREE.Group(); g.add(box(.24, .3, .14, mat(c)), box(.025, .1, .025, mat(c), .07, .18, 0), box(.025, .1, .025, mat(c), -.07, .18, 0)); return g; }
  for (const [arm, side] of [[abu.L, 1], [abu.R, -1]]) for (let i = 0; i < 7; i++) {
    const b = bagMesh(bagCols[(i + (side > 0 ? 0 : 3)) % 7]);
    b.position.set(side * (.08 + (i % 3) * .07), -.58 - (i % 2) * .08, -.18 + i * .06); b.rotation.set((i % 3 - 1) * .2, i * .4, side * .15);
    arm.el.add(b); bags.push(b);
  }
  // the egg bag (right arm) falls off at FALL
  const eggBag = bagMesh(0xe8dcb8); for (let i = 0; i < 4; i++) eggBag.add(box(.05, .06, .05, mat(0xf6f0e0), -.08 + i * .055, .17, 0));
  const FALL = 11.9, EGGZ = 6 * SD + .12, EGGY = SH * 7;
  sc.add(eggBag);
  const yolkM = mat(0xf2b21a), whiteM = mat(0xf6f2e2);
  const splat = new THREE.Group(); splat.position.set(.15, EGGY + .005, EGGZ);
  for (let i = 0; i < 6; i++) { splat.add(box(.17 + (i % 2) * .06, .01, .13, whiteM, Math.sin(i * 2.4) * .2, 0, Math.cos(i * 1.7) * .07)); splat.add(box(.08, .02, .08, yolkM, Math.sin(i * 2.4) * .2, .008, Math.cos(i * 1.7) * .07)); }
  splat.add(box(.6, .15, .015, yolkM, 0, -.08, -.13)); // drip down the riser
  sc.add(splat);
  const um = E.makePerson({ shirt: 0x7a3a4a, skirt: 0x3a3a4a, pants: 0x3a3a4a, hairStyle: 'scarf', scarf: 0x2a5a4a, skin: 0xc28b63, scale: .84 });
  sc.add(um.root);
  const cam = E.camera(46);

  const CLIMB0 = 7.8, CLIMB1 = 13.3;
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
    // ---------- abu ----------
    const k = clamp((t - CLIMB0) / (CLIMB1 - CLIMB0));
    const z = t < CLIMB0 ? -.55 : lerp(-.25, TOPZ + .35, Math.pow(k, .9));
    const fy = z <= 0 ? 0 : z >= TOPZ ? TOPY : Math.min(TOPY, (Math.floor(z / SD) + 1) * SH) * .5 + (z / SD) * SH * .5;
    abu.root.position.set(.05, fy, z);
    const climbing = t > CLIMB0 && t < CLIMB1;
    const tired = ss(CLIMB0, CLIMB1, t);
    const p = climbing ? E.walkPose((t - CLIMB0) * PI * 2.2, 1.2) : {};
    if (climbing) { p.llF *= 1.4; p.rlF *= 1.4; p.lk = (p.lk || 0) + .3; p.rk = (p.rk || 0) + .3; }
    Object.assign(p, { laF: .05, raF: .05, laO: .32, raO: .32, leF: .1, reF: .1, tx: .1 + tired * .25, nx: -.1 - tired * .05, mouth: tired * (.3 + Math.sin(t * 9) * .2), brow: .5 });
    if (t < CLIMB0) { p.nx = -.35; p.tx = -.05; if (t > 5.7 && t < 7.7) { p.nx = -.25; p.mouth = E.talkMouth(t); p.brow = .9; } }
    if (t > CLIMB1) { p.tx = .3 * (1 - ss(14.4, 15.2, t)); p.nx = -.1; p.mouth = .25 + Math.sin(t * 7) * .15; p.browUp = .4; }
    if (t > 15.6) { p.ny = ss(15.6, 16.0, t) * .35; p.nx = 0; p.mouth = 0; p.browUp = 1; p.brow = 0; }
    if (t > 17.6) { p.ny = 0; p.mouth = .1; p.browUp = 1; }
    p.blink = (t % 3.4) < .07;
    abu.setPose(p);
    abu.root.rotation.y = t > 15.6 ? ss(15.6, 16.0, t) * -.35 * (1 - ss(17.6, 17.8, t)) : 0;
    // egg bag: on the arm, then falls onto step 7
    if (t < FALL) { abu.R.el.add(eggBag); eggBag.position.set(-.1, -.52, .2); eggBag.rotation.set(0, .3, -.15); }
    else {
      sc.add(eggBag);
      const u = clamp((t - FALL) / .35);
      const fz = 5 * SD - .05, fyy = (Math.floor(fz / SD) + 1) * SH + .6;
      eggBag.position.set(.1, lerp(fyy, EGGY + .1, u * u), lerp(fz, EGGZ, u)); eggBag.rotation.set(u * 1.4, .3, -.15 + u * .5);
    }
    splat.visible = t > FALL + .35;
    // um al-abed + door
    const dOpen = ss(15.4, 15.9, t);
    door.rotation.y = dOpen * 1.5;
    um.root.visible = dOpen > .3;
    um.root.position.set(lerp(.9, .45, dOpen), TOPY, TOPZ + .7); um.root.rotation.y = -PI / 2;
    um.setPose({ tx: .05, laF: .2, raF: t > 15.9 ? .9 + Math.sin(t * 5) * .2 : .1, reF: 1.0, raO: .2, mouth: E.talkMouth(t, t > 15.9 && t < 17.5), nx: .05, brow: t > 16 ? .5 : 0 });

    // ---------- camera ----------
    let fov = 46, fx = {};
    if (t < CLIMB0) {
      const c = key([{ t: 3.0, p: [.4, 1.75, 2.1], l: [0, 1.05, -.55] }, { t: CLIMB0, p: [.35, 1.7, 1.8], l: [0, 1.1, -.55] }], t);
      E.setCam(cam, c.p, c.l); if (t < 3.2) fx.flash = .4 * (1 - ss(3.0, 3.2, t));
    } else if (t < FALL) {
      const hy = fy + 1.4;
      E.setCam(cam, [.35, Math.max(hy + .9, TOPY + .9), Math.min(z + 1.9, TOPZ + 1.4)], [0, hy - .1, z]); fov = 48;
      cam.position.y += Math.sin(t * 3) * .01;
    } else if (t < FALL + 1.2) {
      E.setCam(cam, [-.3, EGGY + 1.15, EGGZ + .75], [.12, EGGY + .1, EGGZ - .05]); fov = 46;
    } else if (t < 15.4) {
      const hy = fy + 1.4;
      E.setCam(cam, [.3, TOPY + 2.0, Math.min(z + 1.6, TOPZ + 1.45)], [0, hy - .05, z]); fov = 48;
    } else if (t < 17.6) {
      E.setCam(cam, [-.55, TOPY + 1.75, TOPZ + 1.5], [.22, TOPY + 1.3, TOPZ + .45]); fov = 62;
    } else if (t < 18.7) {
      E.setCam(cam, [-.3, EGGY + 1.0, EGGZ + .65], [.12, EGGY + .05, EGGZ - .05]); fov = 46;
    } else {
      const c = key([{ t: 18.7, p: [.3, TOPY + 1.6, TOPZ + 1.55], l: [0, TOPY + 1.38, TOPZ + .35] }, { t: 20, p: [.25, TOPY + 1.58, TOPZ + 1.45], l: [0, TOPY + 1.4, TOPZ + .35] }], t);
      E.setCam(cam, c.p, c.l); fov = 52;
    }
    cam.fov = fov; cam.updateProjectionMatrix();
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > 3.3 && t < 5.6) E.hudShow('um1', { o: ss(3.3, 3.45, t) * (1 - ss(5.4, 5.6, t)) });
    if (t > 5.7 && t < 7.8) E.hudShow('abu1', { o: ss(5.7, 5.85, t) * (1 - ss(7.6, 7.8, t)) });
    if (t > 7.9 && t < 10.3) E.hudShow('mission', { o: 1 - ss(10.1, 10.3, t), s: back(ss(7.9, 8.2, t)) * .99 + .01 });
    if (t > 7.9 && t < 15.4) {
      const st = Math.round(lerp(100, 1, ss(CLIMB0, CLIMB1, t)));
      document.querySelector('.bar .fill').style.width = st + '%'; document.querySelector('.bar .v').textContent = st + '%';
      E.hudShow('stam', { o: ss(7.9, 8.1, t) * (1 - ss(15.2, 15.4, t)) * (st < 15 && Math.sin(t * 16) < 0 ? .5 : 1) });
      stairs.querySelector('.n').textContent = Math.min(NS, Math.max(0, Math.round(z / SD))) + '/12';
      E.hudShow('stairs', { o: ss(7.9, 8.1, t) * (1 - ss(15.2, 15.4, t)) });
    }
    if (t > 13.4 && t < 15.5) E.hudShow('win', { o: 1 - ss(15.3, 15.5, t), s: back(ss(13.4, 13.7, t)) * .99 + .01 });
    if (t > 15.6 && t < 17.6) E.hudShow('um2', { o: ss(15.6, 15.75, t) * (1 - ss(17.45, 17.6, t)) });
    if (t > 17.8) E.hudShow('done', { o: 1, s: back(ss(17.8, 18.1, t)) * .99 + .01 });
  }

  ev(0, 'music', { sec: 'boss' }); ev(0, 'achieve'); ev(.4, 'blip');
  ev(3.0, 'music', { sec: 'home' }); ev(3.0, 'whoosh'); ev(3.0, 'bag'); ev(3.3, 'shout');
  ev(5.7, 'mumble', { d: 1.6 });
  ev(7.8, 'music', { sec: 'boss' }); ev(7.9, 'mission');
  for (let s = 8.0; s < CLIMB1; s += .46) { ev(s, 'step'); if ((s * 10 | 0) % 3 === 0) ev(s + .1, 'bag'); }
  ev(FALL, 'bag'); ev(FALL + .35, 'slap'); ev(FALL + .4, 'thud');
  ev(13.3, 'music', { sec: 'stop' }); ev(13.4, 'achieve');
  ev(15.4, 'door'); ev(15.7, 'shout');
  ev(17.6, 'whoosh'); ev(17.8, 'achieve'); ev(17.9, 'music', { sec: 'sad' });
  return { DUR, EV, render };
}
