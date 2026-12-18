// «مهمة: احلق شعرك» — لو حياتك لعبة PS2، الحلقة 5
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 21;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  E.hudAdd('mission', '<div class="hd">★ مهمة جديدة ★</div><div class="bd">روح احلق شعرك</div><div style="font-size:44px;color:#cfc6b4;margin-top:6px">الشرط: بس شوي من الأطراف</div>', '', 'مهمة جديدة روح احلق شعرك الشرط بس شوي من الأطراف').className = 'panel mission';
  E.hudAdd('hair', '<div>الشعر <span class="v" style="color:#ff7b6b">100%</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', 'left:auto;right:50px', 'الشعر').className = 'panel bar';
  const dlg = (id, n, txt) => { E.hudAdd(id, `<div class="name">${n}</div>${txt}<div class="tri"></div>`, '', n + ' ' + txt).className = 'panel dlg'; };
  dlg('me1', 'إنت', 'بس شوي من الأطراف، الله يخليك');
  dlg('bar1', 'الحلّاق', 'ولا يهمّك يا غالي... ثق فيّ');
  dlg('bar2', 'الحلّاق', 'المهم... شفت المباراة مبارح؟!');
  dlg('bar3', 'الحلّاق', 'نعيمًا! شو رأيك؟');
  dlg('me2', 'إنت', '...كتير حلوة. يسلمو إيديك');
  const OPT = ['بس الأطراف', 'تخفيف وسط', 'عالصفر'];
  const menu = E.hudAdd('menu', '<div style="font-size:46px;color:#f5d777;text-align:center">اختار القصّة</div>' +
    OPT.map(o => `<div class="opt" style="font-size:62px;line-height:1.2;padding:4px 30px;margin-top:10px;border:4px solid transparent;border-radius:8px">${o}</div>`).join(''),
    'left:200px;width:680px;top:250px;box-sizing:border-box;padding:20px 30px 26px', 'اختار القصة بس الأطراف تخفيف وسط عالصفر');
  menu.className = 'panel';
  const opts = [...menu.querySelectorAll('.opt')];
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;flex:none;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:60px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('done', ach('إنجاز جديد', 'كذبت عالحلّاق بوجهه'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد كذبت عالحلاق بوجهه').className = 'panel';
  E.hudAdd('load', '<div style="font-size:44px;color:#f5d777">جاري تحميل الشعر...</div><div style="height:30px;background:#2a0b0b;border:3px solid #000;margin:8px 0;position:relative"><div style="position:absolute;right:0;top:0;bottom:0;width:2%;background:#ffd35a"></div></div><div style="font-size:44px">باقي 60 يوم</div>', 'left:190px;width:700px;top:1180px;box-sizing:border-box;padding:20px 34px;text-align:center', 'جاري تحميل الشعر باقي 60 يوم').className = 'panel';

  // ---------------- the barber shop; the camera sits where the mirror is ----------------
  const sc = E.newScene(0x2c3438, 7, 20);
  E.lights(sc, { sky: 0xf4faff, ground: 0x6a6058, hemi: 1.05, sun: 0xffffff, sunI: .75, dir: [1.5, 4, 6] });
  const lamp = new THREE.PointLight(0xfff0d8, 1.8, 6, 1.2); lamp.position.set(.4, 2.5, 1.2); sc.add(lamp);
  sc.add(plane(10, 10, mat(0, { map: E.tileTex('#e6e2d8', '#3a3a40', 2, 171, [7, 7]) }), 0, 0, 0, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0x9ec4bc, 12, 172, 64, [3, 2]) });
  sc.add(plane(10, 3.2, wallM, 0, 1.6, -2.1), plane(10, 3.2, wallM, -2.2, 1.6, 0, 0, PI / 2), plane(10, 3.2, wallM, 2.2, 1.6, 0, 0, -PI / 2));
  sc.add(box(10, .9, .03, mat(0xe8e4da), 0, .45, -2.08), box(10, .05, .05, mat(0x8a2a2a), 0, .92, -2.06));
  sc.add(plane(1.5, .5, mat(0, { map: E.signTex('صالون الأناقة', { bg: '#7a1f24', fg: '#f4e6b0', size: 52 }) }), -.2, 2.5, -2.05));
  // framed haircut posters
  const poster = (x, c1, c2) => sc.add(box(.56, .76, .03, mat(0x2a2a2a), x, 1.65, -2.08), plane(.48, .68, mat(0, { map: E.canvasTex(32, 46, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = '#c8946c'; g.fillRect(10, 14, 12, 16); g.fillRect(6, 32, 20, 14); g.fillStyle = c2; g.fillRect(8, 7, 16, 9); }) }), x, 1.65, -2.05));
  poster(-1.25, '#c8d8e8', '#1a120c'); poster(1.1, '#e8d0b0', '#5a2a12');
  // waiting bench with one customer reading
  sc.add(box(1.7, .08, .45, mat(0x7a3a2a), 1.1, .46, -1.7), box(1.7, .4, .08, mat(0x7a3a2a), 1.1, .78, -1.92), box(.08, .46, .4, mat(0x333333), .35, .23, -1.7), box(.08, .46, .4, mat(0x333333), 1.85, .23, -1.7));
  const wait = E.makePerson({ shirt: 0x8a6a3a, pants: 0x2a3040, hairStyle: 'short', mustache: 0x1a120c, skin: 0xbf8a62 });
  wait.root.position.set(1.05, .02, -1.62); sc.add(wait.root);
  const paper = box(.42, .3, .02, mat(0xe8e4d8), 1.05, .95, -1.1); paper.rotation.x = -.3; sc.add(paper);
  // barber pole
  const pole = cyl(.08, .08, .7, mat(0, { map: E.canvasTex(32, 32, (g) => { g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, 32, 32); g.lineWidth = 6; for (const [c, o] of [['#c8202a', 0], ['#2a4ac8', 16]]) { g.strokeStyle = c; for (const d of [-32, 0, 32]) { g.beginPath(); g.moveTo(0, 32 + o + d); g.lineTo(32, o + d); g.stroke(); } } }, [1, 2]) }), 10, -1.7, 1.75, -1.9); sc.add(pole);
  // shelf of bottles
  sc.add(box(.7, .04, .2, mat(0x8a6a4a), -1.7, 1.15, -1.95));
  [0x3a8ad0, 0x4ac06a, 0xe0b03a, 0xc04a6a].forEach((c, i) => sc.add(cyl(.04, .045, .2, mat(c), 6, -1.95 + i * .16, 1.27, -1.95)));
  // barber chair
  const red = mat(0x9a2a2a), chrome = mat(0xb8bcc4);
  sc.add(cyl(.3, .34, .08, chrome, 12, 0, .04, 0), cyl(.07, .07, .34, chrome, 8, 0, .22, 0), box(.62, .12, .58, red, 0, .42, 0), box(.56, .62, .1, red, 0, .76, -.3), box(.1, .08, .5, red, -.4, .68, 0), box(.1, .08, .5, red, .4, .68, 0), box(.4, .04, .25, chrome, 0, .14, .5));

  // hero, three haircuts of the same guy
  const base = { shirt: 0x7d8c9c, shortSleeve: true, pants: 0x34466e, hair: 0x1a120c, skin: 0xc8946c };
  const capeM = mat(0, { map: E.canvasTex(32, 16, (g) => { g.fillStyle = '#e8eef4'; g.fillRect(0, 0, 32, 16); g.fillStyle = '#a8bccc'; for (let x = 0; x < 32; x += 8) g.fillRect(x, 0, 3, 16); }, [4, 1]) });
  const heroes = ['messy', 'short', 'none'].map((hs) => {
    const p = E.makePerson({ ...base, hairStyle: hs });
    const c = cyl(.17, .43, .62, capeM, 12, 0, .2, .03); c.scale.z = .95; p.torso.add(c);
    p.torso.add(cyl(.085, .13, .07, mat(0xf8f8f8), 10, 0, .53, .01));
    p.L.sh.visible = p.R.sh.visible = false;
    if (hs === 'none') { const s = new THREE.Mesh(new THREE.SphereGeometry(.125 * 1.07, 8, 6, 0, PI * 2, 0, PI * .44), mat(0x8a6248)); s.scale.set(1, 1.18, 1.04); s.position.y = .142; s.rotation.x = -.35; p.head.add(s); }
    p.root.position.set(0, .04, -.02); sc.add(p.root); return p;
  });
  const barber = E.makePerson({ shirt: 0xf0f0ea, vest: 0x7a1f24, pants: 0x2a2a30, hairStyle: 'short', hair: 0x0e0a08, mustache: 0x0e0a08, skin: 0xbf8a62, belly: true, scale: .95 });
  sc.add(barber.root);
  const clip = new THREE.Group(); clip.add(box(.05, .17, .05, mat(0x1a1a1e)), box(.06, .03, .06, chrome, 0, -.1, 0)); clip.position.set(0, -.4, .02); barber.R.el.add(clip);
  // falling hair tufts
  const rH = E.mulberry(173), tufts = [];
  for (let i = 0; i < 46; i++) { const b = box(.03 + rH() * .04, .02, .035, mat(0x1a120c)); sc.add(b); tufts.push({ b, t0: 10.5 + rH() * 2.3, x: (rH() - .5) * .34, z: (rH() - .3) * .3, r: rH() * 6 }); }
  const cam = E.camera(46);
  const SIT = { hy: -.48, llF: 1.45, rlF: 1.45, lk: 1.3, rk: 1.3, llO: .06, rlO: .06 };
  const CUT1 = 11.2, CUT2 = 12.3;

  function render(t) {
    const h = t < CUT1 ? 0 : t < CUT2 ? 1 : 2;
    heroes.forEach((p, i) => { p.root.visible = i === h; });
    const p = { ...SIT, blink: (t % 3.1) < .07 };
    if (t > 3.1 && t < 5.2) { p.mouth = E.talkMouth(t); p.browUp = .5; p.ny = -.15; }
    if (t > 5.2 && t < 7.4) { p.ny = -.25; }
    if (t > 8.8 && t < 10.4) { p.browUp = 1; p.mouth = .25; }
    if (t > 10.4 && t < 13.2) { p.nx = .1 + Math.sin(t * 34) * .015; p.nz = Math.sin(t * 5) * .06; p.browUp = t > CUT1 ? 1 : .3; p.brow = .5; p.mouth = t > CUT2 ? .4 : .1; }
    if (t > 13.2 && t < 15.3) { p.browUp = 1; p.mouth = .35; p.brow = .6; p.ny = Math.sin((t - 13.2) * 2.4) * .25; }
    if (t > 15.3 && t < 17.4) { p.brow = .6; p.mouth = E.talkMouth(t) * .5; p.nx = .06; }
    if (t > 17.4) { p.brow = .8; p.nx = .12 * ss(17.4, 18, t); p.mouth = 0; p.blink = (t % 2.3) < .1; }
    heroes[h].setPose(p);

    // barber: behind his right shoulder, then working
    const work = t > 10.4 && t < 13.2, talk = (t > 5.2 && t < 7.4) || (t > 10.6 && t < 13.0) || (t > 13.3 && t < 15.2);
    const b = { raF: 1.0, reF: .7, raO: -.05, laF: .5, leF: .9, tx: .06, nx: .12, mouth: E.talkMouth(t + .3, talk), blink: ((t + 1) % 3.3) < .07 };
    if (t > 5.2 && t < 7.4) { b.raF = 1.2 + Math.sin(t * 5) * .15; b.reF = 1.5; b.browUp = 1; b.laF = .9; b.leF = 1.4; b.nz = .08; b.nx = 0; }
    if (work) { b.raF = 1.5 + Math.sin(t * 9) * .15; b.reF = .25 + Math.sin(t * 13) * .12; b.raO = -.25 + Math.sin(t * 4) * .2; b.ny = -.2 + Math.sin(t * 3) * .3; b.laF = 1.2 + Math.sin(t * 6) * .3; b.leF = 1.0; b.browUp = 1; }
    if (t > 13.2) { b.raF = .5; b.reF = .5; b.laF = 1.25; b.leF = .2; b.laO = -.1; b.browUp = 1; if (!talk) b.mouth = .25; }
    barber.setPose(b);
    barber.root.position.set(-.5, 0, -.42); barber.root.rotation.y = t > 5.2 && t < 7.4 ? .25 : .45;
    wait.setPose({ hy: -.5, llF: 1.5, rlF: 1.5, lk: 1.5, rk: 1.5, laF: 1.1, raF: 1.1, leF: .6, reF: .6, nx: t > 13.2 ? -.1 : .25, browUp: t > 13.2 ? 1 : 0, ny: t > 13.2 ? -.4 : 0 });
    paper.position.y = t > 13.2 ? .82 : .95;
    pole.material.map.offset.y = t * .4;
    for (const f of tufts) { const k = t - f.t0; f.b.visible = k > 0; if (k > 0) { const y = 1.32 - 1.6 * k * k; const fl = Math.max(.02, y); f.b.position.set(f.x * (1 + k * 1.2), k > .95 ? .015 : fl, f.z + Math.min(k, .95) * .55); f.b.rotation.set(f.r + Math.min(k, .95) * 5, f.r, 0); } }

    // ---------- cameras ----------
    let fov = 46, fx = {}, c;
    if (t < 3.1) { c = key([{ t: 0, p: [.5, 1.55, 3.3], l: [-.05, 1.12, -.3] }, { t: 3.1, p: [.35, 1.45, 2.7], l: [-.05, 1.1, -.3] }], t); }
    else if (t < 5.2) { c = key([{ t: 3.1, p: [.15, 1.2, 1.55], l: [-.03, 1.08, 0] }, { t: 5.2, p: [.12, 1.2, 1.35], l: [-.03, 1.08, 0] }], t); }
    else if (t < 7.4) { c = key([{ t: 5.2, p: [-.2, 1.5, 1.15], l: [-.47, 1.47, -.42] }, { t: 7.4, p: [-.23, 1.5, .95], l: [-.47, 1.48, -.42] }], t); fov = 42; }
    else if (t < 10.4) { c = key([{ t: 7.4, p: [.1, 1.35, 1.75], l: [-.1, 1.3, 0] }, { t: 10.4, p: [.08, 1.32, 1.5], l: [-.1, 1.3, 0] }], t); }
    else if (t < 13.2) { c = key([{ t: 10.4, p: [.3, 1.35, 1.95], l: [-.17, 1.08, 0] }, { t: 13.2, p: [.15, 1.3, 1.8], l: [-.17, 1.06, 0] }], t); }
    else if (t < 15.3) { c = key([{ t: 13.2, p: [.15, 1.35, 2.1], l: [-.14, 1.08, -.1] }, { t: 15.3, p: [.12, 1.32, 1.9], l: [-.14, 1.07, -.1] }], t); }
    else if (t < 17.4) { c = key([{ t: 15.3, p: [.06, 1.2, 1.2], l: [0, 1.06, 0] }, { t: 17.4, p: [.05, 1.2, 1.05], l: [0, 1.07, 0] }], t); fov = 44; }
    else { c = key([{ t: 17.4, p: [.05, 1.2, 1.3], l: [0, 1.14, 0] }, { t: 21, p: [.1, 1.3, 1.9], l: [-.05, 1.12, 0] }], t); fx.desat = .4 * ss(17.4, 17.8, t); }
    E.setCam(cam, c.p, c.l, fov); cam.updateProjectionMatrix();
    if (work) cam.position.x += Math.sin(t * 50) * .004;
    for (const f of [CUT1, CUT2]) if (t > f && t < f + .14) fx.flash = .6 * (1 - (t - f) / .14);
    if (t > 13.2 && t < 13.4) fx.flash = .7 * (1 - (t - 13.2) / .2);
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .1 && t < 3.1) E.hudShow('mission', { o: 1 - ss(2.9, 3.1, t), s: back(ss(.1, .4, t)) * .99 + .01 });
    if (t > 3.2 && t < 5.2) E.hudShow('me1', { o: ss(3.2, 3.35, t) * (1 - ss(5.05, 5.2, t)) });
    if (t > 5.3 && t < 7.4) E.hudShow('bar1', { o: ss(5.3, 5.45, t) * (1 - ss(7.25, 7.4, t)) });
    if (t > 7.4 && t < 10.4) {
      const sel = t < 8.8 ? 0 : t < 9.1 ? 1 : 2, lock = t > 9.5;
      opts.forEach((o, i) => { const on = i === sel; o.style.borderColor = on ? (lock ? '#ff5a4a' : '#ffd35a') : 'transparent'; o.style.background = on ? (lock ? 'rgba(190,30,30,.75)' : 'rgba(205,180,108,.25)') : 'none'; o.style.color = on ? '#fff' : '#9aa0b8'; o.textContent = (on ? '◄ ' : '') + OPT[i] + (on && lock ? ' ✓' : ''); });
      E.hudShow('menu', { o: 1 - ss(10.2, 10.4, t), s: back(ss(7.4, 7.7, t)) * .99 + .01, tx: t > 9.5 && t < 9.9 ? Math.sin(t * 80) * 8 : 0 });
    }
    if (t > 10.4 && t < 17.3) {
      const v = t < CUT1 ? lerp(100, 55, ss(10.5, CUT1, t)) : lerp(55, 2, ss(CUT1, 12.9, t));
      document.querySelector('.bar .fill').style.width = v + '%'; document.querySelector('.bar .v').textContent = Math.round(v) + '%';
      E.hudShow('hair', { o: ss(10.4, 10.55, t) * (1 - ss(17.1, 17.3, t)) * (v < 12 && Math.sin(t * 16) < 0 ? .5 : 1) });
    }
    if (t > 10.6 && t < 13.1) E.hudShow('bar2', { o: ss(10.6, 10.75, t) * (1 - ss(12.95, 13.1, t)) });
    if (t > 13.4 && t < 15.3) E.hudShow('bar3', { o: ss(13.4, 13.5, t) * (1 - ss(15.15, 15.3, t)) });
    if (t > 15.4 && t < 17.4) E.hudShow('me2', { o: ss(15.4, 15.5, t) * (1 - ss(17.25, 17.4, t)) });
    if (t > 17.5) E.hudShow('done', { o: 1, s: back(ss(17.5, 17.8, t)) * .99 + .01 });
    if (t > 18.5) E.hudShow('load', { o: ss(18.5, 18.75, t) });
  }

  ev(0, 'music', { sec: 'street' }); ev(.1, 'mission');
  ev(3.2, 'shout'); ev(5.3, 'mumble', { d: 1.7 });
  ev(7.4, 'blip'); ev(8.8, 'tick'); ev(9.1, 'tick'); ev(9.5, 'alert');
  ev(10.4, 'music', { sec: 'boss' });
  for (let s = 10.45; s < 13.1; s += .34) ev(s, 'buzz');
  ev(10.6, 'mumble', { d: 2.2 }); ev(CUT1, 'whoosh'); ev(CUT2, 'whoosh');
  ev(13.2, 'music', { sec: 'stop' }); ev(13.2, 'cloth'); ev(13.4, 'mumble', { d: 1.2 }); ev(14.6, 'heart');
  ev(15.4, 'mumble', { d: 1.3 });
  ev(17.4, 'music', { sec: 'sad' }); ev(17.5, 'achieve'); ev(18.5, 'loading'); ev(19.3, 'loading');
  return { DUR, EV, render };
}
