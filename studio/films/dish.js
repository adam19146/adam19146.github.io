// «أبو العبد بيصلّح الدش» — شخصية وحدة، مواقف كتير، الحلقة 1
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
  E.hudAdd('stats', stat('القوة', '90', 90, '#e04a3a') + stat('الصبر', '3', 3, '#3ab0e0') + stat('الخبرة', 'بيفكّر حاله 100', 100, '#e0c03a'),
    'left:60px;width:960px;top:1060px;box-sizing:border-box;padding:24px 36px 30px', 'القوة 90 الصبر 3 الخبرة بيفكر حاله 100').className = 'panel';
  E.hudAdd('kids1', '<div class="name">الولاد</div>إجت؟<div class="tri"></div>', '', 'الولاد إجت؟').className = 'panel dlg';
  E.hudAdd('abu1', '<div class="name">أبو العبد</div>لا!<div class="tri"></div>', '', 'أبو العبد لا!').className = 'panel dlg';
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('slipper', ach('تم فتح قدرة جديدة', 'الشبشب السحري'), 'left:70px;width:940px;top:200px;box-sizing:border-box;padding:24px 34px', 'تم فتح قدرة جديدة الشبشب السحري').className = 'panel';
  E.hudAdd('kids2', '<div class="name">الولاد</div>راااحت!<div class="tri"></div>', '', 'الولاد راااحت!').className = 'panel dlg';
  E.hudAdd('day', ach('إنجاز جديد', 'يوم كامل عالسطح'), 'left:70px;width:940px;top:200px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد يوم كامل عالسطح').className = 'panel';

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
  // courtyard below
  rf.add(box(14, .1, 10, mat(0, { map: E.tileTex('#bfb6a2', '#ada490', 2, 63, [10, 8]) }), 0, -6.2, 9));
  for (const [x, z, h] of [[-7, -2, 9], [7, -1, 7], [-6, 13, 8], [7, 12, 10], [0, -8, 11]]) rf.add(box(5, h, 5, mat(0, { map: E.noiseTex([0xd9ccb0, 0xc7b995, 0xe3d8c2][(x + z + 30) % 3], 20, 70 + x, 64, [3, 3]) }), x, -6.2 + h / 2, z));
  for (const [x, z] of [[-2.6, -2.6], [-1.6, -2.7]]) { rf.add(cyl(.42, .42, .8, mat(0x1e1e1e), 10, x, .6, z), box(.9, .2, .9, mat(0x777777), x, .1, z)); }
  rf.add(box(.04, 2.2, .04, mat(0x666666), 3.2, 1.1, -3.2), box(.04, 2.2, .04, mat(0x666666), 3.2, 1.1, 3.2));
  const line = []; for (let z = -3.2; z <= 3.2; z += .4) line.push(new THREE.Vector3(3.2, 2.0 - Math.sin((z + 3.2) / 6.4 * PI) * .25, z));
  rf.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(line), new THREE.LineBasicMaterial({ color: 0x333333 })));
  for (let i = 0; i < 4; i++) rf.add(box(.4, .5, .02, mat([0xd04a4a, 0x4a8ad0, 0xe0d0a0, 0x5aa05a][i]), 3.2, 1.7, -2.4 + i * .9)); // laundry
  // the dish
  const dish = new THREE.Group(); dish.position.set(.9, .0, 3.0); rf.add(dish);
  dish.add(cyl(.04, .05, 1.1, mat(0x888888), 6, 0, .55, 0));
  const head = new THREE.Group(); head.position.y = 1.1; dish.add(head);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.6, .08, .22, 14, 1, true), new THREE.MeshLambertMaterial({ color: 0xe8e8e4, side: THREE.DoubleSide }));
  bowl.rotation.x = PI / 2; head.add(bowl);
  head.add(box(.03, .03, .55, mat(0x888888), 0, -.12, .3), box(.08, .08, .12, mat(0x333333), 0, -.12, .58));
  // pigeon
  const pg = new THREE.Group();
  const pgM = mat(0x7a8088);
  const body = new THREE.Mesh(new THREE.SphereGeometry(.09, 7, 5), pgM); body.scale.set(.8, .8, 1.3); pg.add(body);
  const ph = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), mat(0x5a6a78)); ph.position.set(0, .08, .1); pg.add(ph);
  pg.add(box(.02, .02, .04, mat(0xd0a040), 0, .07, .16), box(.06, .02, .1, pgM, 0, .02, -.14));
  const wingL = box(.02, .1, .14, pgM, .07, .02, 0), wingR = box(.02, .1, .14, pgM, -.07, .02, 0); pg.add(wingL, wingR);
  rf.add(pg);
  const abu = E.makePerson(abuOpts); abu.root.position.set(-.1, 0, 3.3); rf.add(abu.root);
  const slip2 = box(.1, .03, .27, slipM, 0, -.37, .06); abu.R.el.add(slip2);
  // kids in the courtyard
  const kids = [0xd04a4a, 0x3aa0d0, 0xe0b03a].map((c, i) => { const k = E.makePerson({ shirt: c, pants: 0x2a3a6a, hairStyle: 'short', scale: .6, skin: 0xc8946c }); k.root.position.set(-1.3 + i * .8, -6.15, 7.6 + (i % 2) * .4); k.root.rotation.y = PI; rf.add(k.root); return k; });
  const cam = E.camera(46);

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
    // ---------- rooftop action ----------
    const swing = t > 8.0 && t < 9.4 ? Math.sin(clamp((t - 8.0) / 1.2) * PI) : 0;
    const hit = t > 8.55;
    // dish wobble and fall-off
    let yaw = -.9, pitch = .35;
    yaw += hit ? Math.sin((t - 8.55) * 18) * .25 * Math.exp(-(t - 8.55) * 3) + .15 : 0;
    const pigeonOn = ss(13.4, 13.9, t);
    pitch += pigeonOn * .45 + (t > 13.9 ? Math.sin((t - 13.9) * 14) * .05 * Math.exp(-(t - 13.9) * 3) : 0);
    head.rotation.set(-pitch, yaw, 0, 'YXZ');
    // pigeon flight path
    const pv = new THREE.Vector3(0, .6, .05); head.localToWorld(pv);
    const fly = key([{ t: 12.6, p: [5, 4.5, -4] }, { t: 13.6, p: [pv.x, pv.y + .02, pv.z] }], t);
    pg.visible = t > 12.6;
    pg.position.set(...(t < 13.6 ? fly.p : [pv.x, pv.y + .02, pv.z])); pg.rotation.y = -2.2;
    const flap = t < 13.7 ? Math.sin(t * 40) * .9 : (t > 15 && (t % 2.3) < .2 ? .6 : 0);
    wingL.rotation.z = flap; wingR.rotation.z = -flap;
    ph.position.y = .08 + (t > 13.7 ? Math.max(0, Math.sin(t * 9)) * .02 : 0);

    // abu
    const look = t > 16.0 ? ss(16.0, 16.4, t) : 0;
    const p = { tx: .12, nx: -.05, laF: .2, laO: .2, leF: .4, brow: .4 + look * .4, browUp: 0 };
    if (t < 8.0) { p.laF = 1.3; p.leF = .6; p.raF = .2; p.reF = .5; p.ny = -.3 + Math.sin(t * 1.5) * .15; if (t > 5.8 && t < 7.6) { p.ny = 0; p.nx = .25; p.tx = .25; p.mouth = E.talkMouth(t); p.laF = .4; p.raF = .9; p.reF = 1.3; } }
    else { p.raF = 1.2 + swing * 1.6; p.raO = .4 - swing * .2; p.reF = 1.4 - swing * 1.0; p.ty = -swing * .4; }
    if (t > 12.0 && t < 13.4) { p.raF = 2.6; p.raO = .6; p.reF = .6; p.laF = 2.6; p.laO = .6; p.mouth = .6; } // victory
    if (t > 14.0 && t < 16.0) { p.laF = .1; p.raF = .2; p.nx = -.2; p.ny = 0; } // looking at the pigeon
    if (look) { p.ny = 0; p.nx = .02; p.tx = .05; p.laF = .1; p.raF = .15; p.mouth = 0; }
    p.blink = (t % 3.3) < .07 && t < 16;
    abu.setPose(p);
    const toKids = ss(5.75, 6.0, t) * (1 - ss(7.6, 7.9, t));
    abu.root.rotation.y = t > 16 ? lerp(1.86, .25, ss(16.0, 16.5, t)) : lerp(1.86, .35, toKids);
    // kids jump on 12.0, slump on 14.4
    kids.forEach((k, i) => {
      const cheer = t > 12.0 && t < 13.8; const sad = t > 14.4;
      const j = cheer ? Math.abs(Math.sin((t - 12) * 7 + i)) * .25 : 0;
      k.root.position.y = -6.15 + j;
      k.setPose({ laF: cheer ? 2.8 : (t > 3.4 && t < 5.8 ? 2.4 : .1), raF: cheer ? 2.8 : (t > 3.4 && t < 5.8 ? 1.6 : .1), nx: sad ? .4 : -.55, tx: sad ? .2 : 0, mouth: t > 3.4 && t < 5.6 ? E.talkMouth(t + i) : (cheer ? .7 : 0) });
    });

    let fov = 46;
    if (t < 8.0) {
      const c = key([{ t: 3.0, p: [2.4, 1.35, 6.6], l: [.3, 1.2, 2.9] }, { t: 5.8, p: [1.9, 1.35, 6.0], l: [.2, 1.25, 3.0] }, { t: 8.0, p: [1.7, 1.4, 5.6], l: [.2, 1.3, 3.1] }], t);
      E.setCam(cam, c.p, c.l);
      if (t > 3.3 && t < 5.7) { const u = ss(3.3, 5.7, t); E.setCam(cam, [-.5, -5.0, 10.7 - u * .4], [-.2, -1.5, 3.6]); fov = 66; } // from the courtyard, up at the roof
    } else if (t < 12.0) {
      const c = key([{ t: 8.0, p: [1.0, 1.55, 6.1], l: [.3, 1.3, 3.15] }, { t: 12.0, p: [.85, 1.5, 5.5], l: [.3, 1.3, 3.15] }], t);
      E.setCam(cam, c.p, c.l); fov = 44;
      if (t > 8.55 && t < 8.75) cam.position.x += Math.sin(t * 120) * .04;
    } else if (t < 16.0) {
      if (t < 13.3) { E.setCam(cam, [-.5, -5.0, 10.4], [-.2, -1.5, 3.6]); fov = 66; }
      else { const u = ss(13.3, 16, t); E.setCam(cam, [pv.x + 1.5 - u * .3, pv.y + .25, pv.z + 1.2 - u * .25], [pv.x, pv.y - .15, pv.z]); fov = 42; }
    } else {
      const c = key([{ t: 16, p: [.35, 1.55, 5.4], l: [-.05, 1.42, 3.3] }, { t: 20, p: [.25, 1.52, 4.65], l: [-.05, 1.45, 3.3] }], t);
      E.setCam(cam, c.p, c.l); fov = 40;
    }
    cam.fov = fov; cam.updateProjectionMatrix();
    E.draw(rf, cam, { flash: t > 8.55 && t < 8.65 ? .5 : 0 });

    if (t > 3.4 && t < 5.7) E.hudShow('kids1', { o: ss(3.4, 3.55, t) * (1 - ss(5.5, 5.7, t)) });
    if (t > 5.8 && t < 8.0) E.hudShow('abu1', { o: ss(5.8, 5.95, t) * (1 - ss(7.8, 8.0, t)), s: 1 + (t < 6.1 ? Math.sin((t - 5.8) * 30) * .03 : 0) });
    if (t > 8.7 && t < 11.9) E.hudShow('slipper', { o: 1 - ss(11.6, 11.9, t), s: back(ss(8.7, 9.0, t)) * .99 + .01 });
    if (t > 14.3 && t < 16.0) E.hudShow('kids2', { o: ss(14.3, 14.45, t) * (1 - ss(15.85, 16.0, t)) });
    if (t > 17.0) E.hudShow('day', { o: 1, s: back(ss(17.0, 17.3, t)) * .99 + .01 });
  }

  ev(0, 'music', { sec: 'boss' }); ev(0, 'achieve'); ev(.4, 'blip');
  ev(3.0, 'music', { sec: 'roof' }); ev(3.0, 'whoosh'); ev(3.4, 'shout');
  ev(5.8, 'mumble', { d: .6 });
  ev(8.5, 'slap'); ev(8.7, 'achieve');
  ev(12.0, 'cheer'); ev(13.4, 'pigeon'); ev(13.9, 'buzz');
  ev(14.3, 'shout');
  ev(16.0, 'music', { sec: 'stop' }); ev(17.0, 'achieve');
  return { DUR, EV, render };
}
