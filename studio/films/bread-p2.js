// «مهمة: رجّع صحن الجيران» — لو حياتك لعبة PS2، الحلقة 2
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back, easeOut } = E;
  const PI = Math.PI;
  const DUR = 21;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  E.hudAdd('dlgMom1', '<div class="name">الإم</div>رجّع الصحن لأم محمد… وإوعك ترجّعه فاضي!<div class="tri"></div>', '', 'الإم رجّع الصحن لأم محمد… وإوعك ترجّعه فاضي!').className = 'panel dlg';
  E.hudAdd('mission', '<div class="hd">★ مهمة جديدة ★</div><div class="bd">رجّع صحن الجيران</div>', '', 'مهمة جديدة رجّع صحن الجيران').className = 'panel mission';
  const load = E.hudAdd('loading', `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;background:#000"></div>
    <div style="position:absolute;right:80px;bottom:330px;font-size:54px;color:#ddd">جاري التحميل…</div>
    <div class="disc" style="position:absolute;left:90px;bottom:320px;width:90px;height:90px;border-radius:50%;
      background:conic-gradient(#2a6cff,#9ad1ff,#2a6cff,#0c2a6e,#2a6cff);box-shadow:0 0 0 6px #111"></div>
    <div style="position:absolute;left:80px;right:80px;top:820px;font-size:48px;color:#9aa;text-align:center">نصيحة: الصحن عمره ما برجع فاضي</div>`,
    'left:0;top:0;width:1080px;height:1920px', 'جاري التحميل نصيحة الصحن عمره ما برجع فاضي');
  load.dataset.pass = '1';
  E.hudAdd('goal', '<div class="hd">الهدف</div><div>رجّع الصحن ✔</div>', '', 'الهدف رجّع الصحن').className = 'panel goal';
  E.hudAdd('dlgUm', '<div class="name">أم محمد</div>تسلم إيدين إمك! خد… رجّعلها هاد<div class="tri"></div>', '', 'أم محمد تسلم إيدين إمك! خد… رجّعلها هاد').className = 'panel dlg';
  E.hudAdd('dlgMom2', '<div class="name">الإم</div>عيب! رجّعلها الصحن مليان<div class="tri"></div>', '', 'الإم عيب! رجّعلها الصحن مليان').className = 'panel dlg';
  E.hudAdd('mission2', '<div class="hd">★ مهمة جديدة ★</div><div class="bd">رجّع صحن الجيران<br><span style="font-size:56px;color:#f5d777">(مرة تانية)</span></div>', '', 'مهمة جديدة رجّع صحن الجيران مرة تانية').className = 'panel mission';
  const round = E.hudAdd('round', `<div class="panel" style="display:inline-block;padding:18px 50px 22px">
    <div style="font-size:46px;color:#f5d777">الجولة</div><div class="n" style="font-size:120px;line-height:1.05">3</div></div>`, 'top:220px', 'الجولة');
  round.className = 'big'; round.dataset.pass = '1';
  E.hudAdd('loop', `<div class="ps2p" style="direction:ltr;font-size:80px;color:#ff2a22;line-height:1.3;text-shadow:6px 6px 0 #000">ERROR:<br>LOOP</div>
    <div style="font-size:92px;margin-top:24px;line-height:1.2;text-shadow:5px 5px 0 #000">الصحن صارله<br>3 سنين رايح جاي</div>`, 'top:560px', 'ERROR LOOP الصحن صارله 3 سنين رايح جاي').className = 'big';

  const guyOpts = { shirt: 0x7d8c9c, shortSleeve: true, pants: 0x34466e, hair: 0x1a120c, hairStyle: 'messy', skin: 0xc8946c };
  const breadM = mat(0xd9a05a);
  // the plate: food on it changes every round
  const foods = [0xc9862e, 0x6a8a2a, 0xe8d6a8, 0x8a3a22, 0xd8b04a, 0xb85a2a, 0xf0e0c0];
  function makePlate() {
    const g = new THREE.Group();
    g.add(cyl(.17, .13, .025, mat(0xf2f2ee), 12));
    const fm = mat(foods[0], { noCache: true });
    const mound = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 4, 0, PI * 2, 0, PI / 2), fm); mound.scale.y = .6; mound.position.y = .012; g.add(mound);
    g.fm = fm; return g;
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
  const um = E.makePerson({ shirt: 0x5a3a5a, skirt: 0x3a2a3a, pants: 0x3a2a3a, hairStyle: 'scarf', scarf: 0xd8d2c4, skin: 0xc28b63, scale: .84 });
  st.add(um.root);
  const doorG = new THREE.Group(); doorG.position.set(3.7, 0, -1.1); st.add(doorG);
  doorG.add(box(.06, 2.0, 1.0, mat(0x6a3d22), 0, 1.0, -.5));
  st.add(box(.02, 2.0, 1.0, mat(0x0c0a08), 3.72, 1.0, -1.6));
  const camS = E.camera(46);
  const plateS = makePlate(); st.add(plateS);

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
  const plateK = makePlate(); kt.add(plateK);
  const camK = E.camera(44);

  // round r: food colour
  const setFood = (pl, r) => pl.fm.color.set(foods[r % foods.length]);

  // ---- kitchen beat: mom gives (give=true) or receives the plate ----
  function kitchen(t, t0, mode, r, cam) {
    const lt = t - t0;
    const xfer = ss(.6, 1.1, lt);
    const angry = mode === 'scold' ? ss(1.2, 1.5, lt) : 0;
    // who holds the plate: 'give' → mom then guy; 'take' → guy then mom then guy
    let inMom;
    if (mode === 'give') inMom = xfer < .5;
    else inMom = lt > 1.0 && lt < 2.6;
    const momReach = mode === 'give' ? (1 - ss(1.1, 1.6, lt)) * .9 + .3 : ss(.6, 1.0, lt) * (1 - ss(2.6, 3.0, lt)) * .8 + .25;
    const guyReach = mode === 'give' ? ss(.6, 1.0, lt) * .9 + .2 : (lt < 1.0 || lt > 2.6 ? .95 : .2);
    mom.root.rotation.y = -PI / 4 + angry * .6;
    mom.setPose({ tx: .08, nx: .05, laF: momReach, leF: .9, raF: angry * (1.5 + Math.sin(t * 6) * .15), reF: angry * .4, brow: angry, mouth: E.talkMouth(t, mode === 'give' ? lt < 3 : angry > .2) * .9 });
    guyK.setPose({ tx: .05, raF: guyReach, reF: .9, nx: .1, browUp: angry * .7, blink: (t % 2.9) < .06 });
    const hand = inMom ? mom.L.el : guyK.R.el;
    hand.add(plateK); plateK.position.set(0, -.36, .1); plateK.rotation.set(PI / 2, 0, 0);
    if (!inMom) plateK.rotation.set(PI / 2 - .2, 0, 0);
    setFood(plateK, mode === 'take' && lt > 1.8 ? r + 1 : r);
    const c = cam || key([{ t: 0, p: [1.9, 1.75, 3.0], l: [.05, 1.15, .1] }, { t: 3, p: [1.6, 1.65, 2.5], l: [.12, 1.2, .0] }], lt);
    E.setCam(camK, c.p, c.l, 46);
    E.draw(kt, camK, cam && cam.fx || {});
  }

  // ---- street beat: walk to the door, swap ----
  function street(t, t0, r, fast) {
    const lt = (t - t0) * (fast ? 2.2 : 1);
    const z = -1.6;
    const x = lerp(.4, 2.85, clamp(lt / 1.6));
    const walking = lt < 1.6;
    const gp = walking ? E.walkPose(lt * PI * 2 * 1.2, 1) : { tx: .05 };
    const handOff = lt > 2.0 && lt < 3.4;
    gp.raF = handOff ? .2 : 1.0; gp.reF = handOff ? .3 : .9;
    if (walking) gp.raF = .95;
    guyS.setPose(gp); guyS.root.position.set(x, 0, z); guyS.root.rotation.y = PI / 2;
    const dOpen = ss(1.4, 1.9, lt);
    doorG.rotation.y = -dOpen * 1.6;
    um.root.visible = dOpen > .3;
    um.root.position.set(lerp(3.9, 3.45, dOpen), 0, z); um.root.rotation.y = -PI / 2;
    const umHas = lt > 2.0 && lt < 3.4;
    um.setPose({ tx: .06, laF: umHas || (lt > 1.8 && lt < 2.0) ? .95 : .2, leF: .8, raF: lt > 2.2 ? .5 + Math.sin(lt * 5) * .3 : .1, reF: .6, mouth: E.talkMouth(t, lt > 2.0), nx: .05 });
    const hand = umHas ? um.L.el : guyS.R.el;
    hand.add(plateS); plateS.position.set(0, -.36, .1); plateS.rotation.set(PI / 2 - .2, 0, 0);
    setFood(plateS, lt > 3.0 ? r + 1 : r);
    const lx = x + .3, dz = lerp(2.6, 2.0, clamp(lt / 4));
    E.setCam(camS, [lx - 1.1, 1.65, dz], [lx, 1.2, -1.6], 44);
    E.draw(st, camS);
  }

  const MONT = [11.6, 12.4, 13.2, 14.0, 14.8, 15.6];
  function render(t) {
    if (t < 3.6) {
      kitchen(t, 0, 'give', 0);
      E.hudShow('dlgMom1', { o: ss(.15, .3, t) * (1 - ss(3.4, 3.6, t)), ty: (1 - ss(.15, .3, t)) * 30 });
      if (t > 1.0) E.hudShow('mission', { o: 1 - ss(3.4, 3.6, t), s: back(ss(1.0, 1.3, t)) * .99 + .01 });
    } else if (t < 4.3) {
      kitchen(3.6, 0, 'give', 0);
      E.hudShow('loading'); const d = document.querySelector('.disc'); if (d) d.style.transform = `rotate(${(t - 3.6) * 720}deg)`;
    } else if (t < 8.4) {
      street(t, 4.3, 0, false);
      if (t > 4.5 && t < 6.2) E.hudShow('goal', { o: ss(4.5, 4.7, t) * (1 - ss(6.0, 6.2, t)), tx: (1 - ss(4.5, 4.7, t)) * 60 });
      if (t > 6.3) E.hudShow('dlgUm', { o: ss(6.3, 6.45, t) * (1 - ss(8.2, 8.4, t)) });
    } else if (t < 11.6) {
      kitchen(t, 8.4, 'scold', 1);
      if (t > 9.6 && t < 11.6) E.hudShow('dlgMom2', { o: ss(9.6, 9.75, t) * (1 - ss(11.4, 11.6, t)) });
    } else if (t < 16.4) {
      const i = MONT.findIndex((m, k) => t >= m && t < (MONT[k + 1] ?? 16.4));
      const r = 2 + i;
      if (i % 2 === 0) street(t, MONT[i] + .3, r, true);
      else kitchen(t, MONT[i] - .4, 'take', r);
      if (t < 13.6) E.hudShow('mission2', { o: 1 - ss(13.4, 13.6, t), s: back(ss(11.6, 11.9, t)) * .99 + .01 });
      else {
        const n = [3, 3, 9, 17, 31, 47][i];
        round.querySelector('.n').textContent = String(n);
        E.hudShow('round', { o: 1, s: 1 + (t - MONT[i] < .12 ? .15 : 0) });
      }
    } else {
      const freeze = 17.0;
      const tt = Math.min(t, freeze);
      street(tt, 13.3, 7, false);
      const z = easeOut(ss(16.9, 17.4, t));
      if (t > freeze) { camS.fov = 44 - z * 14; camS.updateProjectionMatrix(); camS.lookAt(3.15, 1.35, -1.6); }
      E.draw(st, camS, { red: ss(16.9, 17.1, t) * .8, desat: t > freeze ? .4 : 0, flash: t > 16.9 && t < 17.0 ? .7 : 0 });
      if (t > 16.9) E.hudShow('loop', { o: 1, s: lerp(1.6, 1, back(ss(16.9, 17.2, t))) });
    }
  }

  // ---------------- sound events ----------------
  ev(0, 'music', { sec: 'home' });
  ev(.15, 'shout'); ev(1.0, 'mission'); ev(1.6, 'bag');
  ev(3.6, 'music', { sec: 'load' }); ev(3.6, 'loading'); ev(4.3, 'music', { sec: 'street' });
  for (let s = 4.3; s < 5.9; s += .45) ev(s, 'step');
  ev(4.5, 'blip'); ev(5.7, 'door'); ev(6.3, 'mumble', { d: 1.8 });
  ev(8.4, 'music', { sec: 'home' }); ev(8.4, 'whoosh'); ev(9.6, 'shout');
  ev(11.6, 'mission');
  for (const m of MONT) ev(m, 'whoosh');
  for (const m of MONT.slice(2)) ev(m + .05, 'blip');
  ev(16.4, 'music', { sec: 'street' }); ev(16.85, 'music', { sec: 'stop' });
  ev(16.9, 'fail');
  return { DUR, EV, render };
}
