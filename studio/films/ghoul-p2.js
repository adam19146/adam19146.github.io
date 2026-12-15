// «أبو رجل مسلوخة» — أساطير عربية بستايل رعب PS2، الحلقة 2
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back, easeOut } = E;
  const PI = Math.PI;
  const DUR = 25;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  const hz = 'color:#e9e1d2;text-shadow:0 0 18px #000,3px 3px 0 #000';
  const darkBox = `left:60px;width:960px;top:1020px;box-sizing:border-box;padding:34px 44px 30px;font-size:70px;background:rgba(8,6,8,.88);border:4px solid #5a0d10;border-radius:10px;${hz}`;
  E.hudAdd('quote', `<div style="font-size:50px;color:#b9a98a">ستي كانت تحكيلنا:</div><div style="font-size:80px;line-height:1.2">«إذا سمعت جرّ رجل وراك…<br>لا تلتفت»</div>`,
    `top:280px;${hz}`, 'ستي كانت تحكيلنا إذا سمعت جر رجل وراك لا تلتفت').className = 'big';
  E.hudAdd('title', `<div style="font-size:56px;color:#b9a98a;letter-spacing:4px">الفصل التاني</div>
    <div style="font-size:150px;line-height:1.1;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">أبو رجل<br>مسلوخة</div>`,
    'top:640px', 'الفصل التاني أبو رجل مسلوخة').className = 'big';
  const sv = E.hudAdd('saving', '<span style="font-size:40px;color:#9a9">جاري الحفظ…</span> <span class="ps2p" style="font-size:30px;color:#9a9">■</span>', 'right:70px;top:140px', 'جاري الحفظ');
  sv.dataset.pass = '1';
  E.hudAdd('drag', `<div class="name" style="background:#5a0d10;color:#e9e1d2">؟؟؟</div>[ شَحْط… شَحْط… ]<br><span style="font-size:50px;color:#b9a98a">صوت جرّ رجل وراك</span>`, darkBox, '؟؟؟ شحط شحط صوت جر رجل وراك').className = 'dlg';
  E.hudAdd('breath', '<div>النَّفَس</div><div class="track"><div class="fill" style="width:80%"></div></div>', '', 'النفس').className = 'panel bar';
  E.hudAdd('me', '<div class="name">إنت</div>يمّا! افتحي البااب!<div class="tri"></div>', '', 'إنت يمّا! افتحي الباب!').className = 'panel dlg';
  E.hudAdd('inside', `<div class="name" style="background:#5a0d10;color:#e9e1d2">من جوّا</div>[ شَحْط… شَحْط… ]<br><span style="font-size:50px;color:#b9a98a">الصوت جاي من جوّا الدار</span>`, darkBox, 'من جوا شحط شحط الصوت جاي من جوا الدار').className = 'dlg';
  E.hudAdd('end', `<div style="font-size:150px;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">لا تفتح.</div>`, `top:660px`, 'لا تفتح.').className = 'big';
  E.hudAdd('tbc', `<div style="font-size:64px;color:#8a8278;letter-spacing:6px">يتبع</div>`, 'top:1300px', 'يتبع').className = 'big';

  // ---------------- night alley ----------------
  const sc = E.newScene(0x0d1424, 5, 24);
  const hemi = new THREE.HemisphereLight(0x5a6ea8, 0x1a140e, .75); sc.add(hemi);
  const moonL = new THREE.DirectionalLight(0x9fb4e8, .8); moonL.position.set(-3, 8, -6); sc.add(moonL);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdfe6f2, fog: false }));
  moon.position.set(6, 15, 40); sc.add(moon);
  sc.add(plane(10, 40, mat(0, { map: E.noiseTex(0x5a5044, 26, 31, 64, [5, 20]) }), 0, 0, -8, -PI / 2));
  const stoneM = mat(0, { map: E.tileTex('#9a8c74', '#8a7c66', 3, 33, [10, 2]) });
  sc.add(box(.6, 3.2, 30, stoneM, -2.2, 1.6, -6), box(.6, 3.0, 30, stoneM, 2.2, 1.5, -6));
  for (let i = 0; i < 5; i++) {
    sc.add(box(.05, 1.9, .9, mat(0x2a1c12), -1.89, .95, 4 - i * 5));
    sc.add(box(.05, .5, .5, mat(0x0c0c10), 1.89, 2.1, 1.5 - i * 5.5));
  }
  sc.add(cyl(.05, .07, 3.4, mat(0x222222), 6, 1.7, 1.7, -1.5), box(.5, .06, .06, mat(0x222222), 1.5, 3.4, -1.5));
  // the house at the end of the alley
  const HZ = -9.5;
  sc.add(box(4.4, 3.6, .6, mat(0, { map: E.tileTex('#a89a80', '#988a70', 3, 37, [4, 3]) }), 0, 1.8, HZ - .3));
  sc.add(box(1.3, .12, .3, mat(0x6d6150), 0, 2.32, HZ + .1));
  sc.add(box(1.04, 2.1, .02, glow(0x020203), 0, 1.05, HZ + .005));
  const door = new THREE.Group(); door.position.set(-.5, 0, HZ + .03); sc.add(door);
  door.add(box(1.0, 2.1, .06, mat(0x3a5a6a), .5, 1.05, 0));
  for (const y of [.5, 1.05, 1.6]) door.add(box(.9, .04, .02, mat(0x2a4050), .5, y, .04));
  const inEyes = new THREE.Group(); inEyes.add(box(.045, .025, .01, glow(0xf0f4f6), .06, 0, 0), box(.045, .025, .01, glow(0xf0f4f6), -.06, 0, 0));
  inEyes.position.set(.43, 1.7, HZ - .15); sc.add(inEyes);

  const hero = E.makePerson({ shirt: 0x2d4a3a, pants: 0x2a2a30, hairStyle: 'short', skin: 0xc8946c });
  sc.add(hero.root);
  const torch = box(.05, .05, .2, mat(0x333333), 0, -.36, .08); hero.R.el.add(torch);
  const spot = new THREE.SpotLight(0xffe2b0, 60, 16, .45, .45, 1.0); sc.add(spot); sc.add(spot.target);
  const bounce = new THREE.PointLight(0xffcf96, 3, 3, 1.0); sc.add(bounce);
  // the thing: tall, dark, one leg dragging. Only ever glimpsed.
  const blackM = mat(0x050506);
  const gh = E.makePerson({ shirtMat: blackM, pants: 0x050506, shoe: 0x050506, skin: 0x2a2a2e, hair: 0x050506, hairStyle: 'bald', scale: 1.1 });
  gh.head.add(box(.3, .55, .1, blackM, 0, .02, .14), box(.3, .6, .3, blackM, 0, .05, -.05));
  const eyes = [box(.03, .018, .01, glow(0xd8dde0), .05, .17, .195), box(.03, .018, .01, glow(0xd8dde0), -.05, .17, .195)];
  gh.head.add(...eyes);
  gh.root.scale.set(1.0, 1.22, 1.0); sc.add(gh.root);
  const cam = E.camera(50);

  function render(t) {
    // ---------- hero ----------
    const walk = (a, b, z0, z1) => lerp(z0, z1, clamp((t - a) / (b - a)));
    let hzPos;
    if (t < 3.2) hzPos = walk(0, 3.2, 3.5, .5);
    else if (t < 6.8) hzPos = .5;
    else if (t < 12.6) hzPos = walk(6.8, 9.4, -3.0, -5.5);
    else hzPos = walk(12.6, 16.2, -5.5, -8.75);
    const walking = t < 3.2 || (t > 6.8 && t < 9.4);
    const running = t > 12.6 && t < 16.2;
    const hp = running ? E.walkPose(t * PI * 3.2, 1.5) : walking ? E.walkPose(t * PI * 1.6, .8) : {};
    hp.raF = .9 + (walking ? Math.sin(t * 5) * .05 : 0); hp.reF = .4; hp.tx = .08 + (running ? .2 : 0);
    // freezes at the sound, then turns back
    const back_ = t > 10.4 && t < 12.6;
    hp.browUp = ss(8.0, 8.4, t) * .9; hp.mouth = ss(8.0, 8.4, t) * .25;
    if (t > 9.4 && t < 10.4) { hp.ny = ss(9.6, 10.3, t) * .9; hp.ty = ss(9.6, 10.3, t) * .3; }
    // knocking
    if (t > 16.2 && t < 19.8) { const k = Math.max(0, Math.sin((t - 16.4) * 9)); hp.laF = 1.3 + k * .25; hp.leF = 1.2; hp.raF = .5; hp.mouth = E.talkMouth(t, t > 16.9 && t < 19.5); hp.browUp = 1; hp.tx = .05; }
    if (t > 19.8) { hp.laF = .2; hp.raF = .9; hp.tx = -.05 - ss(20.6, 21.2, t) * .1; hp.browUp = 1; hp.mouth = .3; hp.nx = -.05; hp.ny = -ss(20.5, 21.0, t) * .6; }
    hero.setPose(hp);
    hero.root.position.set(-.1, 0, hzPos + (t > 20.6 ? ss(20.6, 21.4, t) * .3 : 0));
    hero.root.rotation.y = back_ ? 0 : PI;
    // flashlight
    const tp = new THREE.Vector3(0, -.45, .1); hero.R.el.localToWorld(tp);
    spot.position.copy(tp);
    const fwd = new THREE.Vector3(0, -.9, 1.2); hero.R.el.localToWorld(fwd);
    spot.target.position.copy(fwd);
    let flick = 1;
    if (t > 10.6 && t < 12.6) { const ft = t - 10.6; flick = (ft % .27 < .11) || (ft > 1.0 && ft < 1.35) ? .04 : 1; }
    if (t > 21.6) flick = 0;
    spot.intensity = (t > 19.8 ? 22 : 60) * flick;
    const fp = new THREE.Vector3(0, 1.45, 0); hero.root.localToWorld(fp); fp.z += back_ ? .45 : -.45; bounce.position.copy(fp);
    bounce.intensity = (t > 21.6 ? 0 : t > 19.8 ? .35 : 2.2) * flick;
    // the thing: glimpsed down the alley while the torch flickers, then far behind during the run
    gh.root.visible = false;
    const limp = (tt) => ({ tx: .25, nx: .3, laF: .2, raF: .4, rlF: -.25, rk: .1, llF: Math.max(0, Math.sin(tt * 3)) * .5, lk: Math.max(0, Math.sin(tt * 3)) * .6, hry: Math.sin(tt * 3) * .1 });
    if (t > 10.6 && t < 12.6) {
      gh.root.visible = flick < .5;
      gh.root.position.set(.3, 0, 4.5 - (t - 10.6) * .4); gh.root.rotation.y = PI;
      gh.setPose(limp(t));
    }
    if (running) {
      gh.root.visible = true; gh.root.position.set(.4, 0, 2.0 - (t - 12.6) * .5); gh.root.rotation.y = PI;
      gh.setPose(limp(t));
    }
    // door: opens a crack, eyes in the dark
    door.rotation.y = -ss(20.4, 21.0, t) * .6;
    inEyes.visible = false;

    // ---------- cameras ----------
    let fx = {};
    if (t < 3.2) {
      const c = key([{ t: 0, p: [.35, 1.65, 5.0], l: [-.1, 1.0, -1.0] }, { t: 3.2, p: [.3, 1.6, 2.0], l: [-.1, 1.0, -4.0] }], t);
      E.setCam(cam, c.p, c.l, 52);
      cam.position.y += Math.sin(t * 7.3) * .02; cam.position.x += Math.sin(t * 3.1) * .02;
    } else if (t < 6.8) {
      const c = key([{ t: 3.2, p: [0, 2.6, 1.0], l: [0, 1.2, -9.0] }, { t: 6.8, p: [0, 2.3, -.6], l: [0, 1.0, -9.0] }], t);
      E.setCam(cam, c.p, c.l, 46); fx.tint = [.8, .85, 1.0];
    } else if (t < 9.6) {
      const c = key([{ t: 6.8, p: [1.6, 1.4, -1.6], l: [-.1, 1.2, -3.8] }, { t: 9.6, p: [1.5, 1.4, -4.0], l: [-.1, 1.3, -5.6] }], t);
      E.setCam(cam, c.p, c.l, 44);
    } else if (t < 10.6) {
      const c = key([{ t: 9.6, p: [.15, 1.55, -7.2], l: [-.1, 1.42, -5.5] }, { t: 10.6, p: [.12, 1.52, -6.8], l: [-.1, 1.42, -5.5] }], t);
      E.setCam(cam, c.p, c.l, 42);
    } else if (t < 12.6) {
      E.setCam(cam, [-.55, 1.62, -6.4], [.1, 1.25, 1.5], 40);
      cam.position.x += Math.sin(t * 2) * .01;
    } else if (t < 16.4) {
      const c = key([{ t: 12.6, p: [.55, 1.5, -9.0], l: [-.1, 1.3, -4.5] }, { t: 16.4, p: [.6, 1.55, -9.05], l: [-.1, 1.4, -7.0] }], t);
      E.setCam(cam, c.p, c.l, 50);
      cam.position.y += Math.sin(t * 9) * .015;
    } else if (t < 19.8) {
      const c = key([{ t: 16.4, p: [1.35, 1.5, -9.05], l: [-.15, 1.45, -8.6] }, { t: 19.8, p: [1.15, 1.5, -9.05], l: [-.15, 1.45, -8.65] }], t);
      E.setCam(cam, c.p, c.l, 44);
    } else {
      const c = key([{ t: 19.8, p: [1.15, 1.5, -9.05], l: [-.15, 1.45, -8.65] }, { t: 21.6, p: [1.0, 1.5, -9.1], l: [-.15, 1.45, -8.45] }], t);
      E.setCam(cam, c.p, c.l, 44);
    }
    if (t > 21.6) fx.fade = 1;
    if (t > 3.2 && t < 3.5) fx.fade = 1 - ss(3.2, 3.5, t);
    if (t > 6.5 && t < 6.8) fx.fade = ss(6.5, 6.8, t);
    if (t > 12.6 && t < 16.4) fx.red = .15;
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .3 && t < 3.2) E.hudShow('quote', { o: ss(.3, .7, t) * (1 - ss(2.9, 3.2, t)) });
    if (t > 3.5 && t < 6.7) { E.hudShow('title', { o: ss(3.5, 4.0, t) * (1 - ss(6.3, 6.7, t)) }); E.hudShow('saving', { o: (t * 2 % 1) < .6 ? 1 : .3 }); }
    if (t > 8.0 && t < 10.5) E.hudShow('drag', { o: ss(8.0, 8.3, t) * (1 - ss(10.2, 10.5, t)) });
    if (t > 12.8 && t < 16.4) {
      const w = lerp(80, 6, clamp((t - 12.8) / 3.4));
      document.querySelector('.bar .fill').style.width = w + '%';
      E.hudShow('breath', { o: ss(12.8, 13.0, t) * (1 - ss(16.2, 16.4, t)) * (w < 30 && Math.sin(t * 14) < 0 ? .6 : 1) });
    }
    if (t > 16.8 && t < 19.8) E.hudShow('me', { o: ss(16.8, 16.95, t) * (1 - ss(19.6, 19.8, t)), tx: t < 17.1 ? Math.sin(t * 90) * 5 : 0 });
    if (t > 19.9 && t < 21.9) E.hudShow('inside', { o: ss(19.9, 20.1, t) * (1 - ss(21.7, 21.9, t)) });
    if (t > 22.1) E.hudShow('end', { o: ss(22.1, 22.4, t) });
    if (t > 23.3) E.hudShow('tbc', { o: ss(23.3, 23.7, t) });
  }

  const drag = s => { ev(s, 'cloth'); ev(s + .32, 'thud'); };
  ev(0, 'music', { sec: 'horror' }); ev(0, 'wind', { d: 25 });
  for (let s = .2; s < 3.2; s += .62) ev(s, 'step');
  ev(3.5, 'sting'); ev(3.6, 'click');
  for (let s = 6.9; s < 8.0; s += .62) ev(s, 'step');
  for (const s of [8.0, 8.9, 9.8]) drag(s);
  ev(10.6, 'whoosh');
  for (const s of [10.6, 10.87, 11.14, 11.6, 11.95, 12.22]) ev(s, 'click');
  ev(12.6, 'music', { sec: 'stop' }); ev(12.6, 'sting');
  for (let s = 12.7; s < 16.2; s += .3) ev(s, 'step');
  for (const s of [13.2, 14.0, 14.8, 15.6]) drag(s);
  for (let s = 12.8; s < 16.4; s += .5) ev(s, 'heart');
  for (const s of [16.45, 16.8, 17.15, 18.2, 18.55, 18.9]) ev(s, 'thud');
  ev(16.8, 'shout');
  ev(19.9, 'heart'); ev(20.4, 'creak'); ev(20.2, 'cloth'); ev(20.52, 'thud'); ev(20.9, 'cloth'); ev(21.22, 'thud');
  ev(21.6, 'sting'); ev(22.1, 'click');
  return { DUR, EV, render };
}
