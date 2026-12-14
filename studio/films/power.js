// «الكهربا قطعت وإنت ما حفظت» — طفولة الألفينات، الحلقة 1
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 20;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  E.hudAdd('year', `<div class="ps2p" style="font-size:64px;color:#ffd35a">2005</div><div style="font-size:84px;line-height:1.3;margin-top:16px">ساعتين لعب.<br>ما حفظت.</div>`, `top:230px;${hz}`, '2005 ساعتين لعب. ما حفظت.').className = 'big';
  E.hudAdd('boss', `<div class="panel" style="display:inline-block;padding:14px 46px 20px"><div style="font-size:46px;color:#f5d777">البوس</div><div style="font-size:120px;line-height:1;color:#ff5a4a">1%</div></div>`, 'top:220px', 'البوس 1%').className = 'big';
  E.hudAdd('mom', '<div class="name">الإم</div>الحمدلله، قوم نام<div class="tri"></div>', '', 'الإم الحمدلله، قوم نام').className = 'panel dlg';
  E.hudAdd('next', `<div style="font-size:52px;color:#cfc6b4">تاني يوم…</div>`, `top:200px;${hz}`, 'تاني يوم').className = 'big';
  E.hudAdd('gen', `<div style="font-size:92px;line-height:1.25">جيل كامل اتربّى<br>على هالصدمة</div>`, `top:230px;${hz}`, 'جيل كامل اتربى على هالصدمة').className = 'big';
  const dot = E.hudAdd('dot', '', 'left:540px;top:0;width:0;height:0');

  // ---------- TV screen texture, redrawn per frame ----------
  const scrC = document.createElement('canvas'); scrC.width = 128; scrC.height = 96;
  const sg = scrC.getContext('2d');
  const scrT = new THREE.CanvasTexture(scrC); scrT.colorSpace = THREE.NoColorSpace; scrT.magFilter = scrT.minFilter = THREE.LinearFilter; scrT.generateMipmaps = false;
  function drawScreen(mode, t) {
    sg.fillStyle = '#000'; sg.fillRect(0, 0, 128, 96);
    if (mode === 'boss') {
      const gr = sg.createLinearGradient(0, 0, 0, 96); gr.addColorStop(0, '#3a1a5a'); gr.addColorStop(1, '#a03a2a'); sg.fillStyle = gr; sg.fillRect(0, 0, 128, 96);
      sg.fillStyle = '#1a0c12'; sg.fillRect(0, 70, 128, 26);
      // boss: a big invented beast silhouette
      const b = Math.sin(t * 6) * 2;
      sg.fillStyle = '#20101c'; sg.fillRect(70, 26 + b, 40, 46); sg.fillRect(62, 18 + b, 22, 18); sg.fillStyle = '#ffdc5a'; sg.fillRect(66, 24 + b, 4, 3); sg.fillRect(76, 24 + b, 4, 3);
      // hero
      const hx = 30 + Math.sin(t * 9) * 4; sg.fillStyle = '#5ab0ff'; sg.fillRect(hx, 52, 8, 18); sg.fillStyle = '#ffe0b0'; sg.fillRect(hx + 1, 46, 6, 6);
      if ((t * 8) % 1 < .5) { sg.fillStyle = '#fff'; sg.fillRect(hx + 9, 58, 14, 2); }
      // bars
      sg.fillStyle = '#000'; sg.fillRect(8, 6, 112, 8); sg.fillStyle = '#e02a2a'; sg.fillRect(9, 7, 1.5, 6);
      sg.fillStyle = '#fff'; sg.font = '7px PS2P'; sg.fillText('BOSS', 9, 22);
      sg.fillStyle = '#000'; sg.fillRect(8, 84, 40, 6); sg.fillStyle = '#3ae05a'; sg.fillRect(9, 85, 10, 4);
    } else if (mode === 'menu') {
      sg.fillStyle = '#0a1a3a'; sg.fillRect(0, 0, 128, 96);
      sg.fillStyle = '#fff'; sg.font = '8px PS2P'; sg.textAlign = 'center';
      sg.fillText('NEW GAME', 64, 44); sg.fillStyle = '#667'; sg.fillText('LOAD', 64, 60);
      if ((t * 2) % 1 < .6) { sg.fillStyle = '#ffd35a'; sg.fillText('>', 26, 44); }
      sg.textAlign = 'left';
    }
    // scanlines
    sg.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 96; y += 2) sg.fillRect(0, y, 128, 1);
    scrT.needsUpdate = true;
  }

  // ---------- living room ----------
  const sc = E.newScene(0x101318, 6, 18);
  const hemi = new THREE.HemisphereLight(0xe8e0ff, 0x3a2a20, .55); sc.add(hemi);
  const lamp = new THREE.PointLight(0xffc27a, 4, 6, 1.2); lamp.position.set(-1.4, 1.6, -.2); sc.add(lamp);
  const tvL = new THREE.PointLight(0x7aa8ff, 3, 4, 1.2); tvL.position.set(0, .8, -1.1); sc.add(tvL);
  const moonL = new THREE.DirectionalLight(0x7a8ec8, .0); moonL.position.set(2, 2.2, -2); sc.add(moonL);
  const sunL = new THREE.DirectionalLight(0xfff0d0, 0); sunL.position.set(3, 4, 2); sc.add(sunL);
  sc.add(plane(8, 8, mat(0, { map: E.tileTex('#c9b796', '#b8a483', 4, 51, [6, 6]) }), 0, 0, 0, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0xd8c9a8, 14, 52, 64, [3, 2]) });
  sc.add(plane(8, 3, wallM, 0, 1.5, -1.8), plane(8, 3, wallM, 2.2, 1.5, 0, 0, -PI / 2), plane(8, 3, wallM, -2.2, 1.5, 0, 0, PI / 2));
  // rug with a pattern
  sc.add(plane(2.4, 1.8, mat(0, { map: E.canvasTex(64, 48, (g, w, h) => {
    g.fillStyle = '#7a1e22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8b25a'; g.lineWidth = 2; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#1e2a5a'; g.beginPath(); g.moveTo(32, 10); g.lineTo(50, 24); g.lineTo(32, 38); g.lineTo(14, 24); g.fill();
  }) }), 0, .006, .2, -PI / 2));
  // TV stand + CRT
  sc.add(box(1.3, .5, .5, mat(0x5a3a24), 0, .25, -1.45));
  const tv = new THREE.Group(); tv.position.set(0, .5, -1.4); sc.add(tv);
  tv.add(box(.82, .62, .6, mat(0x2a2a2c), 0, .31, -.05), box(.6, .48, .3, mat(0x222224), 0, .3, -.4));
  const screen = plane(.66, .5, new THREE.MeshBasicMaterial({ map: scrT, fog: false }), 0, .32, .252); tv.add(screen);
  tv.add(box(.4, .06, .3, mat(0x1a1a1a), .1, -.03, .1)); // console under the TV
  // sofa, lamp, window
  const sofaM = mat(0x5a6a3a);
  sc.add(box(2.0, .45, .8, sofaM, 0, .25, 1.7), box(2.0, .6, .2, sofaM, 0, .7, 2.05), box(.2, .3, .8, sofaM, -.95, .55, 1.7), box(.2, .3, .8, sofaM, .95, .55, 1.7));
  sc.add(cyl(.03, .03, 1.4, mat(0x2a2a2a), 6, -1.4, .7, -.2), cyl(.12, .2, .25, glow(0xffd9a0), 8, -1.4, 1.5, -.2));
  const winM = new THREE.MeshBasicMaterial({ color: 0x1a2a4a });
  const win = plane(.9, 1.0, winM, 2.19, 1.6, .4, 0, -PI / 2); sc.add(win);
  // the kid, cross-legged
  const kid = E.makePerson({ shirt: 0xc94a3a, pants: 0x2a3a6a, hairStyle: 'short', skin: 0xc8946c, scale: .6 });
  kid.root.position.set(0, 0, .35); kid.root.rotation.y = PI; sc.add(kid.root);
  const pad = new THREE.Group(); pad.add(box(.16, .05, .08, mat(0x2a2a2e)), box(.05, .05, .09, mat(0x2a2a2e), -.07, -.01, .04), box(.05, .05, .09, mat(0x2a2a2e), .07, -.01, .04));
  sc.add(pad);
  const cam = E.camera(46);
  const SIT = { hy: -.62, llF: 1.45, rlF: 1.45, llO: .7, rlO: .7, lk: 2.3, rk: 2.3, tx: .12, laF: .9, raF: .9, leF: .9, reF: .9, laO: .1, raO: .1 };

  function render(t) {
    const out = t > 7.0 && t < 15.0;
    const day = t >= 15.0;
    const mash = t > 3.2 && t < 7.0;
    const p = { ...SIT };
    if (mash) { p.leF = .9 + Math.sin(t * 40) * .1; p.reF = .9 + Math.sin(t * 37 + 1) * .1; p.tx = .25; p.nx = -.1; }
    if (out) { const fr = ss(7.0, 7.15, t); p.tx = lerp(.25, .02, fr); p.nx = lerp(-.1, -.15, fr); p.browUp = 1; p.mouth = ss(10.6, 11.0, t) * .3; }
    if (day) { p.tx = .04; p.nx = -.08; p.laF = .75; p.raF = .75; }
    p.blink = !out && ((t % 3.7) < .08);
    kid.setPose(p);
    // controller between the hands
    const a = new THREE.Vector3(0, -.33, .03), b = new THREE.Vector3(0, -.33, .03);
    kid.L.el.localToWorld(a); kid.R.el.localToWorld(b); pad.position.copy(a.add(b).multiplyScalar(.5)); pad.rotation.set(0, PI, 0);
    if (mash) pad.position.y += Math.sin(t * 30) * .006;

    drawScreen(day ? 'menu' : 'boss', t);
    screen.visible = !out;
    lamp.intensity = out ? 0 : (day ? 0 : 4); tvL.intensity = out ? 0 : 2.5 + Math.sin(t * 13) * .5;
    hemi.intensity = out ? .22 : (day ? .9 : .5);
    moonL.intensity = out ? 2.0 : 0; sunL.intensity = day ? .9 : 0;
    winM.color.set(day ? 0xdff0ff : 0x1a2a4a);
    sc.background.set(out ? 0x020306 : (day ? 0x8a8a80 : 0x101318)); sc.fog.color.copy(sc.background);

    let fov = 46;
    if (t < 3.2) { const c = key([{ t: 0, p: [.9, 1.3, 2.6], l: [-.05, .55, -1.0] }, { t: 3.2, p: [.65, 1.15, 2.1], l: [0, .6, -1.1] }], t); E.setCam(cam, c.p, c.l); }
    else if (t < 7.0) { const c = key([{ t: 3.2, p: [.25, .85, .95], l: [0, .82, -1.2] }, { t: 7.0, p: [.12, .84, .3], l: [0, .82, -1.2] }], t); E.setCam(cam, c.p, c.l); fov = 40; }
    else if (t < 10.0) { E.setCam(cam, [.12, .84, .3], [0, .82, -1.2]); fov = 40; }
    else if (t < 15.0) { const c = key([{ t: 10.0, p: [-.25, .85, -.65], l: [0, .72, .35] }, { t: 15.0, p: [-.15, .8, -.3], l: [0, .73, .35] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else if (t < 17.6) { const c = key([{ t: 15.0, p: [.45, 1.0, 1.4], l: [0, .75, -1.1] }, { t: 17.6, p: [.3, .95, 1.0], l: [0, .78, -1.1] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else { const c = key([{ t: 17.6, p: [.0, .66, -.7], l: [0, .7, .35] }, { t: 20, p: [.0, .67, -.48], l: [0, .7, .35] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    cam.fov = fov; cam.updateProjectionMatrix();
    E.draw(sc, cam, { fade: t > 7.0 && t < 10.0 ? 1 : 0, tint: out ? [.8, .9, 1.15] : [1, 1, 1] });

    // HUD
    if (t > .2 && t < 3.2) E.hudShow('year', { o: ss(.2, .5, t) * (1 - ss(2.95, 3.2, t)) });
    if (t > 3.6 && t < 7.0) E.hudShow('boss', { o: 1, s: back(ss(3.6, 3.85, t)) * .99 + .01, tx: Math.sin(t * 50) * 3 });
    if (t > 7.0 && t < 9.6) {
      const k = ss(7.0, 9.4, t); const r = lerp(70, 2, Math.pow(k, .5)); const o = 1 - ss(9.0, 9.6, t);
      dot.style.cssText = `position:absolute;left:${540 - r}px;top:${960 - r * .6}px;width:${r * 2}px;height:${r * 1.2}px;border-radius:50%;background:radial-gradient(#fff 30%,rgba(190,220,255,.6) 60%,transparent 70%);display:block;opacity:${o}`;
    } else dot.style.display = 'none';
    if (t > 11.0 && t < 14.8) E.hudShow('mom', { o: ss(11.0, 11.2, t) * (1 - ss(14.6, 14.8, t)) });
    if (t > 15.0 && t < 17.0) E.hudShow('next', { o: ss(15.0, 15.3, t) * (1 - ss(16.7, 17.0, t)) });
    if (t > 17.6) E.hudShow('gen', { o: ss(17.6, 17.9, t) });
  }

  ev(0, 'music', { sec: 'nostalgia' }); ev(.2, 'blip');
  ev(3.2, 'music', { sec: 'boss' }); ev(3.6, 'blip');
  for (let s = 3.3; s < 7.0; s += .11) ev(s, 'click');
  ev(7.0, 'music', { sec: 'stop' }); ev(7.0, 'powerdown');
  ev(11.0, 'mumble', { d: 1.6 });
  ev(15.0, 'music', { sec: 'sad' }); ev(15.0, 'hum', { d: 5 }); ev(17.6, 'blip');
  // the music map restarts after the stop, so mark it explicitly
  return { DUR, EV, render };
}
