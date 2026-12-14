// «مهمة: جيب خبز» — لو حياتك لعبة PS2، الحلقة 1
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back, easeOut } = E;
  const PI = Math.PI;
  const DUR = 21;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  E.hudAdd('dlgMom1', '<div class="name">الإم</div>قوووم جيب خبز!<div class="tri"></div>', '', 'الإم قوووم جيب خبز!').className = 'panel dlg';
  E.hudAdd('mission', '<div class="hd">★ مهمة جديدة ★</div><div class="bd">جيب خبز من الفرن</div>', '', 'مهمة جديدة جيب خبز من الفرن').className = 'panel mission';
  E.hudAdd('bar', '<div>الطاقة <span style="color:#ff7b6b">12%</span></div><div class="track"><div class="fill" style="width:12%"></div></div>', '', 'الطاقة 12%').className = 'panel bar';
  E.hudAdd('goal', '<div class="hd">الهدف</div><div>10 أرغفة خبز</div><div class="hd" style="margin-top:6px">المكافأة</div><div>ولا إشي</div>', '', 'الهدف 10 أرغفة خبز المكافأة ولا إشي').className = 'panel goal';
  const load = E.hudAdd('loading', `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;background:#000"></div>
    <div style="position:absolute;right:80px;bottom:330px;font-size:54px;color:#ddd">جاري التحميل…</div>
    <div class="disc" style="position:absolute;left:90px;bottom:320px;width:90px;height:90px;border-radius:50%;
      background:conic-gradient(#2a6cff,#9ad1ff,#2a6cff,#0c2a6e,#2a6cff);box-shadow:0 0 0 6px #111"></div>
    <div style="position:absolute;left:80px;right:80px;top:820px;font-size:48px;color:#9aa;text-align:center">نصيحة: الخبز السخن بيخلص بسرعة</div>`,
    'left:0;top:0;width:1080px;height:1920px', 'جاري التحميل نصيحة الخبز السخن بيخلص بسرعة');
  load.dataset.pass = '1';
  E.hudAdd('alert', `<div style="font-size:300px;color:#ff3b2f;line-height:1">!</div><div style="font-size:110px;color:#fff">ظهر عدو!</div>`,
    'top:250px', 'ظهر عدو!').className = 'big';
  E.hudAdd('side', `<div style="color:#f5d777;font-size:46px">محادثة جانبية</div>
    <div style="font-size:64px">ما بتنعمل Skip</div>
    <div class="skip" style="position:absolute;left:40px;bottom:30px;font-size:44px;color:#777;background:#222;padding:4px 20px;border-radius:8px;border:3px solid #555">
    <span style="text-decoration:line-through">تخطّي ▶▶</span> 🔒</div>`, 'left:60px;width:960px;top:1020px;box-sizing:border-box;padding:28px 44px 40px;text-shadow:3px 3px 0 #000', 'محادثة جانبية ما بتنعمل Skip').className = 'panel';
  E.hudAdd('queue', `<div class="panel" style="display:inline-block;padding:18px 50px 22px">
    <div style="font-size:46px;color:#f5d777">الدور</div><div style="font-size:110px;line-height:1.05">47 شخص</div></div>`,
    'top:220px', 'الدور 47 شخص').className = 'big';
  const clock = E.hudAdd('clock', '<span class="ps2p" style="font-size:40px">07:02</span>', 'left:60px;top:130px;padding:14px 24px', '07:02');
  clock.className = 'panel'; clock.dataset.pass = '1';
  E.hudAdd('dlgMom2', '<div class="name">الإم</div>ليش جبت 10؟ قلتلك 20!<div class="tri"></div>', '', 'الإم ليش جبت 10؟ قلتلك 20!').className = 'panel dlg';
  E.hudAdd('fail', `<div class="ps2p" style="font-size:86px;color:#ff2a22;line-height:1.3;text-shadow:6px 6px 0 #000">MISSION<br>FAILED</div>
    <div style="font-size:120px;margin-top:20px">فشلت المهمة</div>`, 'top:640px', 'MISSION FAILED فشلت المهمة').className = 'big';

  // ---------------- people ----------------
  const guyOpts = { shirt: 0x7d8c9c, shortSleeve: true, pants: 0x34466e, hair: 0x1a120c, hairStyle: 'messy', skin: 0xc8946c };

  // ================= BEDROOM =================
  const bed = E.newScene(0x1b2433, 5, 16);
  E.lights(bed, { sky: 0xcdd6ff, ground: 0x5a4636, hemi: .62, sun: 0xffdcaa, sunI: .95, dir: [-3, 2.5, 1.5] });
  bed.add(plane(7, 7, mat(0, { map: E.tileTex('#c7b493', '#b7a27f', 4, 3, [5, 5]) }), 0, 0, 0, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0x86ae9f, 14, 4, 64, [3, 2]) });
  bed.add(plane(7, 3, wallM, 0, 1.5, -1.3));
  bed.add(plane(7, 3, wallM, -1.25, 1.5, 0, 0, PI / 2));
  // window on the left wall
  bed.add(plane(.8, .95, glow(0xfff0c8), -1.24, 1.55, .35, 0, PI / 2));
  const wood = mat(0x6b4a32);
  for (const [y, h] of [[1.07, .06], [2.03, .06]]) bed.add(box(.06, h, .9, wood, -1.22, y, .35));
  bed.add(box(.06, .06, .95, wood, -1.21, 1.55, .35), box(.06, 1.0, .06, wood, -1.21, 1.55, .35));
  // sun patch on the floor
  const patch = plane(.9, 1.1, new THREE.MeshBasicMaterial({ color: 0xffe9b8, transparent: true, opacity: .25 }), -.4, .005, .6, -PI / 2);
  bed.add(patch);
  // bed
  bed.add(box(1.0, .3, 2.1, wood, -.65, .15, 0), box(1.0, .85, .08, wood, -.65, .42, -1.06));
  bed.add(box(.94, .16, 2.0, mat(0xe6dfd0), -.65, .38, 0));
  bed.add(box(.6, .12, .34, mat(0xf2efe6), -.65, .52, -.82));
  const blanket = box(.98, .1, 1.25, mat(0, { map: E.plaidTex('#2f4f86', '#d7c27a', '#16274a') }), -.65, .6, .33);
  bed.add(blanket);
  // nightstand + clock
  bed.add(box(.42, .46, .38, wood, .12, .23, -1.05), box(.2, .1, .08, mat(0x222222), .12, .51, -1.0), box(.15, .05, .01, glow(0xff3020), .12, .51, -.955));
  // poster: an invented sunset over hills
  bed.add(plane(.62, .82, mat(0, { map: E.canvasTex(64, 84, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff9a4a'); gr.addColorStop(.6, '#7a2d6b'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffd35a'; g.beginPath(); g.arc(32, 46, 12, 0, 7); g.fill();
    g.fillStyle = '#2a1636'; g.beginPath(); g.moveTo(0, 84); g.lineTo(0, 56); g.lineTo(20, 44); g.lineTo(40, 60); g.lineTo(64, 40); g.lineTo(64, 84); g.fill();
  }) }), .75, 1.62, -1.29));
  bed.add(box(.66, .86, .02, mat(0x222222), .75, 1.62, -1.3));
  bed.add(box(1.4, .01, .9, mat(0x8a3a32), .2, .005, .6)); // rug
  const guyB = E.makePerson(guyOpts);
  const pivot = new THREE.Group(); pivot.add(guyB.root); bed.add(pivot);
  const camB = E.camera(48);

  const LIE = { hy: 0, laF: 0, raF: 0, llF: 0, rlF: 0, lk: 0, rk: 0, nx: -.15 };
  const SIT = { hy: -.4, tx: .12, laF: .25, raF: .25, leF: .2, reF: .2, llF: 1.57, rlF: 1.57, lk: 0, rk: 0, nx: .1 };
  const SITEDGE = { ...SIT, lk: 1.5, rk: 1.5, tx: .2, nx: .25 };
  const CROUCH = { hy: -.33, tx: .55, laF: .5, raF: .5, leF: .3, reF: .3, llF: 1.3, rlF: 1.3, lk: 1.25, rk: 1.25, nx: -.1 };
  const STAND = { hy: 0, tx: .22, nx: .35, laF: .05, raF: .05, leF: .1, reF: .1 };

  function bedroom(t) {
    let p, piv;
    if (t < 3.4) {
      const flinch = ss(.45, .6, t) * (1 - ss(.9, 1.6, t));
      p = { ...LIE, tx: Math.sin(t * 2.2) * .02, nx: -.15 - flinch * .35, blink: t < .55 };
      piv = { pos: [-.65, .58, -.05], rx: -PI / 2, ry: 0 };
    } else if (t < 4.6) {
      const k = ss(3.4, 4.5, t);
      p = E.lerpPose(LIE, SIT, k); piv = { pos: [-.65, .58, -.05], rx: lerp(-PI / 2, 0, k), ry: 0 };
    } else if (t < 5.6) {
      const k = ss(4.6, 5.5, t);
      p = E.lerpPose(SIT, SITEDGE, k); piv = { pos: [lerp(-.65, -.32, k), .58, lerp(-.05, .1, k)], rx: 0, ry: lerp(0, PI / 2, k) };
    } else if (t < 6.5) {
      const a = ss(5.6, 5.95, t), b = ss(5.95, 6.45, t);
      p = b > 0 ? E.lerpPose(CROUCH, STAND, b) : E.lerpPose(SITEDGE, CROUCH, a);
      const hipsY = lerp(.58, .9, b);
      piv = { pos: [lerp(-.32, .02, b), hipsY, .1], rx: 0, ry: PI / 2 - b * 1.0 };
    } else {
      const y = ss(6.55, 6.85, t) * (1 - ss(6.95, 7.2, t));
      p = { ...STAND, laF: lerp(.05, 2.7, y), raF: lerp(.05, 2.7, y), leF: lerp(.1, .4, y), reF: lerp(.1, .4, y), nx: lerp(.35, -.15, y), mouth: y * .9, blink: y > .5, tx: lerp(.22, -.05, y) };
      piv = { pos: [.02, .9, .1], rx: 0, ry: PI / 2 - 1.0 };
    }
    guyB.setPose(p);
    guyB.root.position.y = -(1 + (p.hy || 0)) * .9;
    pivot.position.set(...piv.pos); pivot.rotation.set(piv.rx, piv.ry, 0, 'YXZ');
    // blanket slides off as he turns
    const bk = ss(4.7, 5.4, t);
    blanket.position.set(-.65 + bk * .45, .6 - bk * .3, .33 + bk * .1); blanket.rotation.z = -bk * .5;

    if (t < 3.4) {
      const c = key([{ t: 0, p: [.25, 1.6, -.05], l: [-.62, .58, -.62] }, { t: 3.4, p: [.02, 1.38, -.3], l: [-.64, .6, -.68] }], t);
      E.setCam(camB, c.p, c.l, 48);
    } else {
      const c = key([{ t: 3.4, p: [1.25, 1.45, 1.95], l: [-.35, .75, -.25] }, { t: 5.8, p: [1.15, 1.4, 1.85], l: [-.25, .8, -.15] },
        { t: 6.6, p: [1.05, 1.5, 1.75], l: [-.05, 1.25, -.05] }, { t: 7.2, p: [.95, 1.5, 1.6], l: [.0, 1.3, .0] }], t);
      E.setCam(camB, c.p, c.l, 50);
    }
    E.draw(bed, camB, { flash: t < .08 ? .6 * (1 - t / .08) : 0 });

    if (t < 3.4) {
      const o1 = ss(.15, .3, t) * (1 - ss(3.2, 3.4, t));
      E.hudShow('dlgMom1', { o: o1, ty: (1 - ss(.15, .3, t)) * 30 });
      if (t > .95) E.hudShow('mission', { o: 1 - ss(3.2, 3.4, t), s: back(ss(.95, 1.25, t)) * .99 + .01 });
    } else {
      const bo = ss(3.75, 3.95, t);
      E.hudShow('bar', { o: bo * (Math.sin(t * 9) > -.3 ? 1 : .55) });
      E.hudShow('goal', { o: ss(4.15, 4.35, t), tx: (1 - ss(4.15, 4.35, t)) * 60 });
    }
  }

  // ================= STREET =================
  const st = E.newScene(0xa8c8e0, 9, 34);
  E.lights(st, { sky: 0xe4efff, ground: 0x8a7b62, hemi: .8, sun: 0xfff0d2, sunI: .85, dir: [4, 8, 5] });
  st.add(plane(4, 60, mat(0, { map: E.noiseTex(0x4a4a4c, 16, 7, 64, [2, 30]) }), 0, 0, -10, -PI / 2));
  const curbM = mat(0, { map: E.tileTex('#bdb6a8', '#aca596', 2, 8, [1, 20]) });
  st.add(box(1.6, .12, 60, curbM, -2.8, .06, -10), box(1.6, .12, 60, curbM, 2.8, .06, -10));
  const stone = [0xd9ccb0, 0xcfc0a0, 0xe3d8c2, 0xc7b995];
  const rS = E.mulberry(11);
  function house(x, z, w, h, d, side) {
    const g = new THREE.Group();
    const c = stone[(rS() * stone.length) | 0];
    g.add(box(w, h, d, mat(0, { map: E.noiseTex(c, 22, (rS() * 99) | 0, 64, [w, h]) }), 0, h / 2, 0));
    const fx = -side * (w / 2 + .01);
    for (let fy = 1.6; fy < h - .5; fy += 1.6) for (let fz = -d / 2 + .7; fz < d / 2 - .4; fz += 1.3) {
      g.add(box(.04, .8, .55, mat(0x2a3a44), fx, fy, fz));
      g.add(box(.05, .82, .12, mat(0x3f6b55), fx, fy, fz - .33), box(.05, .82, .12, mat(0x3f6b55), fx, fy, fz + .33));
    }
    g.add(cyl(.35, .35, .55, mat(0x222222), 8, -side * .3, h + .28, 0)); // water tank
    g.add(box(w + .05, .08, d + .05, mat(0xbfb193), 0, h, 0));
    g.position.set(x, 0, z); st.add(g); return g;
  }
  for (let i = 0; i < 9; i++) {
    const zz = 6 - i * 4.2;
    house(-5.2, zz, 3, 3 + ((rS() * 3) | 0) * 1.2, 3.8, -1);
    house(5.2, zz, 3, 3 + ((rS() * 3) | 0) * 1.2, 3.8, 1);
  }
  // neighbour's door
  st.add(box(.06, 2.0, 1.0, mat(0x6a3d22), 3.68, 1.0, -1.6));
  // poles and wires
  for (let i = 0; i < 5; i++) {
    const z = 4 - i * 8; st.add(cyl(.07, .09, 6.5, mat(0x5b4a3a), 6, 2.2, 3.25, z));
    st.add(box(1.0, .08, .08, mat(0x5b4a3a), 2.2, 6.2, z));
  }
  const wireM = new THREE.LineBasicMaterial({ color: 0x222222 });
  for (const dx of [-.4, .4]) {
    const pts = []; for (let z = 4; z >= -28; z -= .5) { const u = ((4 - z) % 8) / 8; pts.push(new THREE.Vector3(2.2 + dx, 6.15 - Math.sin(u * PI) * .45, z)); }
    st.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireM));
  }
  st.add(box(1.7, .75, 3.8, mat(0x8a1f1f), -1.95, .55, -9), box(1.5, .55, 1.9, mat(0x2a3540), -1.95, 1.2, -9.3)); for (const [wx, wz] of [[-1.1, -7.8], [-2.8, -7.8], [-1.1, -10.2], [-2.8, -10.2]]) { const w = cyl(.3, .3, .2, mat(0x151515), 8, wx, .3, wz); w.rotation.z = PI / 2; st.add(w); } // parked car
  const guyS = E.makePerson(guyOpts); st.add(guyS.root);
  const nb = E.makePerson({ shirt: 0xd6d0bf, vest: 0x6b4f37, pants: 0x4a4038, hairStyle: 'cap', capColor: 0x3c3a3a, hair: 0x9a958c, mustache: 0xbab4a8, skin: 0xb98a63, cane: true, belly: true });
  st.add(nb.root);
  const camS = E.camera(46);

  function street(t) {
    // guy walks toward camera then stops
    const walkEnd = 8.45;
    const z = t < walkEnd ? lerp(-4.0, -2.45, (t - 7.2) / (walkEnd - 7.2)) : -2.45;
    const ph = (t - 7.2) * PI * 2 * .95;
    const stopK = ss(8.3, 8.7, t);
    let gp = E.lerpPose(E.walkPose(ph, 1), { tx: .1, laF: .05, raF: .05, leF: .1, reF: .1 }, stopK);
    // slump + look to camera at the end
    const sl = ss(9.6, 10.1, t), look = ss(10.45, 10.75, t);
    gp = E.lerpPose(gp, { tx: .3, nx: .3, laF: 0, raF: 0, leF: 0, reF: 0 }, sl);
    const atN = ss(8.5, 8.8, t);
    gp.ny = lerp(atN * .9, .15, look); gp.nx = (gp.nx || 0) - look * .2;
    gp.blink = Math.abs(t - 9.2) < .06;
    guyS.setPose(gp); guyS.root.position.set(-.1, 0, z);
    // neighbour steps out of his door and blocks the way
    const nk = ss(7.95, 8.6, t);
    const nx_ = lerp(3.3, .72, nk), nz = lerp(-1.6, -2.4, nk);
    const nwalk = nk > 0 && nk < 1 ? E.walkPose((t - 7.95) * PI * 2.2, .8) : {};
    const talking = t > 8.9;
    const gest = talking ? Math.sin((t - 8.9) * 5) : 0;
    const np = { ...nwalk, tx: .12, raF: talking ? .9 + gest * .35 : (nwalk.raF || .2), reF: talking ? 1.1 : .3, laF: talking ? .6 + Math.sin((t - 8.9) * 3.3) * .3 : (nwalk.laF || 0), leF: .5, mouth: E.talkMouth(t, talking), nx: -.05 };
    nb.setPose(np); nb.root.position.set(nx_, 0, nz);
    nb.root.rotation.y = -PI / 2 - .25 * ss(8.5, 8.9, t);
    guyS.root.rotation.y = 0;

    const c = key([{ t: 7.2, p: [1.0, 1.65, 1.6], l: [-.1, 1.1, -4.0], f: 46 }, { t: 8.45, p: [.95, 1.6, .55], l: [.25, 1.15, -2.4], f: 46 },
      { t: 9.4, p: [.75, 1.52, -.15], l: [.3, 1.2, -2.4], f: 44 }, { t: 11.4, p: [.55, 1.48, -.6], l: [.28, 1.25, -2.4], f: 42 }], t);
    E.setCam(camS, c.p, c.l, c.f);
    const shake = t > 8.05 && t < 8.35 ? Math.sin(t * 90) * .03 : 0;
    camS.position.x += shake;
    E.draw(st, camS, { fade: t < 7.85 ? 1 : 0, flash: t > 8.05 && t < 8.2 ? .5 : 0 });

    if (t < 7.85) { E.hudShow('loading'); const d = document.querySelector('.disc'); if (d) d.style.transform = `rotate(${(t - 7.2) * 720}deg)`; }
    if (t > 8.05 && t < 10.0) E.hudShow('alert', { o: 1 - ss(9.8, 10.0, t), s: back(ss(8.05, 8.3, t)) * .99 + .01 });
    if (t > 9.25) {
      E.hudShow('side', { o: ss(9.25, 9.45, t) * (1 - ss(11.2, 11.4, t)) });
      const sk = document.querySelector('.skip'); if (sk) sk.style.transform = t > 10.2 && t < 10.6 ? `translateX(${Math.sin(t * 80) * 8}px)` : '';
    }
  }

  // ================= BAKERY QUEUE =================
  const bk = E.newScene(0xb9d2e6, 10, 32);
  E.lights(bk, { sky: 0xe8f1ff, ground: 0x8a7b62, hemi: .8, sun: 0xfff0d2, sunI: .85, dir: [5, 8, 6] });
  bk.add(plane(40, 20, mat(0, { map: E.tileTex('#c2baa8', '#b4ac9a', 2, 9, [20, 10]) }), 4, 0, 0, -PI / 2));
  // bakery
  const bkw = mat(0, { map: E.noiseTex(0xe6dcc4, 18, 21, 64, [3, 2]) });
  bk.add(box(3.4, 3.6, 3, bkw, -3.4, 1.8, -1.2));
  bk.add(box(2.0, .75, .08, mat(0, { map: E.signTex('فرن الحارة', { w: 256, h: 96, size: 58 }) }), -3.3, 3.0, .32));
  bk.add(box(1.5, 1.0, .05, glow(0xffc77a), -3.0, 1.45, .3));
  bk.add(box(1.7, .1, .4, mat(0x7a5232), -3.0, .9, .45));
  const breadM = mat(0xd9a05a);
  for (let i = 0; i < 6; i++) bk.add(cyl(.13, .13, .03, breadM, 8, -3.55 + i * .22, .97, .45));
  for (let i = 0; i < 7; i++) bk.add(box(.9 + (i % 3) * .3, 3 + (i % 4) * .8, 2, mat(0, { map: E.noiseTex(stone[i % 4], 20, 40 + i, 64, [2, 3]) }), 1 + i * 2.1, 1.6 + (i % 4) * .4, -3.2));
  const rQ = E.mulberry(5);
  const shirts = [0x8e3b3b, 0x3b6e8e, 0x5d7a3a, 0xc9a24a, 0x6a4a7e, 0x2f2f2f, 0xd7d2c4, 0x4a6b6b, 0x9a6a3a];
  const queue = [];
  for (let i = 0; i < 9; i++) {
    const woman = rQ() < .35;
    const p = E.makePerson({ shirt: shirts[i], pants: woman ? 0x2a2a3a : [0x2b3140, 0x3a3226, 0x23262c][i % 3], hairStyle: woman ? 'scarf' : ['short', 'cap', 'bald', 'short'][(rQ() * 4) | 0],
      scarf: [0x2b3a5a, 0x6b2f45, 0x4a4a4a, 0x8a6a4a][(rQ() * 4) | 0], skirt: woman ? 0x3a3550 : 0, skin: [0xc8946c, 0xb5835c, 0xd2a07a][(rQ() * 3) | 0],
      mustache: !woman && rQ() < .4 ? 0x241a12 : 0, belly: rQ() < .3, scale: .86 + rQ() * .08 });
    p.root.position.set(-1.9 + i * .62, 0, .75 + (rQ() - .5) * .12); p.root.rotation.y = -PI / 2 + (rQ() - .5) * .25;
    p.ph = rQ() * 6; bk.add(p.root); queue.push(p);
  }
  const guyQ = E.makePerson(guyOpts); guyQ.root.position.set(-1.9 + 9 * .62 + .1, 0, .78); guyQ.root.rotation.y = -PI / 2; bk.add(guyQ.root);
  const camQ = E.camera(42);

  function bakery(t) {
    const lt = t - 11.4;
    queue.forEach((p, i) => p.setPose({ tx: .05, nx: Math.sin(lt * .8 + p.ph) * .06, ny: Math.sin(lt * .5 + p.ph) * .15, laF: .05, raF: .05, hry: Math.sin(lt * 1.1 + p.ph) * .03, blink: ((lt + p.ph) % 3.1) < .08 }));
    const slump = ss(13.0, 13.5, t);
    const lookC = ss(14.3, 14.6, t);
    guyQ.setPose({ tx: .1 + slump * .3, nx: .15 + slump * .25 - lookC * .3, ny: lookC * 1.35, laF: 0, raF: 0, hy: -slump * .02 });
    const c = key([{ t: 11.4, p: [-1.3, 2.1, 3.3], l: [-3.3, 2.35, .3], f: 42 }, { t: 12.3, p: [.2, 1.95, 2.8], l: [-2.6, 1.5, .5], f: 42 },
      { t: 13.9, p: [6.7, 1.75, 2.3], l: [-1.5, 1.2, .6], f: 42 }, { t: 15.4, p: [5.5, 1.62, 2.6], l: [3.85, 1.3, .78], f: 38 }], t);
    E.setCam(camQ, c.p, c.l, c.f ?? 42);
    E.draw(bk, camQ);
    E.hudShow('queue', { o: ss(11.85, 12.05, t) * (1 - ss(15.2, 15.4, t)), s: back(ss(11.85, 12.1, t)) * .99 + .01 });
    const mins = 2 + Math.floor(clamp((t - 12.0) / 3.3) * 39);
    clock.firstChild.textContent = `07:${String(mins).padStart(2, '0')}`;
    E.hudShow('clock', { o: ss(12.0, 12.2, t) * (1 - ss(15.2, 15.4, t)) });
  }

  // ================= KITCHEN =================
  const kt = E.newScene(0x2a2a30, 6, 18);
  E.lights(kt, { sky: 0xfff6e8, ground: 0x6a5a48, hemi: .78, sun: 0xfff0d0, sunI: .7, dir: [1, 4, 3] });
  kt.add(plane(8, 8, mat(0, { map: E.tileTex('#d9d4c8', '#9fb3bd', 4, 12, [6, 6]) }), 0, 0, 0, -PI / 2));
  const tileW = mat(0, { map: E.tileTex('#e9eef0', '#d3e2ea', 4, 13, [6, 3]) });
  kt.add(plane(8, 3, tileW, 0, 1.5, -1.3), plane(8, 3, tileW, -1.7, 1.5, 0, 0, PI / 2));
  const cab = mat(0x8a6a4a);
  kt.add(box(2.6, .9, .6, cab, .35, .45, -.98), box(2.7, .05, .65, mat(0x5a5a5e), .35, .92, -.97));
  kt.add(box(2.6, .7, .35, cab, .35, 2.05, -1.1));
  kt.add(box(.75, 1.8, .7, mat(0xe8e8e2), -1.25, .9, -.9), box(.03, .5, .03, mat(0x999999), -.92, 1.2, -.54));
  kt.add(box(.9, .75, .03, glow(0xfff2cc), .55, 1.5, -1.29));
  kt.add(cyl(.12, .1, .16, mat(0x3a3a3a), 8, -.2, 1.02, -.95), box(.35, .03, .25, mat(0x7a4a2a), .9, .95, -.95));
  const mom = E.makePerson({ shirt: 0x4b5c7a, skirt: 0x3d4a66, pants: 0x3d4a66, hairStyle: 'scarf', scarf: 0x6b2f45, skin: 0xc28b63, scale: .85 });
  mom.root.position.set(.55, 0, -.3); mom.root.rotation.y = -PI / 4; kt.add(mom.root);
  const guyK = E.makePerson(guyOpts); guyK.root.position.set(-.35, 0, .55); guyK.root.rotation.y = 3 * PI / 4; kt.add(guyK.root);
  const bag = new THREE.Group();
  bag.add(box(.26, .32, .16, mat(0xc9a46a), 0, -.16, 0));
  for (let i = 0; i < 3; i++) { const b = cyl(.1, .1, .02, breadM, 8, (i - 1) * .05, .02 + i * .01, 0); b.rotation.x = PI / 2 - .2; bag.add(b); }
  kt.add(bag);
  const camK = E.camera(44);
  const tmpV = new THREE.Vector3();

  function kitchen(t) {
    const freeze = t > 18.55;
    const tt = freeze ? 18.55 : t;
    const give = ss(15.55, 16.0, tt), take = ss(15.85, 16.15, tt);
    const peek = ss(16.15, 16.6, tt) * (1 - ss(17.0, 17.3, tt));
    const angry = ss(16.95, 17.25, tt);
    const talk = tt > 17.0;
    guyK.setPose({ tx: .05, raF: lerp(.1, 1.2, give) * (1 - ss(16.1, 16.5, tt)), reF: .3, nx: .1, browUp: angry * .5, blink: Math.abs(tt - 16.8) < .05 });
    mom.root.rotation.y = -PI / 4 + angry * .75;
    mom.setPose({ tx: .08 + peek * .35, nx: peek * .6 - angry * .1, laF: lerp(.1, 1.0, take) - angry * .3, leF: lerp(.2, .9, take),
      raF: angry * (1.5 + Math.sin(tt * 6) * .15), reF: angry * .4, brow: angry, mouth: E.talkMouth(tt, talk) * .9 });
    // bag: in his hand, then hers
    const hand = take > .5 ? mom.L.el : guyK.R.el;
    hand.add(bag); bag.position.set(0, -.36, .02); bag.rotation.set(0, 0, 0);

    const c = key([{ t: 15.4, p: [1.9, 1.75, 3.0], l: [.05, 1.15, .1] }, { t: 16.9, p: [1.75, 1.7, 2.75], l: [.15, 1.2, .0] }, { t: 18.55, p: [1.45, 1.6, 2.0], l: [.45, 1.35, -.25] }], tt);
    E.setCam(camK, c.p, c.l, 46);
    if (freeze) { const z = easeOut(ss(18.85, 19.3, t)); camK.position.lerp(tmpV.set(.1, 1.3, -.05), -z * .25); camK.lookAt(.1, 1.3, -.05); }
    const fail = ss(18.85, 19.05, t);
    E.draw(kt, camK, { red: fail * .85, desat: freeze ? .4 : 0, flash: t > 18.85 && t < 18.95 ? .7 : 0 });

    if (t > 16.85 && t < 18.6) E.hudShow('dlgMom2', { o: ss(16.85, 17.0, t), ty: (1 - ss(16.85, 17.0, t)) * 30 });
    if (t > 18.85) E.hudShow('fail', { o: 1, s: lerp(1.6, 1, back(ss(18.85, 19.15, t))) });
  }

  function render(t) {
    if (t < 7.2) bedroom(t);
    else if (t < 11.4) street(t);
    else if (t < 15.4) bakery(t);
    else kitchen(t);
  }

  // ---------------- sound events ----------------
  ev(0, 'music', { sec: 'home' });
  ev(.15, 'shout'); ev(.5, 'creak'); ev(.95, 'mission');
  ev(3.4, 'whoosh'); ev(3.5, 'creak'); ev(3.8, 'blip'); ev(4.15, 'blip'); ev(4.7, 'cloth'); ev(6.4, 'thud'); ev(6.6, 'yawn');
  ev(7.2, 'music', { sec: 'load' }); ev(7.2, 'loading'); ev(7.85, 'music', { sec: 'street' });
  for (let s = 7.85; s < 8.45; s += .53) ev(s, 'step');
  ev(8.0, 'door'); ev(8.05, 'alert'); ev(9.25, 'blip'); ev(8.9, 'mumble', { d: 2.5 }); ev(10.2, 'buzz');
  ev(11.4, 'music', { sec: 'queue' }); ev(11.4, 'whoosh'); ev(11.85, 'blip');
  for (let s = 12.0; s < 15.4; s += .5) ev(s, 'tick');
  ev(15.4, 'music', { sec: 'home' }); ev(15.4, 'whoosh'); ev(15.9, 'bag');
  ev(16.85, 'shout'); ev(18.55, 'music', { sec: 'stop' });
  ev(18.85, 'fail');
  return { DUR, EV, render };
}
