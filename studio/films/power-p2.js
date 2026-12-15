// «الميموري كارد مليانة» — طفولة الألفينات، الحلقة 2
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 20;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });
  const hz = 'text-shadow:0 0 18px #000,4px 4px 0 #000';

  E.hudAdd('year', `<div class="ps2p" style="font-size:64px;color:#ffd35a">2004</div><div style="font-size:84px;line-height:1.3;margin-top:16px">خلّصت آخر مرحلة.<br>ضايل تحفظ.</div>`, `top:230px;${hz}`, '2004 خلصت آخر مرحلة. ضايل تحفظ.').className = 'big';
  E.hudAdd('full', `<div class="panel" style="display:inline-block;padding:18px 50px 24px"><div style="font-size:46px;color:#f5d777">⚠ تحذير</div><div style="font-size:92px;line-height:1.15">الميموري كارد<br>مليانة</div></div>`, 'top:220px', 'تحذير الميموري كارد مليانة').className = 'big';
  const row = (cls, a, b) => `<div class="${cls}" style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding:8px 18px;border-radius:8px;border:3px solid transparent">
    <div style="font-size:60px"><span class="cur" style="color:#ffd35a;visibility:hidden">◀ </span>${a}</div><div style="font-size:44px;color:#cfc6b4">${b}</div></div>`;
  const choose = E.hudAdd('choose', `<div style="font-size:46px;color:#f5d777;text-align:center">امسح حفظة؟</div>${row('r1', 'حفظتي', 'ساعتين')}${row('r2', 'حفظة أخوي الكبير', '120 ساعة')}`,
    'left:70px;width:940px;top:210px;box-sizing:border-box;padding:24px 34px 30px', 'امسح حفظة؟ حفظتي ساعتين حفظة أخوي الكبير 120 ساعة');
  choose.className = 'panel';
  E.hudAdd('next', `<div style="font-size:60px;color:#e9e1d2">تاني يوم…</div>`, `top:200px;${hz}`, 'تاني يوم').className = 'big';
  E.hudAdd('bro', '<div class="name">أخوك الكبير</div>مين مسح حفظتي؟!!<div class="tri"></div>', '', 'أخوك الكبير مين مسح حفظتي؟!!').className = 'panel dlg';
  E.hudAdd('me', '<div class="name">إنت</div>الكهربا قطعت!<div class="tri"></div>', '', 'إنت الكهربا قطعت!').className = 'panel dlg';
  E.hudAdd('gen', `<div style="font-size:84px;line-height:1.25">كل بيت كان فيه<br>ميموري كارد وحدة…<br><span style="color:#ff5a4a">وحرب</span></div>`, `top:220px;${hz}`, 'كل بيت كان فيه ميموري كارد وحدة… وحرب').className = 'big';

  // ---------- TV screen texture, redrawn per frame ----------
  const scrC = document.createElement('canvas'); scrC.width = 128; scrC.height = 96;
  const sg = scrC.getContext('2d');
  const scrT = new THREE.CanvasTexture(scrC); scrT.colorSpace = THREE.NoColorSpace; scrT.magFilter = scrT.minFilter = THREE.LinearFilter; scrT.generateMipmaps = false;
  function drawScreen(mode, t) {
    sg.fillStyle = '#000'; sg.fillRect(0, 0, 128, 96);
    sg.textAlign = 'center';
    if (mode === 'clear') {
      const gr = sg.createLinearGradient(0, 0, 0, 96); gr.addColorStop(0, '#2a5aa0'); gr.addColorStop(1, '#e0a03a'); sg.fillStyle = gr; sg.fillRect(0, 0, 128, 96);
      sg.fillStyle = '#fff'; sg.font = '9px PS2P'; sg.fillText('STAGE', 64, 40); sg.fillText('CLEAR!', 64, 54);
      for (let i = 0; i < 6; i++) { sg.fillStyle = ['#ffd35a', '#ff5a4a', '#5aff9a'][i % 3]; sg.fillRect((i * 23 + t * 40) % 128, (i * 31 + t * 60) % 96, 3, 3); }
    } else if (mode === 'full') {
      sg.fillStyle = '#0a1a3a'; sg.fillRect(0, 0, 128, 96);
      sg.fillStyle = '#ff5a4a'; sg.font = '7px PS2P'; sg.fillText('MEMORY CARD', 64, 24); sg.fillText('FULL', 64, 36);
      sg.fillStyle = '#fff'; sg.fillText('SAVE 1', 64, 58); sg.fillText('SAVE 2', 64, 74);
      if ((t * 2) % 1 < .6) { sg.fillStyle = '#ffd35a'; sg.fillText('>', 24, t > 7.8 ? 74 : 58); }
    } else if (mode === 'deleted') {
      sg.fillStyle = '#0a1a3a'; sg.fillRect(0, 0, 128, 96);
      sg.fillStyle = '#fff'; sg.font = '7px PS2P'; sg.fillText('SAVE 2', 64, 40); sg.fillStyle = '#ff5a4a'; sg.fillText('DELETED', 64, 56);
    } else if (mode === 'menu') {
      sg.fillStyle = '#0a1a3a'; sg.fillRect(0, 0, 128, 96);
      sg.fillStyle = '#fff'; sg.font = '8px PS2P';
      sg.fillText('LOAD', 64, 40); sg.fillStyle = '#ff5a4a'; sg.font = '6px PS2P'; sg.fillText('NO DATA', 64, 58);
    }
    sg.textAlign = 'left';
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
  // big brother
  const bro = E.makePerson({ shirt: 0x2a2a2e, pants: 0x3a4a6a, hairStyle: 'messy', skin: 0xc8946c, scale: .82 });
  bro.root.position.set(.85, 0, 1.15); bro.root.rotation.y = -2.35; sc.add(bro.root);
  const cam = E.camera(46);
  const SIT = { hy: -.62, llF: 1.45, rlF: 1.45, llO: .7, rlO: .7, lk: 2.3, rk: 2.3, tx: .12, laF: .9, raF: .9, leF: .9, reF: .9, laO: .1, raO: .1 };
  const DAY = 10.4;

  function render(t) {
    const day = t >= DAY;
    const p = { ...SIT };
    if (t < 3.4) { p.tx = .05; p.nx = -.05; p.mouth = .4; }
    if (t > 7.4 && t < 9.2) { p.nx = .1; p.brow = .5; p.mouth = 0; } // thinking
    if (t > 8.9 && t < 9.1) { p.reF = 1.05; }
    if (day) {
      const look = ss(12.6, 13.0, t);
      p.ny = -look * 1.1; p.ty = -look * .25; p.browUp = look; p.mouth = t > 15.4 && t < 17.4 ? E.talkMouth(t) * .7 : look * .2; p.nx = -.05;
      if (t > 17.4) { p.ny = lerp(-1.1, 0, ss(17.4, 17.8, t)); p.mouth = 0; p.nx = .05; }
    }
    p.blink = (t % 3.7) < .08;
    kid.setPose(p);
    const a = new THREE.Vector3(0, -.33, .03), b = new THREE.Vector3(0, -.33, .03);
    kid.L.el.localToWorld(a); kid.R.el.localToWorld(b); pad.position.copy(a.add(b).multiplyScalar(.5)); pad.rotation.set(0, PI, 0);
    // brother: walks in, then yells
    bro.root.visible = t > 11.6;
    const bw = ss(11.6, 12.4, t);
    bro.root.position.set(lerp(1.6, .85, bw), 0, lerp(2.4, 1.15, bw));
    const yell = t > 12.6 && t < 15.4;
    bro.setPose({ ...(bw > 0 && bw < 1 ? E.walkPose(t * PI * 3, 1) : {}), tx: yell ? .15 : 0, laF: yell ? 1.0 + Math.sin(t * 7) * .4 : .1, leF: yell ? 1.2 : .2, raF: yell ? 1.6 : .1, raO: yell ? .4 : 0, reF: 1.0, brow: yell ? 1 : 0, mouth: E.talkMouth(t, yell), nx: .2 });

    drawScreen(day ? 'menu' : t < 3.4 ? 'clear' : t < 9.0 ? 'full' : 'deleted', t);
    lamp.intensity = day ? 0 : 4; tvL.intensity = 2.5 + Math.sin(t * 13) * .5;
    hemi.intensity = day ? .9 : .5; sunL.intensity = day ? .9 : 0;
    winM.color.set(day ? 0xdff0ff : 0x1a2a4a);
    sc.background.set(day ? 0x8a8a80 : 0x101318); sc.fog.color.copy(sc.background);

    let fov = 46;
    if (t < 3.4) { const c = key([{ t: 0, p: [.9, 1.3, 2.6], l: [-.05, .55, -1.0] }, { t: 3.4, p: [.65, 1.15, 2.1], l: [0, .6, -1.1] }], t); E.setCam(cam, c.p, c.l); }
    else if (t < 7.2) { const c = key([{ t: 3.4, p: [.25, .85, .95], l: [0, .82, -1.2] }, { t: 7.2, p: [.12, .84, .3], l: [0, .82, -1.2] }], t); E.setCam(cam, c.p, c.l); fov = 40; }
    else if (t < 10.4) { const c = key([{ t: 7.2, p: [-.25, .85, -.65], l: [0, .72, .35] }, { t: 10.4, p: [-.15, .8, -.3], l: [0, .73, .35] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else if (t < 15.4) { const c = key([{ t: 10.4, p: [-.35, 1.05, -1.0], l: [.35, .85, .8] }, { t: 15.4, p: [-.3, 1.0, -.8], l: [.4, .95, .8] }], t); E.setCam(cam, c.p, c.l); fov = 52; }
    else if (t < 17.6) { const c = key([{ t: 15.4, p: [.8, .85, 1.0], l: [0, .56, .3] }, { t: 17.6, p: [.65, .83, .85], l: [0, .57, .3] }], t); E.setCam(cam, c.p, c.l); fov = 42; }
    else { const c = key([{ t: 17.6, p: [.0, .66, -.7], l: [0, .7, .35] }, { t: 20, p: [.0, .67, -.48], l: [0, .7, .35] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    cam.fov = fov; cam.updateProjectionMatrix();
    E.draw(sc, cam, { fade: t > 9.9 && t < DAY ? ss(9.9, 10.2, t) : 0, flash: t > 9.0 && t < 9.1 ? .5 : 0, red: t > 9.0 && t < 9.9 ? .35 : 0 });

    // HUD
    if (t > .2 && t < 3.4) E.hudShow('year', { o: ss(.2, .5, t) * (1 - ss(3.15, 3.4, t)) });
    if (t > 3.6 && t < 6.4) E.hudShow('full', { o: 1 - ss(6.2, 6.4, t), s: back(ss(3.6, 3.85, t)) * .99 + .01, tx: t < 4.0 ? Math.sin(t * 60) * 4 : 0 });
    if (t > 6.5 && t < 9.9) {
      const sel2 = t > 7.8;
      choose.querySelector('.r1 .cur').style.visibility = sel2 ? 'hidden' : 'visible';
      choose.querySelector('.r2 .cur').style.visibility = sel2 ? 'visible' : 'hidden';
      const r2 = choose.querySelector('.r2');
      r2.style.borderColor = sel2 ? '#ffd35a' : 'transparent';
      r2.style.background = t > 9.0 ? 'rgba(200,30,30,.6)' : (sel2 ? 'rgba(255,211,90,.12)' : 'transparent');
      E.hudShow('choose', { o: ss(6.5, 6.7, t) * (1 - ss(9.7, 9.9, t)), tx: t > 9.0 && t < 9.25 ? Math.sin(t * 90) * 8 : 0 });
    }
    if (t > DAY && t < 12.2) E.hudShow('next', { o: ss(DAY, DAY + .3, t) * (1 - ss(11.9, 12.2, t)) });
    if (t > 12.6 && t < 15.4) E.hudShow('bro', { o: ss(12.6, 12.75, t) * (1 - ss(15.25, 15.4, t)), tx: t < 12.9 ? Math.sin(t * 80) * 6 : 0 });
    if (t > 15.5 && t < 17.5) E.hudShow('me', { o: ss(15.5, 15.65, t) * (1 - ss(17.35, 17.5, t)) });
    if (t > 17.7) E.hudShow('gen', { o: ss(17.7, 18.0, t) });
  }

  ev(0, 'music', { sec: 'nostalgia' }); ev(.2, 'achieve');
  ev(3.4, 'music', { sec: 'stop' }); ev(3.6, 'alert');
  ev(5.0, 'music', { sec: 'load' });
  ev(6.5, 'blip'); ev(7.8, 'click'); ev(8.9, 'click');
  ev(9.0, 'buzz'); ev(9.0, 'powerdown');
  ev(9.9, 'music', { sec: 'stop' });
  ev(DAY, 'music', { sec: 'home' });
  for (let s = 11.6; s < 12.4; s += .3) ev(s, 'step');
  ev(12.6, 'music', { sec: 'stop' }); ev(12.6, 'shout'); ev(13.6, 'shout');
  ev(15.5, 'mumble', { d: 1.2 });
  ev(17.6, 'music', { sec: 'sad' }); ev(17.7, 'blip');
  return { DUR, EV, render };
}
