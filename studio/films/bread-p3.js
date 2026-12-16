// «مهمة: ادرس للامتحان» — لو حياتك لعبة PS2، الحلقة 3
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back, easeOut } = E;
  const PI = Math.PI;
  const DUR = 21;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  E.hudAdd('mission', '<div class="hd">★ مهمة جديدة ★</div><div class="bd">ادرس للامتحان</div><div style="font-size:44px;color:#cfc6b4;margin-top:6px">الامتحان: بكرا الساعة 8</div>', '', 'مهمة جديدة ادرس للامتحان الامتحان بكرا الساعة 8').className = 'panel mission';
  E.hudAdd('focus', '<div>التركيز <span class="v" style="color:#ff7b6b">100%</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', '', 'التركيز').className = 'panel bar';
  const clk = E.hudAdd('clock', '<div class="ps2p" style="direction:ltr;font-size:46px;color:#ffd35a">21:00</div>', 'right:50px;top:120px;padding:22px 28px', 'الساعة');
  clk.className = 'panel'; clk.dataset.pass = '1';
  E.hudAdd('notif', `<div style="display:flex;align-items:center;gap:24px"><div style="width:96px;height:96px;border-radius:20px;background:#2fa84f;border:4px solid #000;font-size:60px;text-align:center;line-height:100px">✉</div>
    <div><div style="font-size:40px;color:#f5d777">جروب الشباب</div><div style="font-size:62px;line-height:1.15">47 رسالة جديدة</div></div></div>`,
    'left:70px;width:940px;top:260px;box-sizing:border-box;padding:24px 34px', 'جروب الشباب 47 رسالة جديدة').className = 'panel';
  E.hudAdd('me1', '<div class="name">إنت</div>بس دقيقة وبرجع أدرس…<div class="tri"></div>', '', 'إنت بس دقيقة وبرجع أدرس').className = 'panel dlg';
  E.hudAdd('mom', '<div class="name">الإم</div>لسّا صاحي؟ خد شاي وكمّل يا حبيبي<div class="tri"></div>', '', 'الإم لسا صاحي؟ خد شاي وكمل يا حبيبي').className = 'panel dlg';
  E.hudAdd('warn', '<div class="hd">⚠ تحذير ⚠</div><div class="bd">النوم بيهاجم!</div>', '', 'تحذير النوم بيهاجم').className = 'panel mission';
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('tea', ach('تم استعمال: كاسة شاي', 'التركيز +100'), 'left:70px;width:940px;top:260px;box-sizing:border-box;padding:24px 34px', 'تم استعمال كاسة شاي التركيز +100').className = 'panel';
  const pg = E.hudAdd('pages', '<div style="font-size:40px;color:#f5d777">الصفحات</div><div class="n ps2p" style="direction:ltr;font-size:44px">0/300</div>', 'right:50px;top:270px;padding:16px 28px;text-align:center', 'الصفحات');
  pg.className = 'panel'; pg.dataset.pass = '1';
  E.hudAdd('grp', '<div class="name">جروب الصف</div>الأستاذ قال: الامتحان تأجّل للأسبوع الجاي<div class="tri"></div>', '', 'جروب الصف الأستاذ قال الامتحان تأجل للأسبوع الجاي').className = 'panel dlg';
  E.hudAdd('done', ach('إنجاز جديد', 'سهرت عالفاضي'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد سهرت عالفاضي').className = 'panel';

  // ---------------- bedroom ----------------
  const sc = E.newScene(0x14161e, 6, 18);
  const hemi = new THREE.HemisphereLight(0xc8c8ff, 0x3a2a20, .5); sc.add(hemi);
  const lampL = new THREE.PointLight(0xffd08a, 3, 4, 1.2); lampL.position.set(-.45, 1.25, -.1); sc.add(lampL);
  const phoneL = new THREE.PointLight(0x9ac8ff, 0, 1.6, 1.2); sc.add(phoneL);
  const sunL = new THREE.DirectionalLight(0xfff0d0, 0); sunL.position.set(2, 3, 3); sc.add(sunL);
  sc.add(plane(8, 8, mat(0, { map: E.tileTex('#c9b796', '#b8a483', 4, 81, [6, 6]) }), 0, 0, 0, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0xb8c8c0, 14, 82, 64, [3, 2]) });
  sc.add(plane(8, 3, wallM, 0, 1.5, -1.4), plane(8, 3, wallM, -2.0, 1.5, 0, 0, PI / 2), plane(8, 3, wallM, 2.0, 1.5, 0, 0, -PI / 2));
  const winM = new THREE.MeshBasicMaterial({ color: 0x14223e, fog: false });
  sc.add(box(1.0, 1.0, .05, mat(0xeeeeee), .95, 1.65, -1.39), plane(.88, .88, winM, .95, 1.65, -1.36));
  sc.add(box(.03, .88, .02, mat(0xeeeeee), .95, 1.65, -1.35));
  // posters + shelf
  sc.add(plane(.5, .7, mat(0, { map: E.canvasTex(32, 48, (g, w, h) => { g.fillStyle = '#2a3a8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd35a'; g.fillRect(4, 30, 24, 4); g.beginPath(); g.arc(16, 18, 8, 0, 7); g.fill(); }) }), -.8, 1.7, -1.38));
  sc.add(box(1.0, .04, .25, mat(0x6a4a2a), -1.0, 1.25, -1.25));
  for (let i = 0; i < 7; i++) sc.add(box(.06, .25 + (i % 3) * .04, .18, mat([0xa83a2a, 0x2a5a8a, 0xd8b04a, 0x3a7a4a][i % 4]), -1.4 + i * .1, 1.4, -1.25));
  // bed
  sc.add(box(1.0, .4, 2.0, mat(0x5a3a24), 1.45, .2, .2), box(.95, .14, 1.9, mat(0x8aa0c8), 1.45, .46, .2), box(.6, .12, .35, mat(0xeeeeee), 1.45, .58, -.6));
  // desk + chair
  const deskM = mat(0x7a5634);
  sc.add(box(1.3, .06, .62, deskM, 0, .74, -.05));
  for (const [x, z] of [[-.6, -.32], [.6, -.32], [-.6, .22], [.6, .22]]) sc.add(box(.05, .72, .05, deskM, x, .36, z));
  sc.add(box(1.2, .35, .03, deskM, 0, .55, .25));
  sc.add(box(.46, .05, .44, mat(0x2a2a2e), 0, .45, -.72), box(.46, .5, .05, mat(0x2a2a2e), 0, .72, -.95), cyl(.03, .03, .43, mat(0x555555), 6, 0, .22, -.72));
  // lamp
  sc.add(cyl(.08, .1, .03, mat(0x333333), 8, -.48, .79, -.2), cyl(.012, .012, .38, mat(0x333333), 6, -.48, .97, -.2));
  const shade = new THREE.Mesh(new THREE.ConeGeometry(.12, .14, 8, 1, true), glow(0xffe2a0)); shade.position.set(-.45, 1.17, -.14); sc.add(shade);
  // books
  for (let i = 0; i < 5; i++) sc.add(box(.3, .05, .22, mat([0xa83a2a, 0x2a5a8a, 0xd8b04a, 0x3a7a4a, 0x8a3a8a][i]), .42, .795 + i * .05, -.22));
  const pageM = mat(0xf2ecd8);
  const bookL = box(.22, .02, .3, pageM, -.11, .78, -.08), bookR = box(.22, .02, .3, pageM, .11, .78, -.08);
  bookL.rotation.z = -.08; bookR.rotation.z = .08; sc.add(bookL, bookR);
  const flip = box(.22, .005, .3, pageM); flip.position.set(0, .79, -.08); sc.add(flip); flip.geometry.translate(.11, 0, 0);
  // phone
  const phone = new THREE.Group(); phone.add(box(.07, .012, .14, mat(0x111111)));
  const phScr = box(.06, .004, .12, new THREE.MeshBasicMaterial({ color: 0x0a0a0a }), 0, .008, 0); phone.add(phScr); sc.add(phone);
  // tea
  const tea = new THREE.Group(); tea.add(cyl(.03, .025, .08, new THREE.MeshLambertMaterial({ color: 0xb85a20, transparent: true, opacity: .85 }), 8, 0, .04, 0), box(.1, .008, .1, mat(0xdddddd))); sc.add(tea);

  const guy = E.makePerson({ shirt: 0x7d8c9c, shortSleeve: true, pants: 0x34466e, hair: 0x1a120c, hairStyle: 'messy', skin: 0xc8946c });
  guy.root.position.set(0, .02, -.62); sc.add(guy.root);
  const mom = E.makePerson({ shirt: 0x4b5c7a, skirt: 0x3d4a66, pants: 0x3d4a66, hairStyle: 'scarf', scarf: 0x6b2f45, skin: 0xc28b63, scale: .85 });
  sc.add(mom.root);
  const cam = E.camera(42);
  const SIT = { hy: -.5, llF: 1.5, rlF: 1.5, lk: 1.5, rk: 1.5, llO: .08, rlO: .08, laF: .85, raF: .85, leF: .75, reF: .75, laO: .12, raO: .12, tx: .15, nx: .35 };

  const clockAt = t => t < 5.6 ? '21:00' : t < 10.6 ? '00:30' : t < 12.6 ? '03:40' : t < 14.6 ? '05:10' : '06:55';
  function render(t) {
    // ---------- guy ----------
    const p = { ...SIT };
    let phoneHand = false;
    if (t > 3.3 && t < 5.7) { phoneHand = true; p.raF = 1.25; p.reF = 1.5; p.raO = .25; p.nx = .2; p.tx = .02; p.ny = -.1; p.mouth = t > 3.9 ? .15 : 0; }
    if (t > 5.7 && t < 8.4) { p.ny = -ss(5.9, 6.3, t) * .7; p.nx = .05; p.tx = .05; p.mouth = t > 7.4 ? .2 : 0; p.browUp = .4; }
    if (t > 8.4 && t < 10.6) { const d = ss(8.6, 9.4, t); p.tx = lerp(.15, .62, d); p.nx = lerp(.35, .55, d); p.laF = lerp(.85, 1.25, d); p.raF = lerp(.85, 1.25, d); p.mouth = t < 9.0 ? ss(8.4, 8.6, t) * .8 : 0; p.blink = t > 8.8; }
    if (t > 10.6 && t < 12.6) { const lift = ss(10.9, 11.3, t) * (1 - ss(12.1, 12.5, t)); p.raF = lerp(.85, 1.9, lift); p.reF = lerp(.75, 1.7, lift); p.nx = lerp(.35, -.15, lift); p.tx = .05; p.browUp = 1; }
    if (t > 12.6 && t < 14.6) { p.nx = .4 + Math.sin(t * 9) * .08; p.tx = .2; p.raF = 1.0 + Math.sin(t * 14) * .25; p.reF = .9; p.brow = .8; }
    if (t > 14.6) { p.raF = 1.25; p.reF = 1.5; p.raO = .25; p.nx = .2; p.tx = .02; p.browUp = t > 15.3 ? 1 : 0; p.mouth = t > 15.3 ? .35 : 0; phoneHand = true; }
    if (t > 17.2) { p.raF = .9; p.reF = .8; p.nx = .05; p.tx = -.05; p.blink = (t % 1.1) < .08; }
    if (!(t > 8.8 && t < 10.6) && !p.blink) p.blink = (t % 3.1) < .07;
    guy.setPose(p);
    if (phoneHand && t < 17.2) { guy.R.el.add(phone); phone.position.set(0, -.36, .07); phone.rotation.set(PI / 2 + .3, 0, 0); }
    else { sc.add(phone); phone.position.set(.32, .78, .08); phone.rotation.set(0, .3, 0); }
    const buzz = (t > 3.1 && t < 3.8) || (t > 14.5 && t < 15.2);
    if (buzz && !phoneHand) phone.position.x += Math.sin(t * 90) * .006;
    const lit = (t > 3.1 && t < 5.7) || t > 14.5;
    phScr.material.color.set(lit ? 0x9ad0ff : 0x0a0a0a);
    phoneL.intensity = lit ? 1.6 : 0; const pp = new THREE.Vector3(); phone.getWorldPosition(pp); phoneL.position.copy(pp).add(new THREE.Vector3(0, .12, .1));
    flip.rotation.z = t > 12.6 && t < 14.6 ? -((t * 3) % 1) * PI : 0;

    // ---------- mom + tea ----------
    mom.root.visible = t > 5.6 && t < 8.6;
    const mw = ss(5.6, 6.3, t), mOut = ss(7.9, 8.6, t);
    mom.root.position.set(lerp(1.7, .62, mw) + mOut * .9, 0, -.3);
    mom.root.rotation.y = mOut > 0 ? PI / 2 : -PI / 2 + ss(6.3, 6.6, t) * -.3;
    const mWalk = (mw > 0 && mw < 1) || (mOut > 0 && mOut < 1);
    const give = ss(6.6, 7.2, t) * (1 - ss(7.5, 7.9, t));
    mom.setPose({ ...(mWalk ? E.walkPose(t * PI * 3, 1) : {}), laF: .55 + give * .35, leF: 1.0 - give * .3, mouth: E.talkMouth(t, t > 6.4 && t < 7.9), nx: .15, tx: .05 });
    if (t < 7.5 && t > 5.6) { mom.L.el.add(tea); tea.position.set(0, -.38, .08); tea.rotation.set(0, 0, 0); tea.visible = true; }
    else if (t > 10.9 && t < 12.4) { guy.R.el.add(tea); tea.position.set(0, -.37, .08); tea.rotation.set(-.4, 0, 0); tea.visible = true; }
    else { sc.add(tea); tea.position.set(-.25, .77, .05); tea.rotation.set(0, 0, 0); tea.visible = t > 7.5; }

    // ---------- light ----------
    const morning = ss(16.6, 18.5, t);
    winM.color.setRGB(lerp(.08, .75, morning), lerp(.13, .85, morning), lerp(.24, 1, morning));
    sunL.intensity = morning * .7; hemi.intensity = .5 + morning * .35;
    sc.background.setRGB(lerp(.08, .45, morning), lerp(.086, .45, morning), lerp(.118, .48, morning)); sc.fog.color.copy(sc.background);
    lampL.intensity = t > 8.8 && t < 10.6 ? 1.5 : 3;

    // ---------- camera ----------
    let fx = {};
    if (t < 3.2) { const c = key([{ t: 0, p: [.9, 1.6, 2.1], l: [0, 1.0, -.55] }, { t: 3.2, p: [.7, 1.5, 1.7], l: [0, 1.0, -.55] }], t); E.setCam(cam, c.p, c.l, 44); }
    else if (t < 5.7) { const c = key([{ t: 3.2, p: [.45, 1.32, .95], l: [0, 1.08, -.6] }, { t: 5.7, p: [.38, 1.3, .8], l: [0, 1.08, -.6] }], t); E.setCam(cam, c.p, c.l, 40); }
    else if (t < 8.4) { const c = key([{ t: 5.7, p: [-.75, 1.55, 1.85], l: [.3, 1.12, -.45] }, { t: 8.4, p: [-.6, 1.5, 1.65], l: [.3, 1.12, -.45] }], t); E.setCam(cam, c.p, c.l, 46); }
    else if (t < 10.6) { const c = key([{ t: 8.4, p: [-.95, 1.4, .95], l: [0, .9, -.45] }, { t: 10.6, p: [-.85, 1.35, .8], l: [0, .9, -.45] }], t); E.setCam(cam, c.p, c.l, 42); }
    else if (t < 12.6) { E.setCam(cam, [.45, 1.4, 1.4], [0, 1.05, -.55], 42); fx.flash = t < 10.75 ? .6 : 0; }
    else if (t < 14.6) { const u = ss(12.6, 14.6, t); E.setCam(cam, [.6 - u * .2, 1.45, 1.4 - u * .3], [0, 1.0, -.5], 44); cam.position.x += Math.sin(t * 40) * .01; }
    else if (t < 17.2) { const c = key([{ t: 14.6, p: [.42, 1.32, .9], l: [0, 1.1, -.6] }, { t: 17.2, p: [.36, 1.3, .75], l: [0, 1.1, -.6] }], t); E.setCam(cam, c.p, c.l, 40); }
    else { const c = key([{ t: 17.2, p: [.4, 1.35, 1.0], l: [0, 1.04, -.6] }, { t: 21, p: [.55, 1.45, 1.5], l: [0, 1.0, -.6] }], t); E.setCam(cam, c.p, c.l, 44); fx.desat = .35 * ss(17.2, 17.5, t); }
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .15 && t < 3.1) E.hudShow('mission', { o: 1 - ss(2.9, 3.1, t), s: back(ss(.15, .45, t)) * .99 + .01 });
    // focus bar
    let f = 100;
    if (t > .5) f = lerp(100, 82, ss(.5, 3.2, t));
    if (t > 3.2) f = lerp(82, 35, ss(3.3, 5.5, t));
    if (t > 5.7) f = lerp(35, 20, ss(5.7, 8.4, t));
    if (t > 8.4) f = lerp(20, 3, ss(8.5, 9.4, t));
    if (t > 10.6) f = lerp(3, 100, ss(10.7, 11.2, t));
    if (t > 12.6) f = lerp(100, 60, ss(12.6, 14.6, t));
    if (t > 14.6) f = lerp(60, 0, ss(15.2, 16.4, t));
    hudSetFocus(f);
    if (t > .3 && t < 17.2) E.hudShow('focus', { o: ss(.3, .5, t) * (f < 10 && Math.sin(t * 16) < 0 ? .5 : 1), tx: (t > 3.3 && t < 3.8) ? Math.sin(t * 80) * 6 : 0 });
    clk.firstElementChild.textContent = clockAt(t);
    const jump = [5.6, 10.6, 12.6, 14.6].some(j => t > j && t < j + .25);
    if (t > .3 && t < 17.2) E.hudShow('clock', { o: ss(.3, .5, t), s: jump ? 1.18 : 1 });
    if (t > 3.2 && t < 5.6) E.hudShow('notif', { o: ss(3.2, 3.35, t) * (1 - ss(5.4, 5.6, t)), ty: (1 - ss(3.2, 3.35, t)) * -40 });
    if (t > 3.6 && t < 5.7) E.hudShow('me1', { o: ss(3.6, 3.75, t) * (1 - ss(5.5, 5.7, t)) });
    if (t > 6.0 && t < 8.4) E.hudShow('mom', { o: ss(6.0, 6.15, t) * (1 - ss(8.2, 8.4, t)) });
    if (t > 8.6 && t < 10.6) E.hudShow('warn', { o: (1 - ss(10.4, 10.6, t)) * (Math.sin(t * 10) < -.6 ? .7 : 1), s: back(ss(8.6, 8.85, t)) * .99 + .01 });
    if (t > 10.7 && t < 12.6) E.hudShow('tea', { o: 1 - ss(12.4, 12.6, t), s: back(ss(10.7, 11.0, t)) * .99 + .01 });
    if (t > 12.6 && t < 17.2) {
      const n = Math.round(lerp(0, 300, ss(12.7, 14.5, t)));
      pg.querySelector('.n').textContent = n + '/300';
      E.hudShow('pages', { o: ss(12.6, 12.75, t) });
    }
    if (t > 15.0 && t < 17.2) E.hudShow('grp', { o: ss(15.0, 15.15, t) * (1 - ss(17.0, 17.2, t)) });
    if (t > 17.3) E.hudShow('done', { o: 1, s: back(ss(17.3, 17.6, t)) * .99 + .01 });
  }
  function hudSetFocus(f) {
    const fill = document.querySelector('.bar .fill'), v = document.querySelector('.bar .v');
    if (fill) fill.style.width = f + '%'; if (v) v.textContent = Math.round(f) + '%';
  }

  // ---------------- sound ----------------
  ev(0, 'music', { sec: 'home' }); ev(.15, 'mission');
  ev(3.1, 'alert'); ev(3.25, 'blip'); ev(3.6, 'mumble', { d: 1.4 });
  ev(5.6, 'tick'); ev(5.6, 'whoosh'); ev(5.7, 'door');
  for (let s = 5.65; s < 6.3; s += .3) ev(s, 'step');
  ev(6.0, 'mumble', { d: 1.8 });
  for (let s = 7.9; s < 8.6; s += .3) ev(s, 'step');
  ev(8.4, 'music', { sec: 'load' }); ev(8.5, 'yawn'); ev(8.6, 'alert'); ev(9.35, 'thud');
  ev(10.6, 'music', { sec: 'street' }); ev(10.6, 'tick'); ev(10.7, 'achieve');
  ev(12.6, 'tick'); ev(12.6, 'whoosh');
  for (let s = 12.7; s < 14.5; s += .33) ev(s, 'cloth');
  ev(14.6, 'tick'); ev(14.6, 'music', { sec: 'stop' }); ev(14.6, 'alert'); ev(15.0, 'blip');
  ev(17.2, 'music', { sec: 'sad' }); ev(17.3, 'achieve');
  return { DUR, EV, render };
}
