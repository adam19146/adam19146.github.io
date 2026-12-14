// «الغولة: بير الحارة» — أساطير عربية بستايل رعب PS2، الحلقة 1
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back, easeOut } = E;
  const PI = Math.PI;
  const DUR = 24.5;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  const hz = 'color:#e9e1d2;text-shadow:0 0 18px #000,3px 3px 0 #000';
  E.hudAdd('quote', `<div style="font-size:50px;color:#b9a98a">ستي كانت تحكيلنا:</div><div style="font-size:84px;line-height:1.2">«لا تطلع بعد المغرب»</div>`,
    `top:300px;${hz}`, 'ستي كانت تحكيلنا لا تطلع بعد المغرب').className = 'big';
  E.hudAdd('title', `<div style="font-size:56px;color:#b9a98a;letter-spacing:4px">الفصل الأول</div>
    <div style="font-size:170px;line-height:1.1;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">بير الحارة</div>`,
    'top:700px', 'الفصل الأول بير الحارة').className = 'big';
  const sv = E.hudAdd('saving', '<span style="font-size:40px;color:#9a9">جاري الحفظ…</span> <span class="ps2p" style="font-size:30px;color:#9a9">■</span>', 'right:70px;top:140px', 'جاري الحفظ');
  sv.dataset.pass = '1';
  E.hudAdd('whisper', `<div class="name" style="background:#5a0d10;color:#e9e1d2">؟؟؟</div>يا حبيبي… تعال`, `left:60px;width:960px;top:1020px;box-sizing:border-box;padding:34px 44px 30px;font-size:70px;
    background:rgba(8,6,8,.88);border:4px solid #5a0d10;border-radius:10px;${hz}`, '؟؟؟ يا حبيبي تعال').className = 'dlg';
  E.hudAdd('saved', `<div style="font-size:96px">تم حفظ اللعبة…</div><div style="font-size:120px;color:#a3141a;margin-top:10px">ولا؟</div>`, `top:640px;${hz}`, 'تم حفظ اللعبة… ولا؟').className = 'big';
  E.hudAdd('tbc', `<div style="font-size:64px;color:#8a8278;letter-spacing:6px">يتبع</div>`, 'top:1300px', 'يتبع').className = 'big';

  // ---------------- night village ----------------
  const sc = E.newScene(0x0d1424, 5, 24);
  const hemi = new THREE.HemisphereLight(0x5a6ea8, 0x1a140e, .75); sc.add(hemi);
  const moonL = new THREE.DirectionalLight(0x9fb4e8, .8); moonL.position.set(-3, 8, -6); sc.add(moonL);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdfe6f2, fog: false }));
  moon.position.set(-6, 15, -40); sc.add(moon);
  sc.add(plane(10, 40, mat(0, { map: E.noiseTex(0x5a5044, 26, 31, 64, [5, 20]) }), 0, 0, -8, -PI / 2));
  const stoneM = mat(0, { map: E.tileTex('#9a8c74', '#8a7c66', 3, 33, [10, 2]) });
  sc.add(box(.6, 3.2, 30, stoneM, -2.2, 1.6, -6), box(.6, 3.0, 30, stoneM, 2.2, 1.5, -6));
  for (let i = 0; i < 5; i++) {
    sc.add(box(.05, 1.9, .9, mat(0x2a1c12), -1.89, .95, 2 - i * 5));
    sc.add(box(.05, .5, .5, mat(0x0c0c10), 1.89, 2.1, -.5 - i * 5.5));
  }
  // broken street lamp
  sc.add(cyl(.05, .07, 3.4, mat(0x222222), 6, 1.7, 1.7, -3.5), box(.5, .06, .06, mat(0x222222), 1.5, 3.4, -3.5));
  // the well
  const wellZ = -9;
  const wellM = mat(0, { map: E.tileTex('#8a7d68', '#776a56', 3, 35, [4, 1]) });
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(.78, .82, .85, 12, 1, true), new THREE.MeshLambertMaterial({ map: wellM.map, side: THREE.DoubleSide }));
  ring.position.set(0, .42, wellZ); sc.add(ring);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.8, .09, 4, 12), mat(0x6d6150)); rim.rotation.x = PI / 2; rim.position.set(0, .86, wellZ); sc.add(rim);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 7, 12, 1, true), new THREE.MeshLambertMaterial({ map: E.tileTex('#4a4236', '#3e372d', 3, 36, [4, 6]), side: THREE.BackSide }));
  shaft.position.set(0, -3.1, wellZ); sc.add(shaft);
  const water = plane(1.5, 1.5, glow(0x05070a), 0, -6.4, wellZ, -PI / 2); sc.add(water);
  sc.add(box(.08, 1.6, .08, mat(0x3a2a1a), -.82, 1.2, wellZ), box(.08, 1.6, .08, mat(0x3a2a1a), .82, 1.2, wellZ), box(1.8, .08, .08, mat(0x3a2a1a), 0, 2.0, wellZ));
  sc.add(box(.02, .9, .02, mat(0x8a7a5a), 0, 1.55, wellZ), box(.22, .22, .22, mat(0x5a4a3a), 0, 1.0, wellZ));

  const hero = E.makePerson({ shirt: 0x2d4a3a, pants: 0x2a2a30, hairStyle: 'short', skin: 0xc8946c });
  sc.add(hero.root);
  const torch = box(.05, .05, .2, mat(0x333333), 0, -.36, .08); hero.R.el.add(torch);
  const spot = new THREE.SpotLight(0xffe2b0, 60, 16, .45, .45, 1.0); sc.add(spot); sc.add(spot.target);
  const bounce = new THREE.PointLight(0xffcf96, 3, 3, 1.0); sc.add(bounce);
  // the ghoul: tall, thin, hair over the face
  const blackM = mat(0x050506);
  const gh = E.makePerson({ shirtMat: blackM, pants: 0x050506, shoe: 0x050506, skin: 0x2a2a2e, hair: 0x050506, hairStyle: 'bald', scale: 1.08 });
  gh.head.add(box(.3, .55, .1, blackM, 0, .02, .14), box(.3, .6, .3, blackM, 0, .05, -.05));
  const eyes = [box(.03, .018, .01, glow(0xd8dde0), .05, .17, .195), box(.03, .018, .01, glow(0xd8dde0), -.05, .17, .195)];
  gh.head.add(...eyes);
  gh.root.scale.set(1.0, 1.2, 1.0); sc.add(gh.root);
  const cam = E.camera(50);

  function render(t) {
    // ---------- hero path ----------
    let hz_ = 1, hp = {};
    let hx = -.25, hzPos;
    const walk = (a, b, z0, z1) => { const k = clamp((t - a) / (b - a)); return lerp(z0, z1, k); };
    if (t < 3.2) hzPos = walk(0, 3.2, 1.5, -1.5);
    else if (t < 6.8) hzPos = -1.5;
    else hzPos = walk(6.8, 9.0, -5.2, -7.95);
    const moving = (t < 3.2) || (t > 6.8 && t < 9.0);
    hp = moving ? E.walkPose(t * PI * 1.6, .8) : { };
    // flashlight arm raised forward
    hp.raF = .9 + (moving ? Math.sin(t * 5) * .05 : 0); hp.reF = .4; hp.tx = .08;
    // looking around after the whisper
    const look = t > 9.3 && t < 12.5 ? Math.sin((t - 9.3) * 2.2) * .7 * ss(9.3, 9.7, t) * (1 - ss(11.8, 12.4, t)) : 0;
    hp.ny = look;
    // peering into the well
    const peer = ss(12.5, 13.0, t) * (1 - ss(16.8, 17.3, t));
    hp.tx += peer * .7; hp.nx = peer * .75;
    // the slow turn
    const turn = ss(18.0, 19.5, t);
    hp.ny += turn * 1.5; hp.ty = (hp.ty || 0) + turn * .4;
    hp.browUp = ss(9.1, 9.4, t) * .8 + turn * .6; hp.mouth = turn * .3;
    hero.setPose(hp);
    if (t > 6.8 && t < 9.0) hx = -.15;
    hero.root.position.set(t > 6.8 ? -.1 : hx, 0, t < 6.8 ? hzPos : hzPos);
    hero.root.rotation.y = PI;
    // flashlight
    const tp = new THREE.Vector3(0, -.45, .1); hero.R.el.localToWorld(tp);
    spot.position.copy(tp);
    const fwd = new THREE.Vector3(0, -.9, 1.2); hero.R.el.localToWorld(fwd);
    if (peer > .3) fwd.set(0, -2, wellZ);
    spot.target.position.copy(fwd);
    let flick = 1;
    if (t > 13.1 && t < 14.6) { const ft = t - 13.1; flick = (ft % .23 < .1) || (ft > .9 && ft < 1.2) ? .05 : 1; }
    if (t > 14.6 && t < 15.7) flick = 0;
    if (t > 19.6) flick = 0;
    spot.intensity = 60 * flick;
    const fp = new THREE.Vector3(0, 1.45, 0); hero.root.localToWorld(fp); fp.z -= .45; bounce.position.copy(fp); bounce.intensity = t > 17.5 ? (t < 19.6 ? .55 : 0) : 2.2 * flick;
    // ghoul: over the rim while the light is off, then behind the hero
    gh.root.visible = false;
    if (t > 13.35 && t < 15.75) {
      gh.root.visible = flick < .5 || t > 14.6;
      gh.root.position.set(.1, 0, wellZ - 1.0); gh.root.rotation.y = 0;
      gh.setPose({ tx: .9, nx: .6, laF: 1.2, raF: 1.2, leF: .8, reF: .8 });
    }
    if (t > 17.6 && t < 19.65) {
      gh.root.visible = true; gh.root.position.set(.1, 0, hzPos + 1.5); gh.root.rotation.y = PI;
      gh.setPose({ tx: .15 + ss(18.4, 19.4, t) * .35, nx: .3, laF: .3, raF: .3, leF: .2, reF: .2 });
    }
    eyes.forEach(e => e.visible = !(t > 13.35 && t < 15.75) || t > 14.6);

    // ---------- cameras ----------
    let fx = {};
    if (t < 3.2) {
      const c = key([{ t: 0, p: [.35, 1.65, 3.0], l: [-.1, 1.0, -3.0] }, { t: 3.2, p: [.3, 1.6, .0], l: [-.1, 1.0, -6.0] }], t);
      E.setCam(cam, c.p, c.l, 52);
      cam.position.y += Math.sin(t * 7.3) * .02; cam.position.x += Math.sin(t * 3.1) * .02;
    } else if (t < 6.8) {
      const c = key([{ t: 3.2, p: [0, 2.6, -1.0], l: [0, 1.2, -9.0] }, { t: 6.8, p: [0, 2.3, -2.6], l: [0, 1.0, -9.0] }], t);
      E.setCam(cam, c.p, c.l, 46); fx.tint = [.8, .85, 1.0];
    } else if (t < 12.5) {
      const c = key([{ t: 6.8, p: [1.6, 1.4, -4.2], l: [-.1, 1.2, -6.2] }, { t: 9.0, p: [1.7, 1.35, -6.4], l: [-.1, 1.25, -8.0] }, { t: 12.5, p: [1.3, 1.45, -6.9], l: [-.1, 1.35, -7.9] }], t);
      E.setCam(cam, c.p, c.l, 44);
    } else if (t < 17.5) {
      // from the bottom of the well, looking up
      const c = key([{ t: 12.5, p: [.05, -2.4, wellZ], l: [0, 2, wellZ + .05] }, { t: 17.5, p: [.05, -1.6, wellZ], l: [0, 2, wellZ + .05] }], t);
      cam.up.set(0, 0, -1); E.setCam(cam, c.p, c.l, 58); cam.up.set(0, 1, 0);
      fx.tint = [.85, .9, 1.05];
    } else {
      const c = key([{ t: 17.5, p: [.2, 1.4, hzPos - 1.9], l: [-.05, 1.45, hzPos + .5] }, { t: 19.6, p: [.15, 1.5, hzPos - 1.4], l: [-.05, 1.55, hzPos + .5] }], t);
      E.setCam(cam, c.p, c.l, 46);
    }
    if (t > 19.6) fx.fade = 1;
    if (t > 3.2 && t < 3.5) fx.fade = 1 - ss(3.2, 3.5, t);
    if (t > 6.5 && t < 6.8) fx.fade = ss(6.5, 6.8, t);
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .3 && t < 3.2) E.hudShow('quote', { o: ss(.3, .7, t) * (1 - ss(2.9, 3.2, t)) });
    if (t > 3.5 && t < 6.7) { E.hudShow('title', { o: ss(3.5, 4.0, t) * (1 - ss(6.3, 6.7, t)) }); E.hudShow('saving', { o: (t * 2 % 1) < .6 ? 1 : .3 }); }
    if (t > 9.1 && t < 12.2) E.hudShow('whisper', { o: ss(9.1, 9.4, t) * (1 - ss(11.9, 12.2, t)) });
    if (t > 20.1) E.hudShow('saved', { o: ss(20.1, 20.5, t) });
    if (t > 22.0) E.hudShow('tbc', { o: ss(22.0, 22.5, t) });
  }

  ev(0, 'music', { sec: 'horror' }); ev(0, 'wind', { d: 24 });
  for (let s = .2; s < 3.2; s += .62) ev(s, 'step');
  ev(3.5, 'sting'); ev(3.6, 'click');
  for (let s = 6.9; s < 9.0; s += .62) ev(s, 'step');
  ev(9.1, 'whisper', { d: 2.2 });
  ev(12.5, 'whoosh');
  for (const s of [13.1, 13.33, 13.56, 14.0, 14.3]) ev(s, 'click');
  ev(14.6, 'music', { sec: 'stop' });
  ev(15.2, 'heart'); ev(16.0, 'heart'); ev(16.8, 'heart'); ev(17.5, 'heart'); ev(18.1, 'heart'); ev(18.6, 'heart'); ev(19.05, 'heart');
  ev(19.6, 'sting'); ev(20.1, 'click');
  return { DUR, EV, render };
}
