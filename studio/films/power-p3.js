// «محل البلايستيشن: خلص وقتك» — طفولة الألفينات، الحلقة 3
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 20;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  E.hudAdd('year', `<div class="ps2p" style="font-size:64px;color:#ffd35a">2006</div><div style="font-size:84px;line-height:1.3;margin-top:16px">محل البلايستيشن.<br>شيكل = نص ساعة</div>`, `top:230px;${hz}`, '2006 محل البلايستيشن. شيكل = نص ساعة').className = 'big';
  const tm = E.hudAdd('timer', '<div style="font-size:36px;color:#f5d777">وقتك</div><div class="n ps2p" style="direction:ltr;font-size:46px">00:30</div>', 'right:50px;top:120px;padding:16px 30px;text-align:center', 'وقتك');
  tm.className = 'panel'; tm.dataset.pass = '1';
  E.hudAdd('final', '<div class="hd">★ النهائي ★</div><div class="bd">ضربة جزاء<br>بآخر دقيقة</div>', 'top:330px', 'النهائي ضربة جزاء بآخر دقيقة').className = 'panel mission';
  E.hudAdd('owner1', '<div class="name">صاحب المحل</div>خلص وقتك يا حبيبي<div class="tri"></div>', '', 'صاحب المحل خلص وقتك يا حبيبي').className = 'panel dlg';
  E.hudAdd('me', '<div class="name">إنت</div>بس هالبلنتي! آخر وحدة!<div class="tri"></div>', '', 'إنت بس هالبلنتي! آخر وحدة!').className = 'panel dlg';
  E.hudAdd('owner2', '<div class="name">صاحب المحل</div>معك شيكل كمان؟<div class="tri"></div>', '', 'صاحب المحل معك شيكل كمان؟').className = 'panel dlg';
  E.hudAdd('gen', `<div style="font-size:80px;line-height:1.25">جيل كامل اتربّى<br>على كلمة<br><span style="color:#ff5a4a">«خلص وقتك»</span></div>`, `top:220px;${hz}`, 'جيل كامل اتربى على كلمة خلص وقتك').className = 'big';

  // ---------- TV screen texture, redrawn per frame ----------
  const mkScr = () => { const c = document.createElement('canvas'); c.width = 128; c.height = 96; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return { c, g: c.getContext('2d'), t }; };
  const S = mkScr(), S2 = mkScr();
  function pitch(g, t, pen) {
    g.fillStyle = '#2f8a3a'; g.fillRect(0, 0, 128, 96);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#2a7d34' : '#33923e'; g.fillRect(0, i * 12, 128, 12); }
    g.strokeStyle = '#e8f0e8'; g.lineWidth = 1;
    if (!pen) {
      g.strokeRect(6, 8, 116, 80); g.beginPath(); g.moveTo(64, 8); g.lineTo(64, 88); g.stroke(); g.beginPath(); g.arc(64, 48, 12, 0, 7); g.stroke();
      for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#e84a3a' : '#3a6ae8'; g.fillRect(20 + ((i * 37 + t * 30 * (i % 3 + 1)) % 90), 16 + ((i * 23 + t * 17) % 64), 4, 5); }
      g.fillStyle = '#fff'; g.fillRect(60 + Math.sin(t * 3) * 30, 46 + Math.cos(t * 2) * 20, 3, 3);
    } else {
      g.fillStyle = '#ddd'; g.fillRect(34, 14, 60, 3); g.fillRect(34, 14, 3, 30); g.fillRect(91, 14, 3, 30);
      g.strokeStyle = 'rgba(255,255,255,.35)'; for (let x = 38; x < 91; x += 6) { g.beginPath(); g.moveTo(x, 17); g.lineTo(x, 44); g.stroke(); }
      g.fillStyle = '#e8c83a'; g.fillRect(60 + Math.sin(t * 4) * 8, 28, 8, 14);
      g.fillStyle = '#3a6ae8'; g.fillRect(58, 66, 8, 16);
      g.fillStyle = '#fff'; g.fillRect(63, 58, 4, 4);
    }
    g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, 58, 11); g.fillStyle = '#fff'; g.font = '7px PS2P'; g.fillText('2-2  90\'', 3, 9);
  }
  function drawScreen(o, mode, t) {
    const g = o.g; g.fillStyle = '#000'; g.fillRect(0, 0, 128, 96);
    if (mode === 'play' || mode === 'pen') pitch(g, t, mode === 'pen');
    if (mode === 'pen' && (t * 2) % 1 < .6) { g.fillStyle = '#ffd35a'; g.font = '8px PS2P'; g.textAlign = 'center'; g.fillText('PENALTY', 64, 92); g.textAlign = 'left'; }
    if (mode === 'off') { const k = clamp((t - 11.6) / .3); g.fillStyle = '#fff'; g.fillRect(64 - 60 * (1 - k), 47, 120 * (1 - k) + 1, 2); }
    g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 96; y += 2) g.fillRect(0, y, 128, 1);
    o.t.needsUpdate = true;
  }

  // ---------- the shop ----------
  const sc = E.newScene(0x0e0c12, 5, 16);
  const hemi = new THREE.HemisphereLight(0xb8b0ff, 0x2a2018, .5); sc.add(hemi);
  const bulb = new THREE.PointLight(0xffd8a0, 2.2, 6, 1.2); bulb.position.set(-.4, 2.3, .8); sc.add(bulb);
  const tvL = new THREE.PointLight(0x9ac0ff, 3, 3.2, 1.2); tvL.position.set(0, .95, -.55); sc.add(tvL);
  sc.add(plane(10, 10, mat(0, { map: E.tileTex('#8a8070', '#7a705f', 4, 101, [8, 8]) }), 0, 0, 0, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0x5a6a5a, 16, 102, 64, [4, 2]) });
  sc.add(plane(10, 3.2, wallM, 0, 1.6, -1.7), plane(10, 3.2, wallM, -2.6, 1.6, 0, 0, PI / 2), plane(10, 3.2, wallM, 2.6, 1.6, 0, 0, -PI / 2));
  // posters on the wall
  const poster = (c1, c2, x) => sc.add(plane(.6, .85, mat(0, { map: E.canvasTex(32, 48, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; g.fillRect(4, 26, 24, 16); g.beginPath(); g.arc(16, 14, 8, 0, 7); g.fill(); }) }), x, 2.05, -1.68));
  poster('#1a2a6a', '#e8c83a', -1.6); poster('#6a1a1a', '#e8e8e8', 1.6);
  sc.add(plane(1.2, .3, mat(0, { map: E.signTex('بلايستيشن', { bg: '#1a2a6a', fg: '#f4e6b0' }) }), 0, 2.45, -1.68));
  // three stations
  const tables = mat(0x4a3a2a), tvM = mat(0x2a2a2c);
  const scr = [];
  for (const x of [-1.5, 0, 1.5]) {
    sc.add(box(1.1, .06, .55, tables, x, .66, -1.2));
    for (const dx of [-.5, .5]) sc.add(box(.05, .64, .5, tables, x + dx, .33, -1.2));
    sc.add(box(.72, .56, .55, tvM, x, .97, -1.25), box(.5, .4, .25, tvM, x, .95, -1.6));
    const o = x === 0 ? S : S2;
    const sp = plane(.6, .45, new THREE.MeshBasicMaterial({ map: o.t, fog: false }), x, .98, -.97); sc.add(sp); scr.push(sp);
    sc.add(box(.32, .06, .25, mat(0x1a1a1a), x + .15, .72, -1.15));
    sc.add(box(.32, .05, .32, mat(0x3a6ac0), x, .26, .2), cyl(.02, .02, .26, mat(0x3a6ac0), 6, x - .13, .13, .07), cyl(.02, .02, .26, mat(0x3a6ac0), 6, x + .13, .13, .33), cyl(.02, .02, .26, mat(0x3a6ac0), 6, x - .13, .13, .33), cyl(.02, .02, .26, mat(0x3a6ac0), 6, x + .13, .13, .07));
    if (x !== 0) { const l = new THREE.PointLight(0x9ac0ff, 1.6, 2.4, 1.2); l.position.set(x, .95, -.6); sc.add(l); }
  }
  // counter + cash box
  sc.add(box(1.2, 1.0, .5, mat(0x6a4a2a), -2.0, .5, .9), box(.3, .12, .22, mat(0x3a3a3a), -2.0, 1.06, .85));
  // other kids
  const kidL = E.makePerson({ shirt: 0x3a8a5a, pants: 0x2a3a6a, hairStyle: 'short', scale: .6 });
  kidL.root.position.set(-1.5, .02, .2); kidL.root.rotation.y = PI; sc.add(kidL.root);
  const kidR = E.makePerson({ shirt: 0xd8b03a, pants: 0x3a3a4a, hairStyle: 'messy', scale: .6 });
  kidR.root.position.set(1.5, .02, .2); kidR.root.rotation.y = PI; sc.add(kidR.root);
  // our kid
  const kid = E.makePerson({ shirt: 0xc94a3a, pants: 0x2a3a6a, hairStyle: 'short', skin: 0xc8946c, scale: .6 });
  kid.root.position.set(0, .02, .2); kid.root.rotation.y = PI; sc.add(kid.root);
  const pad = new THREE.Group(); pad.add(box(.16, .05, .08, mat(0x2a2a2e)), box(.05, .05, .09, mat(0x2a2a2e), -.07, -.01, .04), box(.05, .05, .09, mat(0x2a2a2e), .07, -.01, .04)); sc.add(pad);
  // the owner
  const owner = E.makePerson({ shirt: 0x9a8a72, vest: 0x3a2a1a, pants: 0x2a2a30, hairStyle: 'short', mustache: 0x1a120c, skin: 0xc28b63, scale: .92 });
  sc.add(owner.root);
  const cam = E.camera(46);
  const SIT = { hy: -.62, llF: 1.45, rlF: 1.45, lk: 1.45, rk: 1.45, llO: .15, rlO: .15, tx: .1, laF: .9, raF: .9, leF: .9, reF: .9, laO: .1, raO: .1 };
  const OFF = 11.6;

  function render(t) {
    // kids
    const press = (ph) => Math.sin(t * 17 + ph) * .06;
    for (const [k, ph] of [[kidL, 1], [kidR, 2]]) k.setPose({ ...SIT, nx: -.1, reF: .9 + press(ph), leF: .9 - press(ph) });
    const p = { ...SIT, nx: -.12 };
    if (t < OFF) { p.reF += press(0) * 1.5; p.leF -= press(0) * 1.5; p.browUp = ss(6.6, 7.0, t) * .6; p.mouth = t > 9.2 ? .25 : 0; p.tx = .1 + ss(9.0, 11.0, t) * .12; }
    else if (t < 13.8) { p.mouth = .4; p.browUp = 1; p.nx = -.12; p.ny = -ss(12.0, 12.4, t) * .7; }
    else if (t < 16.0) { p.ny = -.6; p.nx = -.25; p.laF = 1.6 + Math.sin(t * 8) * .2; p.raF = 1.6 + Math.sin(t * 8 + 1) * .2; p.leF = .4; p.reF = .4; p.mouth = E.talkMouth(t) * .8; p.brow = -.4; p.browUp = 1; }
    else if (t < 17.7) { const k = ss(16.4, 16.8, t); p.ny = -.6 * (1 - k); p.nx = .2 * k - .25 * (1 - k); p.laF = .1; p.raF = .1; p.laO = .35 * k; p.raO = .35 * k; p.leF = .2; p.reF = .2; p.browUp = 1; }
    else { p.nx = .02; p.tx = .12; p.laF = .5; p.raF = .5; p.leF = .9; p.reF = .9; p.brow = .3; }
    p.blink = (t % 3.3) < .07;
    kid.setPose(p);
    const a = new THREE.Vector3(0, -.33, .03), b = new THREE.Vector3(0, -.33, .03);
    kid.L.el.localToWorld(a); kid.R.el.localToWorld(b);
    if (t < 13.8 || t > 17.7) { pad.visible = true; pad.position.copy(a.add(b).multiplyScalar(.5)); pad.rotation.set(0, PI, 0); }
    else if (t < 16.0) { pad.visible = true; pad.position.set(0, .3, .02); pad.rotation.set(0, PI, 0); }
    else pad.visible = false;

    // owner: walks in from the right, reaches over and turns the TV off, then stays beside the TV
    owner.root.visible = t > 10.2;
    const ow = ss(10.2, 11.2, t);
    owner.root.position.set(lerp(1.0, .55, ow), 0, lerp(.6, -.55, ow));
    owner.root.rotation.y = lerp(lerp(-2.77, -2.47, ow), -.63, ss(11.8, 12.2, t));
    const reach = ss(11.1, 11.5, t) * (1 - ss(11.7, 12.0, t));
    const oTalk = (t > 11.8 && t < 13.8) || (t > 16.0 && t < 17.6);
    owner.setPose({ ...(ow > 0 && ow < 1 ? E.walkPose(t * PI * 2.6, 1) : {}), raF: .2 + reach * 1.2, reF: .3, tx: .05 + reach * .3, laF: t > 16.0 && t < 17.6 ? 1.1 : .2, leF: 1.2, mouth: E.talkMouth(t, oTalk), nx: .25, brow: t > 16 ? -.2 : .3 });

    const on = t < OFF;
    drawScreen(S, on ? (t > 6.6 ? 'pen' : 'play') : 'off', t);
    if (t < .1 || Math.floor(t * 24) % 4 === 0) drawScreen(S2, 'play', t + 3);
    tvL.intensity = on ? 1.5 + Math.sin(t * 13) * .25 : (t < OFF + .3 ? 1.0 : 0); hemi.intensity = on ? .5 : .85;
    bulb.intensity = t > 17.7 ? 1.4 : 2.2;

    let fov = 46, fx = {};
    if (t < 3.2) { const c = key([{ t: 0, p: [.2, 1.65, 3.2], l: [0, .9, -1.0] }, { t: 3.2, p: [.15, 1.4, 2.0], l: [0, .85, -1.0] }], t); E.setCam(cam, c.p, c.l); }
    else if (t < 6.6) { const c = key([{ t: 3.2, p: [.32, .98, -.8], l: [0, .66, .25] }, { t: 6.6, p: [.28, .96, -.72], l: [0, .66, .25] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else if (t < 9.2) { const c = key([{ t: 6.6, p: [.05, .78, .75], l: [0, .95, -.97] }, { t: 9.2, p: [.02, .9, .2], l: [0, .97, -.97] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else if (t < OFF) { const c = key([{ t: 9.2, p: [.26, .9, -.75], l: [0, .68, .25] }, { t: OFF, p: [.2, .86, -.6], l: [0, .68, .25] }], t); E.setCam(cam, c.p, c.l); fov = 40; cam.position.x += Math.sin(t * 30) * .003; }
    else if (t < 13.8) { const c = key([{ t: OFF, p: [-.55, 1.3, 1.2], l: [.25, 1.12, -.35] }, { t: 13.8, p: [-.48, 1.28, 1.05], l: [.25, 1.14, -.35] }], t); E.setCam(cam, c.p, c.l); fov = 56; }
    else if (t < 16.0) { const c = key([{ t: 13.8, p: [.55, .95, -.6], l: [-.02, .68, .22] }, { t: 16.0, p: [.5, .93, -.5], l: [-.02, .68, .22] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else if (t < 17.7) { E.setCam(cam, [-.45, 1.28, 1.05], [.25, 1.14, -.35]); fov = 56; }
    else { const c = key([{ t: 17.7, p: [.35, .95, -.5], l: [0, .62, .25] }, { t: 20, p: [.45, 1.1, -.65], l: [0, .65, .25] }], t); E.setCam(cam, c.p, c.l); fov = 46; fx.desat = .3; }
    cam.fov = fov; cam.updateProjectionMatrix();
    if (t > OFF && t < OFF + .08) fx.flash = .5;
    E.draw(sc, cam, fx);

    if (t > .2 && t < 3.2) E.hudShow('year', { o: ss(.2, .5, t) * (1 - ss(2.95, 3.2, t)) });
    if (t > 3.2 && t < 17.7) {
      const left = Math.max(0, Math.ceil(lerp(30, 0, clamp((t - 3.3) / (OFF - 3.3)))));
      tm.querySelector('.n').textContent = '00:' + String(left).padStart(2, '0');
      tm.querySelector('.n').style.color = left <= 5 ? '#ff5a4a' : '#fff';
      E.hudShow('timer', { o: ss(3.2, 3.4, t) * (1 - ss(17.5, 17.7, t)), s: left <= 5 && left > 0 && (t * 2) % 1 < .2 ? 1.12 : 1 });
    }
    if (t > 6.6 && t < 9.2) E.hudShow('final', { o: 1 - ss(9.0, 9.2, t), s: back(ss(6.6, 6.9, t)) * .99 + .01 });
    if (t > 11.8 && t < 13.8) E.hudShow('owner1', { o: ss(11.8, 11.95, t) * (1 - ss(13.65, 13.8, t)) });
    if (t > 13.9 && t < 16.0) E.hudShow('me', { o: ss(13.9, 14.05, t) * (1 - ss(15.85, 16.0, t)), tx: t < 14.2 ? Math.sin(t * 80) * 6 : 0 });
    if (t > 16.0 && t < 17.7) E.hudShow('owner2', { o: ss(16.0, 16.15, t) * (1 - ss(17.55, 17.7, t)) });
    if (t > 17.8) E.hudShow('gen', { o: ss(17.8, 18.1, t) });
  }

  ev(0, 'music', { sec: 'nostalgia' }); ev(.2, 'blip'); ev(0, 'hum', { d: 11.6 });
  ev(3.2, 'whoosh'); ev(3.3, 'cheer'); ev(3.3, 'blip');
  for (let s = 3.5; s < 6.6; s += .21) ev(s, 'click');
  ev(6.6, 'music', { sec: 'load' }); ev(6.6, 'mission');
  for (let s = 6.6; s < OFF; s += 1) if (s > 6.5 + 0) ev(s + .3, 'tick');
  for (let s = 9.2; s < OFF; s += .5) ev(s, 'heart');
  ev(OFF, 'music', { sec: 'stop' }); ev(OFF, 'powerdown'); ev(OFF, 'click');
  ev(11.8, 'mumble', { d: 1.6 });
  ev(13.9, 'shout');
  ev(16.0, 'mumble', { d: 1.2 }); ev(16.5, 'cloth');
  ev(17.7, 'music', { sec: 'sad' }); ev(17.8, 'blip');
  return { DUR, EV, render };
}
