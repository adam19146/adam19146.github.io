// «الضبع» — أساطير عربية بستايل رعب PS2، الحلقة 5
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 26;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  const hz = 'color:#e9e1d2;text-shadow:0 0 18px #000,3px 3px 0 #000';
  const dark = `background:rgba(8,6,8,.88);border:4px solid #5a0d10;border-radius:10px;${hz}`;
  const darkBox = `left:60px;width:960px;top:1020px;box-sizing:border-box;padding:34px 44px 30px;font-size:70px;${dark}`;
  E.hudAdd('quote', `<div style="font-size:50px;color:#b9a98a">ستّي كانت تقول:</div><div style="font-size:80px;line-height:1.2">«إذا الضبع شمّك...<br>بتلحقه على رجليك»</div>`,
    `top:190px;${hz}`, 'ستي كانت تقول إذا الضبع شمك بتلحقه على رجليك').className = 'big';
  E.hudAdd('title', `<div style="font-size:56px;color:#b9a98a;letter-spacing:4px">الفصل الخامس</div>
    <div style="font-size:190px;line-height:1.1;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">الضبع</div>`,
    'top:620px', 'الفصل الخامس الضبع').className = 'big';
  const sv = E.hudAdd('saving', '<span style="font-size:40px;color:#9a9">جاري الحفظ...</span> <span class="ps2p" style="font-size:30px;color:#9a9">■</span>', 'right:70px;top:140px', 'جاري الحفظ');
  sv.dataset.pass = '1';
  E.hudAdd('obj', '<div class="hd">الهدف</div><div>ارجع عالبيت</div>', '', 'الهدف ارجع عالبيت').className = 'panel goal';
  const aw = E.hudAdd('aware', '<div>الوعي <span class="v" style="color:#ff7b6b">100%</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', '', 'الوعي');
  aw.className = 'panel bar';
  E.hudAdd('lost', `<div style="font-size:84px;line-height:1.15;color:#ff5a4a">فقدت السيطرة</div><div style="font-size:48px;color:#b9a98a">الأزرار ما بتستجيب</div>`,
    `left:70px;width:940px;top:260px;box-sizing:border-box;padding:24px 34px;text-align:center;${dark}`, 'فقدت السيطرة الأزرار ما بتستجيب');
  E.hudAdd('me', '<div class="name">إنت</div>يابا... استنّاني يابا...<div class="tri"></div>', '', 'إنت يابا استناني يابا').className = 'panel dlg';
  E.hudAdd('wake', `<div style="font-size:48px;color:#b9a98a">خبطت راسك بباب المغارة</div><div style="font-size:84px;line-height:1.15;color:#9ae06a">رجعلك وعيك</div>`,
    `left:70px;width:940px;top:260px;box-sizing:border-box;padding:24px 34px;text-align:center;${dark}`, 'خبطت راسك بباب المغارة رجعلك وعيك');
  E.hudAdd('voice', `<div class="name" style="background:#5a0d10;color:#e9e1d2">؟؟؟ (من جوّا)</div>«ليش وقفت... يابا؟»`, darkBox, '؟؟؟ من جوا ليش وقفت يابا؟').className = 'dlg';
  E.hudAdd('end', `<div style="font-size:150px;line-height:1.15;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">إذا صحيت...<br>اركض.</div>`, `top:560px`, 'إذا صحيت اركض.').className = 'big';
  E.hudAdd('tbc', `<div style="font-size:64px;color:#8a8278;letter-spacing:6px">يتبع</div>`, 'top:1300px', 'يتبع').className = 'big';

  // ---------------- the mountain path at night (walks toward -z), the cave at CZ ----------------
  const CZ = -13;
  const sc = E.newScene(0x0c1322, 4, 20);
  sc.add(new THREE.HemisphereLight(0x5a6ea8, 0x1a140e, .75));
  const moonL = new THREE.DirectionalLight(0x9fb4e8, .75); moonL.position.set(-4, 8, 5); sc.add(moonL);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdfe6f2, fog: false }));
  moon.position.set(-7, 17, -42); sc.add(moon);
  const moon2 = moon.clone(); moon2.position.set(5, 17, 40); sc.add(moon2);
  sc.add(plane(50, 60, mat(0, { map: E.noiseTex(0x4a4234, 26, 201, 64, [14, 16]) }), 0, 0, -6, -PI / 2));
  sc.add(plane(1.5, 24, mat(0, { map: E.noiseTex(0x74664e, 24, 202, 64, [1, 10]) }), 0, .006, -2, -PI / 2));
  const rT = E.mulberry(203), rockA = mat(0x5e584c), rockB = mat(0x4a463e);
  const rock = (x, y, z, s, sy = .8, m) => { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), m || (rT() > .5 ? rockA : rockB)); r.position.set(x, y, z); r.scale.y = sy; r.rotation.set(rT() * 3, rT() * 6, rT() * 3); sc.add(r); return r; };
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1; const z = 9 - rT() * 21; rock(side * (1.5 + rT() * 3.2), .1, z, .18 + rT() * .5); }
  for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1; rock(side * (6 + rT() * 3), .5, 9 - i * 2.0, 1.6 + rT() * 1.4, 1.0); }
  // dry thorn bushes
  const thorn = mat(0x3a3426);
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1, x = side * (1.2 + rT() * 1.8), z = 8 - rT() * 19; for (let k = 0; k < 5; k++) { const b = box(.02, .45 + rT() * .2, .02, thorn, x, .2, z); b.rotation.set((rT() - .5) * 1.6, 0, (rT() - .5) * 1.6); sc.add(b); } }
  // the cave: an arch of boulders with black behind
  const caveM = mat(0x56503f), blackM = new THREE.MeshBasicMaterial({ color: 0x020203, fog: false });
  sc.add(plane(2.4, 2.6, blackM, 0, 1.0, CZ - 1.6));
  const tun = (x, y, w, h, d) => sc.add(box(w, h, d, mat(0x2a2620), x, y, CZ - .8));
  tun(-1.0, 1, .5, 2.4, 1.6); tun(1.0, 1, .5, 2.4, 1.6); tun(0, 1.85, 2.2, .5, 1.6);
  for (const [x, y, s] of [[-1.35, .5, .8], [1.4, .5, .85], [-1.5, 1.5, .85], [1.5, 1.55, .8], [-.8, 2.35, .75], [.75, 2.4, .8], [0, 2.75, .8], [-2.6, .8, 1.3], [2.7, .8, 1.35], [-2, 2.6, 1.2], [2.1, 2.7, 1.2], [0, 3.8, 1.3], [-4, 1.4, 1.8], [4.1, 1.4, 1.9], [-1.4, 4.1, 1.4], [1.6, 4.1, 1.3]]) rock(x, y, CZ - .3 - s * .3, s, 1.0, rT() > .4 ? caveM : rockB);
  // the lintel he walks into
  const lint = box(1.7, .3, .35, caveM, 0, 1.69, CZ + .12); lint.rotation.z = .05; sc.add(lint);
  const cl = new THREE.PointLight(0x8aa0e0, 5, 9, 1.0); cl.position.set(.8, 3.2, CZ + 4); sc.add(cl);
  // bones near the mouth
  for (let i = 0; i < 7; i++) { const b = cyl(.015, .02, .25 + rT() * .15, mat(0xb8b0a0), 5, (rT() - .5) * 1.6, .03, CZ + .5 + rT() * .9); b.rotation.set(PI / 2, 0, rT() * 3); sc.add(b); }

  const hero = E.makePerson({ shirt: 0x2d4a3a, pants: 0x2a2a30, hairStyle: 'short', skin: 0xc8946c });
  sc.add(hero.root);
  const blood = box(.02, .07, .008, mat(0x8a0f12), -.02, .21, .133); hero.head.add(blood);
  const torch = box(.05, .05, .2, mat(0x333333), 0, -.36, .08); hero.R.el.add(torch);
  const spot = new THREE.SpotLight(0xffe2b0, 60, 16, .45, .45, 1.0); sc.add(spot); sc.add(spot.target);
  const bounce = new THREE.PointLight(0xffcf96, 2.0, 3, 1.0); sc.add(bounce);

  // the beast: a black slope-backed shape with two eyes, faces +z
  const fur = new THREE.MeshLambertMaterial({ color: 0x070608 }), eyeM = new THREE.MeshBasicMaterial({ color: 0xe6f07a, fog: false });
  const beast = new THREE.Group(); sc.add(beast);
  const body = box(.34, .4, .95, fur, 0, .72, 0); body.rotation.x = -.22; beast.add(body);
  for (let i = 0; i < 7; i++) { const m = box(.05, .2, .1, fur, 0, 1.02 - i * .045, .42 - i * .13); m.rotation.x = -.5; beast.add(m); }
  beast.add(box(.24, .32, .34, fur, 0, .85, .42));
  const bhead = new THREE.Group(); bhead.position.set(0, .88, .58); beast.add(bhead);
  bhead.add(box(.26, .25, .28, fur), box(.15, .13, .2, fur, 0, -.05, .2), box(.08, .17, .04, fur, .1, .18, -.04), box(.08, .17, .04, fur, -.1, .18, -.04));
  const bEyes = [box(.042, .026, .01, eyeM, .065, .04, .146), box(.042, .026, .01, eyeM, -.065, .04, .146)]; bhead.add(...bEyes);
  const legs = [[.13, .36], [-.13, .36], [.12, -.36], [-.12, -.36]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, z > 0 ? .7 : .58, z); g.add(box(.09, z > 0 ? .7 : .58, .1, fur, 0, z > 0 ? -.35 : -.29, 0)); beast.add(g); return g; });
  const tail = box(.07, .4, .07, fur, 0, .5, -.55); tail.rotation.x = -.3; beast.add(tail);
  // more eyes, inside the cave
  const pairs = [[-.55, 1.2, 0], [.5, 1.3, .35], [-.38, 1.42, .7], [.66, 1.12, .95], [.36, 1.5, 1.15], [-.68, 1.46, 1.35]].map(([x, y, d]) => { const g = new THREE.Group(); g.position.set(x, y, CZ - 1.4); g.add(box(.05, .03, .01, eyeM, .05, 0, 0), box(.05, .03, .01, eyeM, -.05, 0, 0)); sc.add(g); return { g, d }; });

  const cam = E.camera(50);
  const TURN = 9.2, LOST = 11.6, BUMP = 18.0, VOICE = 20.0, CUT = 22.2;
  const heroZ = t => t < 3.2 ? 6.6 - t * .75 : t < TURN ? 4.2 - (Math.max(6.8, t) - 6.8) * .8 : t < LOST + .8 ? 2.28 : t < 15.8 ? 2.28 - (t - LOST - .8) * .95 : Math.max(CZ + .42, CZ + 2.3 - (t - 15.8) * .86);

  function render(t) {
    const hz_ = heroZ(t);
    let rotY = PI, walking = t < 3.2 || (t > 6.8 && t < TURN) || (t > LOST + .8 && t < BUMP);
    const trance = t > LOST && t < BUMP;
    const p = walking ? E.walkPose(t * PI * (trance ? 1.15 : 1.6), trance ? .6 : .8) : {};
    p.raF = .9; p.reF = .4; p.tx = .06; p.blink = (t % 3.2) < .07 && !trance && t < 18;
    if (t > TURN && t < LOST) { rotY = lerp(PI, 0, ss(TURN, TURN + .4, t)); p.browUp = 1; p.brow = .6; p.mouth = .25; p.ny = t > TURN + .6 ? Math.sin((t - TURN) * 3) * .3 : 0; }
    if (trance) {
      rotY = t < LOST + .9 ? lerp(0, PI, ss(LOST + .5, LOST + .9, t)) : PI;
      const k = ss(LOST, LOST + .6, t);
      p.raF = lerp(.9, .1, k); p.reF = lerp(.4, .1, k); p.laF = .05; p.leF = .1; p.nz = Math.sin(t * 1.7) * .16 + .12; p.nx = -.05; p.mouth = t > 14.0 && t < 16.2 ? .15 + E.talkMouth(t * .6) * .5 : .2; p.brow = .2; p.browUp = .5;
    }
    if (t > BUMP) { const k = ss(BUMP, BUMP + .15, t); p.tx = -.22 * k * (1 - ss(18.4, 19, t)); p.nx = -.25 * k * (1 - ss(18.4, 19, t)); p.browUp = 1; p.brow = .8; p.mouth = .4; p.laF = lerp(0, 2.5, ss(BUMP + .1, BUMP + .4, t) * (1 - ss(19.4, 19.8, t))); p.leF = lerp(.1, 2.0, ss(BUMP + .1, BUMP + .4, t) * (1 - ss(19.4, 19.8, t))); p.laO = .2;
      rotY = lerp(PI, 0, ss(19.0, 19.5, t)); p.raF = .6; if (t > VOICE) { p.ny = -.55 * ss(VOICE + .5, VOICE + 1.0, t); p.tx = .05; } }
    blood.visible = t > BUMP;
    hero.setPose(p); hero.root.position.set(t > BUMP ? 0 : Math.sin(t * .8) * .06, 0, hz_ + ss(BUMP, BUMP + .2, t) * .3); hero.root.rotation.y = rotY;

    // torch
    const tp = new THREE.Vector3(0, -.45, .1); hero.R.el.localToWorld(tp); spot.position.copy(tp);
    const fwd = new THREE.Vector3(0, -.9, 1.2); hero.R.el.localToWorld(fwd); spot.target.position.copy(fwd);
    let flick = 1;
    if (t > 10.0 && t < LOST) { const ft = t - 10.0; flick = (ft % .41 < .12) ? .05 : 1; }
    if (trance) flick = lerp(1, .35, ss(LOST, LOST + .5, t));
    if (t > 21.2) flick = ((t - 21.2) % .23 < .1) ? .05 : 1;
    spot.intensity = (t > BUMP && t < 19 ? 6 : 55) * flick;
    const fp = new THREE.Vector3(0, 1.45, .5); hero.root.localToWorld(fp); bounce.position.copy(fp); bounce.intensity = trance ? 1.7 : 2.0 * Math.max(.25, flick);

    // beast
    beast.visible = false; let bw = 0;
    beast.scale.setScalar(1.15); bEyes.forEach(e => { e.visible = ((t + 1.2) % 2.7) > .1; });
    if (t > 3.4 && t < 6.8) { beast.visible = t > 4.2; beast.position.set(1.7, .15, -1.5); beast.rotation.y = -.25; }
    if (t > 7.5 && t < TURN) { beast.visible = true; beast.position.set(-.85, 0, hz_ + 2.6); beast.rotation.y = PI - .1; bw = t; }      // stalking right behind him
    if (t > 10.0 && t < LOST) { beast.visible = t > 10.4; beast.position.set(.35, 0, 5.6 - ss(10.4, LOST, t) * 1.3); beast.rotation.y = PI + .1; bw = t; }
    if (t > LOST + .4 && t < BUMP - .4) { beast.visible = true; beast.position.set(Math.sin(t * .6) * .25, 0, Math.max(hz_ - 2.7, CZ - 1.0)); beast.rotation.y = t > 13.2 && t < 14.0 ? lerp(PI, PI + .0, 1) : PI; bw = t; if (beast.position.z < CZ - .6) beast.visible = false; }
    legs.forEach((g, i) => { g.rotation.x = bw ? Math.sin(bw * 6 + (i === 0 || i === 3 ? 0 : PI)) * .4 : 0; });
    bhead.rotation.set(.1, t > LOST && t < BUMP ? Math.max(0, Math.sin((t - LOST) * 1.5)) * 2.2 : 0, 0);   // looks back to check he is following
    for (const { g, d } of pairs) g.visible = t > VOICE + .2 + d && ((t + d) % 1.9) > .08;

    // ---------- cameras ----------
    let c, fov = 50, fx = {};
    if (t < 3.2) { c = key([{ t: 0, p: [.35, 1.45, 3.9], l: [0, 1.15, 6.6] }, { t: 3.2, p: [.3, 1.4, 1.7], l: [0, 1.15, 4.2] }], t); }
    else if (t < 6.8) { c = key([{ t: 3.2, p: [.3, 1.5, 7.4], l: [.35, 1.35, 0] }, { t: 6.8, p: [.35, 1.45, 6.4], l: [.4, 1.35, 0] }], t); fx.tint = [.85, .9, 1.05]; }
    else if (t < TURN) { c = { p: [.55, 1.4, hz_ - 2.1], l: [-.15, 1.15, hz_ + .4] }; }
    else if (t < 10.0) { c = { p: [.35, 1.5, hz_ + 1.5], l: [0, 1.4, hz_] }; fov = 46; }
    else if (t < LOST) { c = { p: [-.42, 1.68, hz_ - .95], l: [.15, 1.0, hz_ + 2.6] }; }
    else if (t < 13.6) { c = t < LOST + .9 ? { p: [.15, 1.5, hz_ + 1.4 - (t - LOST) * .15], l: [0, 1.52, hz_] } : { p: [.75, 1.75, hz_ + 2.0], l: [0, .95, hz_ - 1.6] }; if (t < LOST + .9) fov = 46; }
    else if (t < 16.2) { c = key([{ t: 13.6, p: [.25, 1.4, -1.45], l: [0, 1.36, 0] }, { t: 16.2, p: [.2, 1.4, -1.3], l: [0, 1.36, 0] }], t); c = { p: [c.p[0], c.p[1], c.p[2] + hz_], l: [0, 1.36, hz_] }; fov = 46; }
    else if (t < BUMP) { c = key([{ t: 16.2, p: [.6, 1.6, CZ + 4.6], l: [0, 1.35, CZ] }, { t: BUMP, p: [.5, 1.55, CZ + 3.3], l: [0, 1.4, CZ] }], t); }
    else if (t < 19.0) { c = { p: [.12, 1.0, CZ - .85], l: [0, 1.5, CZ + .7] }; fov = 48; }
    else { c = key([{ t: 19.0, p: [.2, 1.45, CZ + 2.5], l: [0, 1.28, CZ] }, { t: CUT, p: [.12, 1.42, CZ + 2.05], l: [0, 1.28, CZ] }], t); fov = 50; }
    E.setCam(cam, c.p, c.l, fov);
    cam.position.y += Math.sin(t * 7.3) * .008;
    if (trance) { const k = ss(LOST, LOST + .8, t); cam.rotation.z += Math.sin(t * 1.3) * .07 * k; fx.desat = .45 * k; fx.tint = [1 - .12 * k, 1 + .04 * k, 1 - .18 * k]; cam.fov = fov + Math.sin(t * 2.1) * 2.5 * k; cam.updateProjectionMatrix(); }
    if (t > LOST && t < LOST + .12) fx.flash = .4;
    if (t > BUMP && t < BUMP + .5) { fx.red = .9 * (1 - ss(BUMP + .1, BUMP + .5, t)); fx.flash = t < BUMP + .1 ? .6 : 0; cam.position.x += Math.sin(t * 90) * .03 * (1 - ss(BUMP, BUMP + .5, t)); }
    if (t < .2) fx.fade = .5 * (1 - t / .2);
    if (t > 3.2 && t < 3.5) fx.fade = 1 - ss(3.2, 3.5, t);
    if (t > 6.5 && t < 6.8) fx.fade = ss(6.5, 6.8, t);
    if (t > 6.8 && t < 7.1) fx.fade = 1 - ss(6.8, 7.1, t);
    if (t > CUT) fx.fade = 1;
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .1 && t < 3.2) E.hudShow('quote', { o: ss(.1, .4, t) * (1 - ss(2.95, 3.2, t)) });
    if (t > 3.5 && t < 6.7) { E.hudShow('title', { o: ss(3.5, 4.0, t) * (1 - ss(6.3, 6.7, t)) }); E.hudShow('saving', { o: (t * 2 % 1) < .6 ? 1 : .3 }); }
    if (t > 7.1 && t < LOST) E.hudShow('obj', { o: ss(7.1, 7.3, t) * (1 - ss(LOST - .1, LOST, t)), tx: (1 - ss(7.1, 7.3, t)) * 60 });
    if (t > LOST && t < 19.8) {
      const v = t < BUMP ? lerp(100, 3, ss(LOST + .2, 13.8, t)) : lerp(3, 100, ss(BUMP + .2, BUMP + .9, t));
      aw.querySelector('.fill').style.width = v + '%'; aw.querySelector('.v').textContent = Math.round(v) + '%';
      E.hudShow('aware', { o: ss(LOST, LOST + .2, t) * (1 - ss(19.6, 19.8, t)) * (v < 15 && Math.sin(t * 16) < 0 ? .5 : 1) });
    }
    if (t > LOST + .1 && t < 13.9) E.hudShow('lost', { o: 1 - ss(13.7, 13.9, t), s: back(ss(LOST + .1, LOST + .4, t)) * .99 + .01, tx: t < LOST + .6 ? Math.sin(t * 80) * 8 : 0 });
    if (t > 14.0 && t < 16.2) E.hudShow('me', { o: ss(14.0, 14.2, t) * (1 - ss(16.0, 16.2, t)) });
    if (t > BUMP + .3 && t < VOICE) E.hudShow('wake', { o: ss(BUMP + .3, BUMP + .45, t) * (1 - ss(VOICE - .15, VOICE, t)) });
    if (t > VOICE && t < CUT) E.hudShow('voice', { o: ss(VOICE, VOICE + .3, t) });
    if (t > CUT + .3) E.hudShow('end', { o: ss(CUT + .3, CUT + .6, t) });
    if (t > CUT + 1.8) E.hudShow('tbc', { o: ss(CUT + 1.8, CUT + 2.2, t) });
  }

  ev(0, 'music', { sec: 'horror' }); ev(0, 'wind', { d: 22 });
  for (let s = .2; s < 3.0; s += .62) ev(s, 'step');
  ev(3.5, 'sting'); ev(3.6, 'click'); ev(4.3, 'whisper', { d: 1.2 });
  for (let s = 7.0; s < TURN; s += .62) ev(s, 'step');
  ev(7.1, 'blip'); for (let s = 7.8; s < TURN + .3; s += .31) ev(s, 'cloth');
  ev(TURN, 'whoosh'); for (let s = TURN + .3; s < LOST; s += .6) ev(s, 'heart');
  for (const s of [10.0, 10.41, 10.82, 11.23]) ev(s, 'click');
  ev(10.45, 'sting');
  ev(LOST, 'powerdown'); ev(LOST + .1, 'alert'); ev(LOST + .2, 'whisper', { d: 1.8 });
  for (let s = LOST + 1; s < BUMP; s += .87) ev(s, 'step');
  ev(14.0, 'mumble', { d: 1.8 }); ev(16.3, 'whisper', { d: 1.5 });
  ev(BUMP, 'music', { sec: 'stop' }); ev(BUMP, 'thud'); ev(BUMP + .02, 'slap'); ev(BUMP + .3, 'blip');
  for (let s = 18.6; s < CUT; s += .5) ev(s, 'heart');
  ev(19.8, 'music', { sec: 'horror' }); ev(VOICE, 'whisper', { d: 1.9 });
  for (const { d } of pairs) ev(VOICE + .2 + d, 'tick');
  ev(21.2, 'sting'); ev(CUT, 'thud'); ev(CUT, 'music', { sec: 'stop' }); ev(CUT + .3, 'click');
  return { DUR, EV, render };
}
