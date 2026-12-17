// «الدار المسكونة» — أساطير عربية بستايل رعب PS2، الحلقة 4
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 24;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  const hz = 'color:#e9e1d2;text-shadow:0 0 18px #000,3px 3px 0 #000';
  const darkBox = `left:60px;width:960px;top:1020px;box-sizing:border-box;padding:34px 44px 30px;font-size:70px;background:rgba(8,6,8,.88);border:4px solid #5a0d10;border-radius:10px;${hz}`;
  E.hudAdd('quote', `<div style="font-size:50px;color:#b9a98a">بآخر الحارة في دار</div><div style="font-size:80px;line-height:1.2">«من 40 سنة<br>ما حدا فاتها… وطلع»</div>`,
    `top:280px;${hz}`, 'بآخر الحارة في دار من 40 سنة ما حدا فاتها وطلع').className = 'big';
  E.hudAdd('title', `<div style="font-size:56px;color:#b9a98a;letter-spacing:4px">الفصل الرابع</div>
    <div style="font-size:150px;line-height:1.1;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">الدار المسكونة</div>`,
    'top:700px', 'الفصل الرابع الدار المسكونة').className = 'big';
  const sv = E.hudAdd('saving', '<span style="font-size:40px;color:#9a9">جاري الحفظ…</span> <span class="ps2p" style="font-size:30px;color:#9a9">■</span>', 'right:70px;top:140px', 'جاري الحفظ');
  sv.dataset.pass = '1';
  E.hudAdd('dare', '<div class="name">صاحبك</div>إذا إنت زلمة… فوت وجيب إشي من جوّا<div class="tri"></div>', '', 'صاحبك إذا إنت زلمة فوت وجيب إشي من جوا').className = 'panel dlg';
  E.hudAdd('obj', '<div class="hd">الهدف</div><div>جيب إشي واطلع</div>', '', 'الهدف جيب إشي واطلع').className = 'panel goal';
  E.hudAdd('got', `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:#2a2622;border:4px solid #000;border-radius:10px;font-size:70px;text-align:center;line-height:118px">🖼</div>
    <div><div style="font-size:40px;color:#b9a98a">تم الحصول على</div><div style="font-size:62px;line-height:1.15">صورة قديمة (1984)</div></div></div>`,
    `left:70px;width:940px;top:300px;box-sizing:border-box;padding:24px 34px;background:rgba(8,6,8,.88);border:4px solid #5a0d10;border-radius:10px;${hz}`, 'تم الحصول على صورة قديمة 1984');
  E.hudAdd('voice', `<div class="name" style="background:#5a0d10;color:#e9e1d2">؟؟؟</div>«رجّع… الصورة… مكانها»`, darkBox, '؟؟؟ رجع الصورة مكانها').className = 'dlg';
  E.hudAdd('end', `<div style="font-size:130px;line-height:1.15;color:#a3141a;text-shadow:0 0 30px #000,5px 5px 0 #000">ما تاخد إشي<br>من الدار.</div>`, `top:600px`, 'ما تاخد إشي من الدار.').className = 'big';
  E.hudAdd('tbc', `<div style="font-size:64px;color:#8a8278;letter-spacing:6px">يتبع</div>`, 'top:1300px', 'يتبع').className = 'big';

  // ---------------- street + the old house ----------------
  const sc = E.newScene(0x0b1020, 4, 22);
  const hemi = new THREE.HemisphereLight(0x5a6ea8, 0x1a140e, .55); sc.add(hemi);
  const moonL = new THREE.DirectionalLight(0x9fb4e8, .6); moonL.position.set(-4, 8, 6); sc.add(moonL);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdfe6f2, fog: false }));
  moon.position.set(8, 15, -40); sc.add(moon);
  sc.add(plane(40, 40, mat(0, { map: E.noiseTex(0x3e3a34, 24, 141, 64, [12, 12]) }), 0, 0, 0, -PI / 2));
  const stoneM = mat(0, { map: E.tileTex('#8a8070', '#7a705e', 3, 142, [4, 2]) });
  const inM = mat(0, { map: E.noiseTex(0x6a6052, 22, 143, 64, [3, 2]) });
  // the house: x -2.2..2.2, z -4.4..0 ; front wall at z=0 with a door gap at x -.5..+.5
  const HW = 2.2, HD = 4.4, WH = 3.0;
  sc.add(box(HW - .5, WH, .25, stoneM, -(HW + .5) / 2, WH / 2, 0), box(HW - .5, WH, .25, stoneM, (HW + .5) / 2, WH / 2, 0));
  sc.add(box(1.0, .7, .25, stoneM, 0, WH - .35, 0));
  sc.add(box(.25, WH, HD, stoneM, -HW, WH / 2, -HD / 2), box(.25, WH, HD, stoneM, HW, WH / 2, -HD / 2), box(HW * 2, WH, .25, stoneM, 0, WH / 2, -HD));
  sc.add(box(HW * 2 + .4, .25, HD + .4, mat(0x3a342c), 0, WH + .1, -HD / 2));
  // inner faces darker plaster
  sc.add(plane(HW * 2 - .3, WH, inM, 0, WH / 2, -HD + .14), plane(HD - .3, WH, inM, -HW + .14, WH / 2, -HD / 2, 0, PI / 2), plane(HD - .3, WH, inM, HW - .14, WH / 2, -HD / 2, 0, -PI / 2));
  sc.add(plane(HW * 2, HD, mat(0, { map: E.tileTex('#5a5246', '#4e463a', 4, 144, [4, 4]) }), 0, .01, -HD / 2, -PI / 2));
  // boarded window on the facade
  for (const x of [-1.4, 1.4]) { sc.add(box(.8, .8, .05, mat(0x0a0a0c), x, 1.7, .14)); for (let i = 0; i < 3; i++) { const b = box(.95, .1, .04, mat(0x5a4632), x, 1.45 + i * .25, .17); b.rotation.z = (i - 1) * .25; sc.add(b); } }
  // door, hinged on the left of the gap
  const door = new THREE.Group(); door.position.set(-.5, 0, .02); sc.add(door);
  door.add(box(1.0, 2.25, .06, mat(0x4a3424), .5, 1.13, 0), box(.06, .06, .08, mat(0x8a7a4a), .88, 1.1, .05));
  // inside: rocking chair, table with frames, cabinet, cobweb
  const chair = new THREE.Group(); chair.position.set(-1.2, 0, -3.1); chair.rotation.y = .5; sc.add(chair);
  const woodM = mat(0x4a3424);
  const rock = new THREE.Group(); chair.add(rock);
  rock.add(box(.5, .05, .5, woodM, 0, .45, 0), box(.5, .7, .05, woodM, 0, .82, -.24));
  for (const x of [-.22, .22]) { rock.add(box(.04, .45, .04, woodM, x, .22, .2), box(.04, .45, .04, woodM, x, .22, -.2)); const r = box(.04, .04, .75, woodM, x, .02, 0); rock.add(r); }
  const table = new THREE.Group(); table.position.set(.9, 0, -1.9); sc.add(table);
  table.add(box(.9, .05, .55, woodM, 0, .78, 0));
  for (const [x, z] of [[-.4, -.22], [.4, -.22], [-.4, .22], [.4, .22]]) table.add(box(.05, .78, .05, woodM, x, .39, z));
  const photoTex = E.canvasTex(32, 40, (g, w, h) => { g.fillStyle = '#c8b890'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a5a44'; g.fillRect(3, 3, w - 6, h - 6);
    g.fillStyle = '#2a2018'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(7 + i * 6, 16, 2.4, 0, 7); g.fill(); g.fillRect(5 + i * 6, 19, 4, 10); } });
  const frameMk = () => { const f = new THREE.Group(); f.add(box(.2, .26, .02, mat(0x2a1e14)), plane(.16, .21, mat(0, { map: photoTex }), 0, 0, .012)); return f; };
  for (const [x, r] of [[-.3, .2], [.25, -.3]]) { const f = frameMk(); f.position.set(x, .92, -.1); f.rotation.set(-.2, r, 0); table.add(f); }
  const photo = frameMk(); sc.add(photo);
  sc.add(box(.9, 1.8, .45, mat(0x3a2a1e), 1.6, .9, -3.9));
  sc.add(box(.6, .02, .6, glow(0x8a8a90), -1.95, 2.8, -4.1));
  // dust motes inside
  const rM = E.mulberry(145), dust = [];
  for (let i = 0; i < 26; i++) { const d = box(.015, .015, .015, glow(0xb8b0a0), (rM() - .5) * 3.8, .3 + rM() * 2.4, -.4 - rM() * 3.6); sc.add(d); dust.push(d); }
  const inside = new THREE.PointLight(0x5a6aa8, 1.0, 5, 1.2); inside.position.set(0, 2.4, -2.2); sc.add(inside);
  // houses across the street, a lamp post
  for (const [x, z] of [[-6, 6], [6, 6], [-9, -1], [9, -1]]) sc.add(box(3.5, 3.5, 3, stoneM, x, 1.75, z));
  sc.add(cyl(.05, .06, 3.6, mat(0x2a2a2a), 6, 2.9, 1.8, 3.5));
  const lampM = new THREE.MeshBasicMaterial({ color: 0xffc070 }); const lampB = box(.2, .2, .2, lampM, 2.9, 3.6, 3.5); sc.add(lampB);
  const lampL = new THREE.PointLight(0xffb060, 3, 7, 1.2); lampL.position.set(2.9, 3.4, 3.5); sc.add(lampL);

  const hero = E.makePerson({ shirt: 0x2d4a3a, pants: 0x2a2a30, hairStyle: 'short', skin: 0xc8946c });
  sc.add(hero.root);
  const torch = box(.05, .05, .2, mat(0x333333), 0, -.36, .08); hero.R.el.add(torch);
  const spot = new THREE.SpotLight(0xffe2b0, 60, 16, .45, .45, 1.0); sc.add(spot); sc.add(spot.target);
  const bounce = new THREE.PointLight(0xffcf96, 2.2, 3, 1.0); sc.add(bounce);
  const f1 = E.makePerson({ shirt: 0x8a3a2a, pants: 0x2a3040, hairStyle: 'messy', skin: 0xc8946c });
  const f2 = E.makePerson({ shirt: 0x3a4a7a, pants: 0x2a2a2a, hairStyle: 'cap', capColor: 0x2a2a2a, skin: 0xbf8a62 });
  f1.root.position.set(.85, 0, 4.1); f2.root.position.set(-.9, 0, 4.3); sc.add(f1.root, f2.root);
  // the one who lives here: dark, tall, only glimpsed
  const shM = mat(0x141214), hairM = mat(0x050506);
  const gh = E.makePerson({ shirtMat: shM, pants: 0x141214, shoe: 0x141214, skin: 0x5a5856, hair: 0x050506, hairStyle: 'bald', scale: 1.1 });
  gh.head.add(box(.3, .62, .1, hairM, 0, -.02, .14), box(.3, .7, .3, hairM, 0, .02, -.05));
  gh.head.add(box(.03, .018, .01, glow(0xf0f4f6), .05, .17, .195), box(.03, .018, .01, glow(0xf0f4f6), -.05, .17, .195));
  gh.hips.add(cyl(.2, .34, .9, shM, 8, 0, -.5, 0));
  gh.root.scale.set(1.1, 1.3, 1.1); sc.add(gh.root);
  const cam = E.camera(50);

  const SLAM = 15.6;
  // behind his right shoulder, looking at the chair
  const ots = () => { const hzp = -1.1, d = [-1.2 - 0, -3.1 - hzp], n = Math.hypot(d[0], d[1]); const u = [d[0] / n, d[1] / n]; return [0 - u[0] * .85 - u[1] * .38, 1.72, hzp - u[1] * .85 + u[0] * .38]; };
  function render(t) {
    // ---------- hero path ----------
    let hx = 0, hzp = 3.2, rotY = PI;
    const walk1 = clamp((t - 8.9) / 2.2);
    if (t > 8.9) { hzp = lerp(3.2, -1.1, walk1); }
    const walking = (t > 8.9 && t < 11.1) || t < 3.0;
    if (t < 3.0) hzp = lerp(4.0, 3.2, t / 3);
    const toChair = Math.atan2(-1.2 - hx, -3.1 - hzp);
    const toTable = Math.atan2(.9 - hx, -1.9 - hzp);
    if (t > 11.1 && t < 13.6) rotY = lerp(PI, toChair + 2 * PI, ss(11.1, 11.5, t));
    if (t > 13.6 && t < 15.9) rotY = lerp(toChair + 2 * PI, toTable, ss(13.6, 14.0, t));
    if (t > 15.9 && t < 18.0) rotY = lerp(toTable, toChair + 2 * PI, ss(15.9, 16.3, t));
    if (t > 18.0) rotY = lerp(toChair + 2 * PI, 2 * PI, ss(18.0, 18.5, t));
    const hp = walking ? E.walkPose(t * PI * 1.6, .8) : {};
    hp.raF = .9 + (walking ? Math.sin(t * 5) * .05 : 0); hp.reF = .4; hp.tx = .08;
    if (t > 6.8 && t < 8.9) { hp.ny = -.4; hp.browUp = .6; }
    if (t > 11.1 && t < 13.6) { hp.browUp = 1; hp.mouth = .2; }
    const grab = ss(13.9, 14.3, t) * (1 - ss(15.6, 15.9, t));
    if (t > 13.6 && t < 15.9) { hp.laF = lerp(0, .9, grab); hp.leF = lerp(0, 1.1, grab); hp.laO = .05; hp.nx = .4 * grab; hp.browUp = .7; hp.mouth = .15; }
    if (t > SLAM && t < 18.0) { hp.browUp = 1; hp.mouth = .35; hp.tx = .02; hp.ny = t < 16 ? -.4 : 0; }
    if (t > 18.0) { hp.browUp = 1; hp.mouth = .5; hp.raF = 1.2; hp.reF = .2; hp.tx = -.08 - ss(18.6, 19.2, t) * .1; }
    hp.blink = (t % 3.2) < .07 && t < 15;
    hero.setPose(hp);
    hero.root.position.set(hx, 0, hzp - (t > 18.6 ? ss(18.6, 19.4, t) * .3 : 0));
    hero.root.rotation.y = rotY;
    // the photo: on the table, then in his left hand
    if (t > 14.1 && t < 16.0) { hero.L.el.add(photo); photo.position.set(0, -.36, .1); photo.rotation.set(-PI / 2 + .3, PI, 0); }
    else if (t >= 16.0) { hero.L.el.add(photo); photo.position.set(0, -.34, .02); photo.rotation.set(0, 0, 0); }
    else { table.add(photo); photo.position.set(0, .92, .1); photo.rotation.set(-.2, 0, 0); }
    // friends
    for (const [f, ph, sgn] of [[f1, 0, 1], [f2, 1.4, -1]]) {
      const talk = f === f1 && t > 6.8 && t < 8.9;
      f.root.rotation.y = PI + sgn * .45;
      f.root.visible = t < 9.5;
      f.setPose({ tx: .05, nx: .05, laF: talk ? .4 : .1, raF: talk ? 1.0 + Math.sin(t * 5) * .2 : .1, reF: talk ? .9 : .2, mouth: E.talkMouth(t + ph, talk), browUp: .3, blink: ((t + ph) % 3) < .07 });
    }
    // door
    let dOpen = ss(9.0, 9.7, t);
    if (t > SLAM) dOpen = lerp(1, 0, ss(SLAM, SLAM + .12, t));
    door.rotation.y = dOpen * 1.6;
    // chair rocks by itself, then stops
    const rk = t > 11.4 && t < 15.6 ? Math.sin((t - 11.4) * 3.6) * .16 * ss(11.4, 11.9, t) : 0;
    rock.rotation.x = rk;
    for (let i = 0; i < dust.length; i++) dust[i].position.y += Math.sin(t * .7 + i) * .0005;
    // torch
    const tp = new THREE.Vector3(0, -.45, .1); hero.R.el.localToWorld(tp); spot.position.copy(tp);
    const fwd = new THREE.Vector3(0, -.9, 1.2); hero.R.el.localToWorld(fwd); spot.target.position.copy(fwd);
    let flick = 1;
    if (t > 11.9 && t < 13.5) { const ft = t - 11.9; flick = (ft % .37 < .1) || (ft > .9 && ft < 1.15) ? .05 : 1; }
    if (t > SLAM && t < SLAM + .35) flick = .2;
    if (t > 16.6 && t < 17.9) { const ft = t - 16.6; flick = (ft % .43 < .07) ? .1 : 1; }
    if (t > 18.3 && t < 19.0) { const ft = t - 18.3; flick = (ft % .2 < .09) ? .03 : 1; }
    if (t >= 19.0) flick = 0;
    spot.intensity = (t < 9.0 ? 25 : 60) * flick;
    const fp = new THREE.Vector3(0, 1.45, .45); hero.root.localToWorld(fp); bounce.position.copy(fp);
    bounce.intensity = 2.2 * flick;
    lampL.intensity = t < 9.5 ? 3 : 1.5; lampM.color.set(0xffc070);
    // the dweller
    gh.root.visible = false;
    const sway = (tt) => ({ tx: .1, nx: .35, nz: Math.sin(tt * 1.3) * .15, laF: .05, raF: .05, laO: .08, raO: .08 });
    if (t > 11.9 && t < 13.5 && ((t > 12.3 && t < 12.5) || (t > 13.1))) {   // sitting in the chair, between flickers
      gh.root.visible = flick > .5; gh.root.position.set(-1.2, 0, -3.1); gh.root.rotation.y = .5;
      gh.setPose({ ...sway(t), hy: -.55, llF: 1.5, rlF: 1.5, lk: 1.5, rk: 1.5, laF: .6, raF: .6 });
      gh.root.position.y = .05; gh.root.scale.set(1.1, 1.1, 1.1);
    }
    if (t > 18.3 && t < 19.4) { gh.root.visible = flick > .5 || t > 19.0; gh.root.scale.set(1.1, 1.3, 1.1); gh.root.position.set(.15, 0, hero.root.position.z + 1.05); gh.root.rotation.y = PI; gh.setPose({ ...sway(t), nx: .1 }); }

    // ---------- cameras ----------
    let fx = {};
    if (t < 3.2) {
      const c = key([{ t: 0, p: [.7, 1.75, 6.6], l: [0, 1.7, 0] }, { t: 3.2, p: [.6, 1.7, 5.4], l: [0, 1.6, 0] }], t);
      E.setCam(cam, c.p, c.l, 50); cam.position.y += Math.sin(t * 7.3) * .015;
    } else if (t < 6.8) {
      const c = key([{ t: 3.2, p: [0, 1.0, 9.5], l: [0, 1.9, 0] }, { t: 6.8, p: [0, 1.1, 8.0], l: [0, 1.9, 0] }], t);
      E.setCam(cam, c.p, c.l, 46); fx.tint = [.8, .85, 1.0];
    } else if (t < 8.9) {
      E.setCam(cam, [.15, 1.6, 2.6], [.85, 1.5, 4.1], 46);
    } else if (t < 11.1) {
      const c = key([{ t: 8.9, p: [.45, 1.6, -2.6], l: [0, 1.35, 1.5] }, { t: 11.1, p: [.4, 1.55, -2.3], l: [0, 1.4, 0] }], t);
      E.setCam(cam, c.p, c.l, 50);
    } else if (t < 13.6) {
      if (t < 11.6) E.setCam(cam, [.6, 1.55, -2.4], [0, 1.45, hzp], 44);
      else { const o = ots(); E.setCam(cam, o, [-1.2, .9, -3.1], 44); } // over the shoulder, at the chair
    } else if (t < SLAM) {
      const d = new THREE.Vector3(Math.sin(toTable), 0, Math.cos(toTable));
      E.setCam(cam, [hx + d.x * 1.3 - d.z * .35, 1.5, hzp + d.z * 1.3 + d.x * .35], [hx, 1.4, hzp], 44);
    } else if (t < 18.0) {
      if (t < 16.2) { E.setCam(cam, [.2, 1.6, hzp - 2.2], [0, 1.4, hzp + 1.0], 50); cam.position.x += Math.sin(t * 60) * .02 * (1 - ss(SLAM, 16.1, t)); }
      else { const o = ots(), k = ss(16.2, 18.0, t); E.setCam(cam, [o[0], o[1], o[2]], [-1.2, .9 + k * .1, -3.1], 44 - k * 4); }
    } else if (t < 19.6) {
      const z = hero.root.position.z;
      E.setCam(cam, [-.5, 1.75, z - 1.3], [.1, 1.6, z + 1.2], 48);
      cam.position.x += Math.sin(t * 40) * .008;
    } else E.setCam(cam, [0, 1.6, -1], [0, 1.5, 2], 46);
    if (t > 3.2 && t < 3.5) fx.fade = 1 - ss(3.2, 3.5, t);
    if (t > 6.5 && t < 6.8) fx.fade = ss(6.5, 6.8, t);
    if (t > 6.8 && t < 7.1) fx.fade = 1 - ss(6.8, 7.1, t);
    if (t > SLAM && t < SLAM + .1) fx.flash = .5;
    if (t > SLAM) fx.red = .12;
    if (t > 19.4) fx.fade = 1;
    else if (t > 19.0) fx.fade = ss(19.0, 19.4, t) * .8;
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .3 && t < 3.2) E.hudShow('quote', { o: ss(.3, .7, t) * (1 - ss(2.9, 3.2, t)) });
    if (t > 3.5 && t < 6.7) { E.hudShow('title', { o: ss(3.5, 4.0, t) * (1 - ss(6.3, 6.7, t)) }); E.hudShow('saving', { o: (t * 2 % 1) < .6 ? 1 : .3 }); }
    if (t > 6.9 && t < 8.9) E.hudShow('dare', { o: ss(6.9, 7.05, t) * (1 - ss(8.7, 8.9, t)) });
    if (t > 10.3 && t < 13.6) E.hudShow('obj', { o: ss(10.3, 10.5, t) * (1 - ss(13.4, 13.6, t)), tx: (1 - ss(10.3, 10.5, t)) * 60 });
    if (t > 14.2 && t < SLAM) E.hudShow('got', { o: 1 - ss(15.4, SLAM, t), s: back(ss(14.2, 14.5, t)) * .99 + .01 });
    if (t > 16.2 && t < 18.0) E.hudShow('voice', { o: ss(16.2, 16.5, t) * (1 - ss(17.8, 18.0, t)) });
    if (t > 19.8) E.hudShow('end', { o: ss(19.8, 20.1, t) });
    if (t > 21.4) E.hudShow('tbc', { o: ss(21.4, 21.8, t) });
  }

  ev(0, 'music', { sec: 'horror' }); ev(0, 'wind', { d: 24 });
  for (let s = .2; s < 3.0; s += .62) ev(s, 'step');
  ev(3.5, 'sting'); ev(3.6, 'click');
  ev(6.9, 'mumble', { d: 1.8 });
  ev(9.0, 'door');
  for (let s = 9.1; s < 11.1; s += .62) ev(s, 'step');
  ev(10.3, 'blip');
  for (const s of [11.5, 12.4, 13.3, 14.2, 15.1]) ev(s, 'creak');
  for (const s of [11.9, 12.27, 12.8, 13.05]) ev(s, 'click');
  ev(12.3, 'whoosh');
  ev(14.2, 'cloth'); ev(14.25, 'blip');
  ev(SLAM, 'thud'); ev(SLAM, 'door'); ev(SLAM, 'music', { sec: 'stop' });
  ev(16.2, 'music', { sec: 'horror' }); ev(16.2, 'whisper', { d: 1.7 });
  for (let s = 16.0; s < 18; s += .55) ev(s, 'heart');
  ev(18.0, 'whoosh'); ev(18.3, 'sting');
  for (const s of [18.3, 18.5, 18.7, 18.9]) ev(s, 'click');
  ev(19.0, 'thud'); ev(19.0, 'music', { sec: 'stop' }); ev(19.8, 'click');
  return { DUR, EV, render };
}
