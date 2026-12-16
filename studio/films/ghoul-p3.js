// «النداهة» — أساطير عربية بستايل رعب PS2، الحلقة 3
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back, easeOut } = E;
  const PI = Math.PI;
  const DUR = 24;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  const hz = 'color:#e9e1d2;text-shadow:0 0 18px #000,3px 3px 0 #000';
  const darkBox = `left:60px;width:960px;top:1020px;box-sizing:border-box;padding:34px 44px 30px;font-size:70px;background:rgba(8,6,8,.88);border:4px solid #5a0d10;border-radius:10px;${hz}`;
  E.hudAdd('quote', `<div style="font-size:50px;color:#b9a98a">ستي كانت تحكيلنا:</div><div style="font-size:80px;line-height:1.2">«إذا حدا نادى عليك<br>بالليل… لا تردّ»</div>`,
    `top:280px;${hz}`, 'ستي كانت تحكيلنا إذا حدا نادى عليك بالليل لا ترد').className = 'big';
  E.hudAdd('title', `<div style="font-size:56px;color:#b9a98a;letter-spacing:4px">الفصل التالت</div>
    <div style="font-size:170px;line-height:1.1;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">النداهة</div>`,
    'top:700px', 'الفصل التالت النداهة').className = 'big';
  const sv = E.hudAdd('saving', '<span style="font-size:40px;color:#9a9">جاري الحفظ…</span> <span class="ps2p" style="font-size:30px;color:#9a9">■</span>', 'right:70px;top:140px', 'جاري الحفظ');
  sv.dataset.pass = '1';
  E.hudAdd('call', `<div class="name" style="background:#5a0d10;color:#e9e1d2">؟؟؟</div>«تعال يا حبيبي… تعال»<br><span style="font-size:50px;color:#b9a98a">صوت ستّك من بين الزيتون</span>`, darkBox, '؟؟؟ تعال يا حبيبي تعال صوت ستك من بين الزيتون').className = 'dlg';
  E.hudAdd('obj', '<div class="hd">الهدف</div><div>لاقي ستّك</div>', '', 'الهدف لاقي ستك').className = 'panel goal';
  E.hudAdd('phone', '<div class="name">الإم (عالتلفون)</div>وينك؟! ستّك نايمة من ساعتين<div class="tri"></div>', '', 'الإم عالتلفون وينك؟! ستك نايمة من ساعتين').className = 'panel dlg';
  E.hudAdd('behind', `<div class="name" style="background:#5a0d10;color:#e9e1d2">؟؟؟ (وراك)</div>«ليش ما ردّيت عليّ؟»`, darkBox, '؟؟؟ وراك ليش ما رديت علي؟').className = 'dlg';
  E.hudAdd('end', `<div style="font-size:150px;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">لا تردّ.</div>`, `top:660px`, 'لا ترد.').className = 'big';
  E.hudAdd('tbc', `<div style="font-size:64px;color:#8a8278;letter-spacing:6px">يتبع</div>`, 'top:1300px', 'يتبع').className = 'big';

  // ---------------- olive grove at night ----------------
  const sc = E.newScene(0x0c1322, 4, 20);
  const hemi = new THREE.HemisphereLight(0x5a6ea8, 0x1a140e, .7); sc.add(hemi);
  const moonL = new THREE.DirectionalLight(0x9fb4e8, .7); moonL.position.set(-4, 8, -6); sc.add(moonL);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdfe6f2, fog: false }));
  moon.position.set(-8, 14, -40); sc.add(moon);
  sc.add(plane(40, 40, mat(0, { map: E.noiseTex(0x4a3e30, 26, 121, 64, [12, 12]) }), 0, 0, -6, -PI / 2));
  sc.add(plane(1.2, 30, mat(0, { map: E.noiseTex(0x6a5a46, 22, 122, 64, [1, 10]) }), 0, .005, -4, -PI / 2)); // the path
  const stoneM = mat(0, { map: E.tileTex('#8a7e6a', '#7a6e5a', 3, 123, [8, 1]) });
  for (const z of [-1, -8]) { sc.add(box(7, .5, .4, stoneM, -4.3, .25, z), box(7, .5, .4, stoneM, 4.3, .25, z)); }
  const rT = E.mulberry(124);
  const barkM = mat(0x3a3026), leafA = mat(0x3e4a34), leafB = mat(0x4a5640);
  function olive(x, z, s = 1) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rT() * 6; g.scale.setScalar(s);
    const t1 = cyl(.1, .16, 1.0, barkM, 6, .05, .5, 0); t1.rotation.z = .25; g.add(t1);
    const t2 = cyl(.08, .12, .9, barkM, 6, -.1, .6, .05); t2.rotation.z = -.35; g.add(t2);
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.45 + rT() * .25, 0), i % 2 ? leafA : leafB);
      c.position.set((rT() - .5) * 1.3, 1.35 + rT() * .5, (rT() - .5) * 1.1); c.scale.y = .7; g.add(c);
    }
    sc.add(g); return g;
  }
  for (let row = 0; row < 7; row++) for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
    const x = side * (1.7 + k * 2.4 + (rT() - .5) * .6), z = 5 - row * 2.6 + (rT() - .5) * .8;
    olive(x, z, .9 + rT() * .3);
  }
  // far village lights
  for (let i = 0; i < 14; i++) sc.add(box(.12, .08, .05, new THREE.MeshBasicMaterial({ color: 0xffd08a, fog: false }), -12 + i * 1.9 + rT(), 1.5 + rT() * 1.2, -38));

  const hero = E.makePerson({ shirt: 0x2d4a3a, pants: 0x2a2a30, hairStyle: 'short', skin: 0xc8946c });
  sc.add(hero.root);
  const torch = box(.05, .05, .2, mat(0x333333), 0, -.36, .08); hero.R.el.add(torch);
  const phone = box(.035, .12, .015, glow(0x9ad0ff), 0, -.36, .06); hero.L.el.add(phone);
  const phoneL = new THREE.PointLight(0x9ad0ff, 0, 1.4, 1.2); sc.add(phoneL);
  const spot = new THREE.SpotLight(0xffe2b0, 60, 16, .45, .45, 1.0); sc.add(spot); sc.add(spot.target);
  const bounce = new THREE.PointLight(0xffcf96, 2.2, 3, 1.0); sc.add(bounce);
  // the caller: tall, white dress, hair over the face. Only ever glimpsed.
  const whiteM = mat(0xd8d8d0, { emissive: 0x4a4a46 }), hairM = mat(0x050506);
  const nd = E.makePerson({ shirtMat: whiteM, pants: 0xd8d8d0, shoe: 0xd8d8d0, skin: 0x9a9a98, hair: 0x050506, hairStyle: 'bald', scale: 1.1 });
  nd.head.add(box(.3, .62, .1, hairM, 0, -.02, .14), box(.3, .7, .3, hairM, 0, .02, -.05));
  nd.head.add(box(.03, .018, .01, glow(0xf0f4f6), .05, .17, .195), box(.03, .018, .01, glow(0xf0f4f6), -.05, .17, .195));
  nd.hips.add(cyl(.2, .34, .9, whiteM, 8, 0, -.5, 0));
  nd.root.scale.set(1.1, 1.3, 1.1); sc.add(nd.root);
  const cam = E.camera(50);

  function render(t) {
    // ---------- hero ----------
    const walk = (a, b, z0, z1) => lerp(z0, z1, clamp((t - a) / (b - a)));
    let hz_;
    if (t < 3.2) hz_ = walk(0, 3.2, 5.0, 2.6);
    else if (t < 6.8) hz_ = 2.6;
    else hz_ = walk(6.8, 9.8, 1.0, -1.6);
    const walking = t < 3.2 || (t > 6.8 && t < 9.8);
    const hp = walking ? E.walkPose(t * PI * 1.6, .8) : {};
    hp.raF = .9 + (walking ? Math.sin(t * 5) * .05 : 0); hp.reF = .4; hp.tx = .08;
    let rotY = PI;                                     // walking down the path (-z)
    const turnL = ss(10.0, 10.6, t) * (1 - ss(15.0, 15.4, t));   // toward the voice (-x)
    rotY = lerp(PI, PI + PI / 2 - .3, turnL);
    if (t > 8.0 && t < 10.0) { hp.ny = ss(8.2, 9.0, t) * .8; hp.browUp = ss(8.0, 8.4, t); }
    if (t > 10.0 && t < 12.8) { hp.browUp = 1; hp.mouth = .2; }
    if (t > 12.8 && t < 15.3) { hp.laF = 2.2; hp.leF = 2.3; hp.laO = .25; hp.mouth = E.talkMouth(t, t > 14.6) * .5; hp.browUp = 1; hp.nx = -.05; }
    if (t > 15.3 && t < 17.9) { hp.browUp = 1; hp.mouth = .3; hp.nx = -.05; hp.ny = ss(16.4, 17.4, t) * .5; hp.tx = .02; }
    const turnB = ss(17.9, 18.4, t);                  // turns around to face what is behind
    if (t > 15.4) rotY = lerp(PI, 0, turnB);
    if (t > 17.9) { hp.browUp = 1; hp.mouth = .5; hp.raF = 1.2; hp.reF = .2; hp.tx = -.08 - ss(18.6, 19.2, t) * .1; }
    hp.blink = (t % 3.2) < .07 && t < 15;
    hero.setPose(hp);
    hero.root.position.set(0, 0, hz_ - (t > 18.6 ? ss(18.6, 19.4, t) * .3 : 0));
    hero.root.rotation.y = rotY;
    phone.visible = t > 12.6 && t < 15.4;
    phoneL.intensity = phone.visible ? 1.3 : 0; { const pp = new THREE.Vector3(); phone.getWorldPosition(pp); phoneL.position.copy(pp).add(new THREE.Vector3(.1, .05, 0)); }
    // torch
    const tp = new THREE.Vector3(0, -.45, .1); hero.R.el.localToWorld(tp); spot.position.copy(tp);
    const fwd = new THREE.Vector3(0, -.9, 1.2); hero.R.el.localToWorld(fwd); spot.target.position.copy(fwd);
    let flick = 1;
    if (t > 10.6 && t < 12.6) { const ft = t - 10.6; flick = (ft % .31 < .1) || (ft > 1.0 && ft < 1.3) ? .04 : 1; }
    if (t > 16.0 && t < 17.9) { const ft = t - 16.0; flick = (ft % .43 < .07) ? .1 : 1; }
    if (t > 18.3 && t < 19.0) { const ft = t - 18.3; flick = (ft % .2 < .09) ? .03 : 1; }
    if (t >= 19.0) flick = 0;
    spot.intensity = 60 * flick;
    const fp = new THREE.Vector3(0, 1.45, .45); hero.root.localToWorld(fp); bounce.position.copy(fp);
    bounce.intensity = 2.2 * flick + (phone.visible ? .3 : 0);
    // the caller
    nd.root.visible = false;
    const sway = (tt) => ({ tx: .1, nx: .35, nz: Math.sin(tt * 1.3) * .15, laF: .05, raF: .05, laO: .08, raO: .08 });
    if (t > 10.6 && t < 12.6 && flick > .5 && ((t > 11.05 && t < 11.25) || (t > 11.9 && t < 12.15) || (t > 12.4))) {
      nd.root.visible = true; nd.root.position.set(-3.4 + (t - 10.6) * .3, 0, -2.4); nd.root.rotation.y = PI / 2; nd.setPose(sway(t));
    }
    if (t > 16.6 && t < 17.9) { nd.root.visible = flick < .5 || t > 17.4; nd.root.position.set(.5, 0, 1.4); nd.root.rotation.y = PI; nd.setPose(sway(t)); }
    if (t > 18.3 && t < 19.4) { nd.root.visible = flick > .5 || t > 19.0; nd.root.position.set(.15, 0, hz_ + 1.05); nd.root.rotation.y = PI; nd.setPose({ ...sway(t), nx: .1 }); }

    // ---------- cameras ----------
    let fx = {};
    if (t < 3.2) {
      const c = key([{ t: 0, p: [.5, 1.6, 2.0], l: [0, 1.3, 6.0] }, { t: 3.2, p: [.45, 1.6, .2], l: [0, 1.3, 4.0] }], t);
      E.setCam(cam, c.p, c.l, 50); cam.position.y += Math.sin(t * 7.3) * .02;
    } else if (t < 6.8) {
      const c = key([{ t: 3.2, p: [0, 2.6, 3.0], l: [0, 1.2, -9] }, { t: 6.8, p: [0, 2.3, 1.4], l: [0, 1.0, -9] }], t);
      E.setCam(cam, c.p, c.l, 46); fx.tint = [.8, .85, 1.0];
    } else if (t < 10.0) {
      const z = hz_;
      E.setCam(cam, [.5, 1.75, z - 2.7], [0, 1.3, z], 46);
    } else if (t < 12.6) {
      const z = hz_;
      if (t < 10.9) E.setCam(cam, [-.85, 1.6, z - 1.7], [0, 1.35, z], 46);
      else E.setCam(cam, [.35, 1.65, z + .9], [-3.2, 1.2, -2.4], 44); // over the shoulder, into the trees
    } else if (t < 15.3) {
      const c = key([{ t: 12.6, p: [-1.6, 1.6, hz_ - .5], l: [0, 1.4, hz_] }, { t: 15.3, p: [-1.4, 1.58, hz_ - .4], l: [0, 1.4, hz_] }], t);
      E.setCam(cam, c.p, c.l, 42);
    } else if (t < 17.9) {
      const c = key([{ t: 15.3, p: [.3, 1.6, hz_ - 1.5], l: [0, 1.35, hz_ + 2] }, { t: 17.9, p: [.22, 1.58, hz_ - 1.25], l: [0, 1.37, hz_ + 2] }], t);
      E.setCam(cam, c.p, c.l, 44);
    } else if (t < 19.6) {
      E.setCam(cam, [-.5, 1.75, hz_ - 1.3], [.1, 1.6, hz_ + 1.2], 48);
      cam.position.x += Math.sin(t * 40) * .008;
    } else E.setCam(cam, [0, 1.6, 0], [0, 1.5, 3], 46);
    if (t > 3.2 && t < 3.5) fx.fade = 1 - ss(3.2, 3.5, t);
    if (t > 6.5 && t < 6.8) fx.fade = ss(6.5, 6.8, t);
    if (t > 6.8 && t < 7.1) fx.fade = 1 - ss(6.8, 7.1, t);
    if (t > 15.3) fx.red = .12;
    if (t > 19.4) fx.fade = 1;
    else if (t > 19.0) fx.fade = ss(19.0, 19.4, t) * .8;
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .3 && t < 3.2) E.hudShow('quote', { o: ss(.3, .7, t) * (1 - ss(2.9, 3.2, t)) });
    if (t > 3.5 && t < 6.7) { E.hudShow('title', { o: ss(3.5, 4.0, t) * (1 - ss(6.3, 6.7, t)) }); E.hudShow('saving', { o: (t * 2 % 1) < .6 ? 1 : .3 }); }
    if (t > 8.0 && t < 10.5) E.hudShow('call', { o: ss(8.0, 8.3, t) * (1 - ss(10.2, 10.5, t)) });
    if (t > 10.4 && t < 12.6) E.hudShow('obj', { o: ss(10.4, 10.6, t) * (1 - ss(12.4, 12.6, t)), tx: (1 - ss(10.4, 10.6, t)) * 60 });
    if (t > 12.8 && t < 15.3) E.hudShow('phone', { o: ss(12.8, 12.95, t) * (1 - ss(15.1, 15.3, t)) });
    if (t > 15.5 && t < 17.9) E.hudShow('behind', { o: ss(15.5, 15.8, t) * (1 - ss(17.7, 17.9, t)) });
    if (t > 19.8) E.hudShow('end', { o: ss(19.8, 20.1, t) });
    if (t > 21.4) E.hudShow('tbc', { o: ss(21.4, 21.8, t) });
  }

  ev(0, 'music', { sec: 'horror' }); ev(0, 'wind', { d: 24 });
  for (let s = .2; s < 3.2; s += .62) ev(s, 'step');
  ev(3.5, 'sting'); ev(3.6, 'click');
  for (let s = 6.9; s < 9.8; s += .62) ev(s, 'step');
  ev(8.0, 'whisper', { d: 2.0 });
  ev(10.4, 'blip');
  for (const s of [10.6, 10.91, 11.22, 11.53, 11.84, 12.15, 12.46]) ev(s, 'click');
  ev(11.05, 'whoosh'); ev(11.9, 'cloth');
  ev(12.6, 'alert'); ev(12.8, 'mumble', { d: 2.0 }); ev(12.7, 'music', { sec: 'stop' });
  ev(15.3, 'music', { sec: 'horror' }); ev(15.5, 'whisper', { d: 1.6 });
  for (let s = 15.4; s < 18; s += .55) ev(s, 'heart');
  ev(16.6, 'cloth'); ev(17.9, 'whoosh'); ev(18.3, 'sting');
  for (const s of [18.3, 18.5, 18.7, 18.9]) ev(s, 'click');
  ev(19.0, 'thud'); ev(19.0, 'music', { sec: 'stop' }); ev(19.8, 'click');
  return { DUR, EV, render };
}
