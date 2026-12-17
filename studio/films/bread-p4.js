// «مهمة: صوّر صورة العيلة» — لو حياتك لعبة PS2، الحلقة 4
export function build(E) {
  const { THREE, mat, glow, box, cyl, plane, key, ss, clamp, lerp, back } = E;
  const PI = Math.PI;
  const DUR = 21;
  const EV = [];
  const ev = (t, type, extra = {}) => EV.push({ t, type, ...extra });

  // ---------------- HUD ----------------
  E.hudAdd('mission', '<div class="hd">★ مهمة جديدة ★</div><div class="bd">صوّر صورة العيلة</div><div style="font-size:44px;color:#cfc6b4;margin-top:6px">الشرط: الكل فاتح عيونه</div>', '', 'مهمة جديدة صور صورة العيلة الشرط الكل فاتح عيونه').className = 'panel mission';
  E.hudAdd('pat', '<div>الصبر <span class="v" style="color:#ff7b6b">100%</span></div><div class="track"><div class="fill" style="width:100%"></div></div>', '', 'الصبر').className = 'panel bar';
  const tr = E.hudAdd('try', '<div style="font-size:36px;color:#f5d777">المحاولة</div><div class="n ps2p" style="direction:ltr;font-size:44px">1</div>', 'right:50px;top:120px;padding:16px 30px;text-align:center', 'المحاولة');
  tr.className = 'panel'; tr.dataset.pass = '1';
  const fail = (txt) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#e85a4a,#8a1e1e);border:4px solid #000;border-radius:10px;font-size:76px;text-align:center;line-height:116px;color:#fff">✕</div>
    <div><div style="font-size:40px;color:#ff9a8a">المحاولة فشلت</div><div style="font-size:62px;line-height:1.15">${txt}</div></div></div>`;
  const pop = 'left:70px;width:940px;top:300px;box-sizing:border-box;padding:24px 34px';
  E.hudAdd('f1', fail('عمّك غمّض'), pop, 'المحاولة فشلت عمك غمض').className = 'panel';
  E.hudAdd('sitt', '<div class="name">ستّك</div>استنّى يا ستّي… بدي أظبط الحطّة<div class="tri"></div>', '', 'ستك استنى يا ستي بدي أظبط الحطة').className = 'panel dlg';
  E.hudAdd('f3', fail('الصغير هرب'), pop, 'المحاولة فشلت الصغير هرب').className = 'panel';
  E.hudAdd('mom1', '<div class="name">الإم</div>صوّر بالعرض! مش بالطول!<div class="tri"></div>', '', 'الإم صور بالعرض! مش بالطول!').className = 'panel dlg';
  const ach = (hd, bd) => `<div style="display:flex;align-items:center;gap:26px"><div style="width:110px;height:110px;background:linear-gradient(#ffd35a,#b8862a);border:4px solid #000;border-radius:10px;font-size:80px;text-align:center;line-height:118px;color:#3a2606">★</div>
    <div><div style="font-size:40px;color:#f5d777">${hd}</div><div style="font-size:62px;line-height:1.15">${bd}</div></div></div>`;
  E.hudAdd('ok', ach('المحاولة 24', 'صورة مثالية!'), pop, 'المحاولة 24 صورة مثالية!').className = 'panel';
  E.hudAdd('mom2', '<div class="name">الإم</div>يا حلاتها! بس… وين إنت فيها؟<div class="tri"></div>', '', 'الإم يا حلاتها! بس وين إنت فيها؟').className = 'panel dlg';
  E.hudAdd('done', ach('إنجاز جديد', 'المصوّر الرسمي: 0 صور إلك'), 'left:70px;width:940px;top:230px;box-sizing:border-box;padding:24px 34px', 'إنجاز جديد المصور الرسمي 0 صور إلك').className = 'panel';
  // phone screen frame for the POV shot
  E.hudAdd('pov', '<div style="position:absolute;inset:0;border:10px solid #111;border-radius:40px"></div><div style="position:absolute;left:50%;bottom:30px;width:110px;height:110px;margin-left:-55px;border-radius:50%;border:8px solid #fff"></div>',
    'left:90px;top:520px;width:900px;height:900px;box-sizing:border-box');

  // ---------------- living room ----------------
  const sc = E.newScene(0x3a3630, 7, 20);
  E.lights(sc, { sky: 0xfff2dc, ground: 0x6a5a48, hemi: 1.0, sun: 0xffe8c8, sunI: .8, dir: [2, 5, 6] });
  const lamp = new THREE.PointLight(0xffe0b0, 1.6, 6, 1.2); lamp.position.set(0, 2.5, .2); sc.add(lamp);
  sc.add(plane(10, 10, mat(0, { map: E.tileTex('#d6ccb8', '#c4b8a2', 4, 161, [8, 8]) }), 0, 0, 0, -PI / 2));
  sc.add(plane(2.8, 1.8, mat(0, { map: E.plaidTex('#8a2a2a', '#d8b04a', '#2a3a6a') }), 0, .005, -.6, -PI / 2));
  const wallM = mat(0, { map: E.noiseTex(0xe2d6bc, 12, 162, 64, [3, 2]) });
  sc.add(plane(10, 3.2, wallM, 0, 1.6, -2.15), plane(10, 3.2, wallM, -2.3, 1.6, 0, 0, PI / 2), plane(10, 3.2, wallM, 2.3, 1.6, 0, 0, -PI / 2));
  // window + curtains + a big framed family photo on the wall (everyone but him, of course)
  sc.add(box(1.0, 1.1, .05, mat(0xeeeeee), 1.5, 1.75, -2.13), plane(.88, .98, new THREE.MeshBasicMaterial({ color: 0xb8d4ec, fog: false }), 1.5, 1.75, -2.1));
  sc.add(box(.3, 1.5, .05, mat(0x8a2a3a), 1.0, 1.75, -2.08), box(.3, 1.5, .05, mat(0x8a2a3a), 2.0, 1.75, -2.08));
  sc.add(box(.8, .55, .04, mat(0xb8903a), -1.3, 2.05, -2.12), plane(.7, .45, mat(0, { map: E.noiseTex(0x7a8a6a, 40, 163, 16) }), -1.3, 2.05, -2.09));
  // couch
  const couchM = mat(0x7a4a3a);
  sc.add(box(2.0, .42, .7, couchM, 0, .21, -1.3), box(2.0, .55, .18, couchM, 0, .7, -1.6), box(.2, .3, .7, couchM, -1.1, .52, -1.3), box(.2, .3, .7, couchM, 1.1, .52, -1.3));
  // side table + plant
  sc.add(box(.4, .5, .4, mat(0x6a4a2a), -1.65, .25, -1.4), cyl(.1, .08, .2, mat(0xb85a3a), 8, -1.65, .6, -1.4));
  for (let i = 0; i < 5; i++) { const l = box(.06, .35, .02, mat(0x3a7a3a), -1.65 + Math.sin(i * 1.3) * .06, .85, -1.4 + Math.cos(i * 1.3) * .06); l.rotation.z = (i - 2) * .3; sc.add(l); }

  // the family
  const sitt = E.makePerson({ shirt: 0x3a3a4a, skirt: 0x2a2a3a, pants: 0x2a2a3a, hairStyle: 'scarf', scarf: 0xeeeeea, skin: 0xb8865e, scale: .8 });
  sitt.root.position.set(-.3, .02, -1.25);
  const mom = E.makePerson({ shirt: 0x4b5c7a, skirt: 0x3d4a66, pants: 0x3d4a66, hairStyle: 'scarf', scarf: 0x6b2f45, skin: 0xc28b63, scale: .85 });
  mom.root.position.set(.38, .02, -1.25);
  const dad = E.makePerson({ shirt: 0x6a7a5a, pants: 0x3a3a3a, hairStyle: 'short', hair: 0x2a2420, mustache: 0x1a120c, skin: 0xc28b63, glasses: true, scale: .92 });
  dad.root.position.set(.55, 0, -1.85);
  const amm = E.makePerson({ shirt: 0x8a6a4a, pants: 0x2a2a30, hairStyle: 'short', beard: 0x2a1e14, hair: 0x2a1e14, skin: 0xbf8a62, belly: true, scale: .92 });
  amm.root.position.set(-.6, 0, -1.85);
  const kid = E.makePerson({ shirt: 0xe8b83a, pants: 0x3a5a8a, hairStyle: 'messy', skin: 0xc8946c, scale: .55 });
  sc.add(sitt.root, mom.root, dad.root, amm.root, kid.root);
  const guy = E.makePerson({ shirt: 0x7d8c9c, shortSleeve: true, pants: 0x34466e, hair: 0x1a120c, hairStyle: 'messy', skin: 0xc8946c });
  guy.root.position.set(-.45, 0, .95); sc.add(guy.root);
  const phone = new THREE.Group(); phone.add(box(.08, .15, .012, mat(0x111111)));
  const scr = box(.07, .13, .004, new THREE.MeshBasicMaterial({ color: 0x9ad0ff }), 0, 0, -.008); phone.add(scr);
  guy.R.el.add(phone);
  const cam = E.camera(46);
  const SIT = { hy: -.5, llF: 1.5, rlF: 1.5, lk: 1.5, rk: 1.5, llO: .08, rlO: .08, laF: .4, raF: .4, leF: .9, reF: .9, laO: .12, raO: .12 };

  const SHOTS = [3.25, 5.45, 7.65, 9.65];
  const MONT = []; for (let s = 11.7; s < 12.95; s += .18) MONT.push(s);
  const PERFECT = 13.05;
  const flashes = [...SHOTS, ...MONT, PERFECT];
  const attempt = t => { if (t < SHOTS[1]) return 1; if (t < SHOTS[2]) return 2; if (t < SHOTS[3]) return 3; if (t < 11.6) return 4; if (t < PERFECT) return Math.min(23, 5 + Math.floor((t - 11.6) / .075)); return 24; };

  function render(t) {
    const pose = (p, o) => p.setPose(o);
    const smile = (ph) => ({ mouth: .18, blink: ((t + ph) % 3.1) < .07 });
    // grandma: fixes her scarf on attempt 2
    const fix = t > 5.5 && t < 7.6;
    pose(sitt, { ...SIT, ...smile(.4), tx: .08, nx: fix ? .1 : 0, laF: fix ? 2.4 : .4, leF: fix ? 2.0 : .9, raF: fix ? 2.4 : .4, reF: fix ? 2.0 : .9, laO: fix ? .3 : .12, raO: fix ? .3 : .12, mouth: fix ? E.talkMouth(t) * .6 : .18 });
    // mom: talks on attempt 4 and at the end
    const mTalk = (t > 9.75 && t < 11.6) || (t > 15.3 && t < 17.2);
    pose(mom, { ...SIT, ...smile(1.1), tx: .05, mouth: mTalk ? E.talkMouth(t) : .18, raF: mTalk ? 1.0 + Math.sin(t * 6) * .25 : .4, reF: mTalk ? .8 : .9, brow: t > 9.75 && t < 11.6 ? .5 : 0, browUp: t > 15.3 ? .6 : 0 });
    // dad: hand on mom's shoulder, standing
    pose(dad, { ...smile(2.0), laF: .3, raF: .9, reF: .5, tx: .05, nx: .05 });
    // uncle: blinks exactly on the shot
    const ublink = (t > 3.15 && t < 5.45) || ((t + .7) % 2.9) < .07;
    pose(amm, { ...smile(.9), blink: ublink, laF: .9, raF: .9, leF: 1.2, reF: 1.2, laO: -.1, raO: -.1, tx: -.03, nx: .03, mouth: t > 3.15 && t < 5.45 ? .05 : .2 });
    // kid: runs off on attempt 3, back for the montage
    let kx = 1.0, kz = -.8, kRun = false, kRot = 0;
    if (t > 7.5 && t < 11.7) { const k = ss(7.55, 8.3, t); kx = lerp(1.0, 2.8, k); kRun = k > 0 && k < 1; kRot = PI / 2; }
    if (t > 11.2 && t < 11.7) { const k = ss(11.2, 11.65, t); kx = lerp(2.8, 1.0, k); kRun = true; kRot = -PI / 2; }
    kid.root.position.set(kx, 0, kz); kid.root.rotation.y = kRun ? kRot : -.2;
    pose(kid, { ...(kRun ? E.walkPose(t * PI * 5, 1.3) : {}), ...smile(1.7), mouth: kRun ? .5 : .25, laO: kRun ? 0 : .3, raO: kRun ? 0 : .3 });
    // guy
    const gp = { laF: 1.35, raF: 1.35, leF: .35, reF: .35, laO: -.08, raO: -.08, tx: -.02, nx: -.05 };
    if (t > 11.6 && t < PERFECT) { gp.tx = .06 + Math.sin(t * 30) * .01; gp.brow = .8; }
    if (t > 15.2) { const d = ss(15.2, 15.6, t); gp.laF = lerp(1.35, .9, d); gp.raF = lerp(1.35, .9, d); gp.leF = lerp(.35, 1.2, d); gp.reF = lerp(.35, 1.2, d); gp.nx = .35 * d; gp.browUp = 1; gp.mouth = t > 16.0 ? .3 : 0; }
    if (t > 17.3) { gp.nx = .5; gp.tx = .12; gp.browUp = 0; gp.brow = -.3; gp.mouth = 0; gp.blink = (t % 2.7) < .09; }
    guy.setPose(gp);
    guy.root.rotation.y = PI;
    phone.position.set(0, -.36, .05);
    const land = (t > 10.5 && t < 15.2) ? ss(10.5, 10.9, t) : 0;
    phone.rotation.set(PI / 2 - .2, 0, land * PI / 2);
    const lastF = flashes.filter(f => t >= f).pop();
    scr.material.color.set(lastF !== undefined && t - lastF < .12 ? 0xffffff : 0x9ad0ff);

    // ---------- cameras ----------
    let fx = {}, fov = 46;
    const over = (k = 0) => E.setCam(cam, [.2, 1.72, 2.4 - k * .2], [.18, 1.05, -1.4]);
    if (t < 3.25) { const c = key([{ t: 0, p: [.25, 1.8, 2.9], l: [.18, 1.05, -1.4] }, { t: 3.25, p: [.2, 1.72, 2.4], l: [.18, 1.05, -1.4] }], t); E.setCam(cam, c.p, c.l); }
    else if (t < 5.45) { const c = key([{ t: 3.25, p: [-.3, 1.62, -.3], l: [-.6, 1.66, -1.85] }, { t: 5.45, p: [-.32, 1.6, -.45], l: [-.6, 1.66, -1.85] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else if (t < 7.65) { const c = key([{ t: 5.45, p: [-.15, 1.15, -.05], l: [-.3, .82, -1.25] }, { t: 7.65, p: [-.17, 1.13, -.2], l: [-.3, .82, -1.25] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else if (t < 9.65) { over(); fov = 50; }
    else if (t < 11.6) { const c = key([{ t: 9.65, p: [.5, 1.15, .3], l: [.38, .98, -1.25] }, { t: 11.6, p: [.48, 1.13, .15], l: [.38, .98, -1.25] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else if (t < PERFECT) { over(ss(11.6, PERFECT, t)); fov = 50; cam.position.x += Math.sin(t * 50) * .004; }
    else if (t < 15.2) { E.setCam(cam, [.15, 1.3, .8], [.15, 1.12, -1.4]); fov = 68; fx.tint = [1.05, 1.02, .95]; }
    else if (t < 17.3) { const c = key([{ t: 15.2, p: [-.35, 1.45, -.3], l: [-.45, 1.42, .95] }, { t: 17.3, p: [-.37, 1.44, -.1], l: [-.45, 1.42, .95] }], t); E.setCam(cam, c.p, c.l); fov = 44; }
    else { const c = key([{ t: 17.3, p: [-.3, 1.35, -.1], l: [-.45, 1.5, .95] }, { t: 21, p: [-.2, 1.4, -.55], l: [-.45, 1.5, .95] }], t); E.setCam(cam, c.p, c.l); fov = 46; fx.desat = .35 * ss(17.3, 17.6, t); }
    cam.fov = fov; cam.updateProjectionMatrix();
    if (lastF !== undefined && t - lastF < .15) fx.flash = .75 * (1 - (t - lastF) / .15);
    E.draw(sc, cam, fx);

    // ---------- HUD ----------
    if (t > .15 && t < 3.1) E.hudShow('mission', { o: 1 - ss(2.9, 3.1, t), s: back(ss(.15, .45, t)) * .99 + .01 });
    let pt = 100;
    if (t > 3.2) pt = lerp(100, 80, ss(3.3, 3.8, t));
    if (t > 5.4) pt = lerp(80, 62, ss(5.5, 6.0, t));
    if (t > 7.6) pt = lerp(62, 45, ss(7.7, 8.2, t));
    if (t > 9.6) pt = lerp(45, 30, ss(9.7, 10.2, t));
    if (t > 11.6) pt = lerp(30, 2, ss(11.7, 12.95, t));
    document.querySelector('.bar .fill').style.width = pt + '%'; document.querySelector('.bar .v').textContent = Math.round(pt) + '%';
    if (t > .3 && t < 17.3) E.hudShow('pat', { o: ss(.3, .5, t) * (1 - ss(17.1, 17.3, t)) * (pt < 10 && Math.sin(t * 16) < 0 ? .5 : 1) });
    const at = attempt(t); tr.querySelector('.n').textContent = at;
    const jump = flashes.some(f => t > f && t < f + .15);
    if (t > 3.1 && t < 17.3) E.hudShow('try', { o: ss(3.1, 3.25, t) * (1 - ss(17.1, 17.3, t)), s: jump ? 1.15 : 1 });
    if (t > 3.4 && t < 5.45) E.hudShow('f1', { o: 1 - ss(5.3, 5.45, t), s: back(ss(3.4, 3.65, t)) * .99 + .01 });
    if (t > 5.6 && t < 7.6) E.hudShow('sitt', { o: ss(5.6, 5.75, t) * (1 - ss(7.45, 7.6, t)) });
    if (t > 7.8 && t < 9.6) E.hudShow('f3', { o: 1 - ss(9.45, 9.6, t), s: back(ss(7.8, 8.05, t)) * .99 + .01 });
    if (t > 9.8 && t < 11.6) E.hudShow('mom1', { o: ss(9.8, 9.95, t) * (1 - ss(11.45, 11.6, t)) });
    if (t > PERFECT && t < 15.2) { E.hudShow('pov', { o: ss(PERFECT, PERFECT + .1, t) }); if (t > 13.3) E.hudShow('ok', { o: 1 - ss(15.05, 15.2, t), s: back(ss(13.3, 13.55, t)) * .99 + .01 }); }
    if (t > 15.3 && t < 17.3) E.hudShow('mom2', { o: ss(15.3, 15.45, t) * (1 - ss(17.15, 17.3, t)) });
    if (t > 17.4) E.hudShow('done', { o: 1, s: back(ss(17.4, 17.7, t)) * .99 + .01 });
  }

  ev(0, 'music', { sec: 'home' }); ev(.15, 'mission');
  for (const s of SHOTS) ev(s, 'click');
  ev(3.4, 'fail'); ev(5.6, 'mumble', { d: 1.8 });
  ev(7.6, 'whoosh'); for (let s = 7.6; s < 8.3; s += .18) ev(s, 'step'); ev(7.8, 'alert');
  ev(9.8, 'shout'); ev(10.5, 'cloth');
  ev(11.6, 'music', { sec: 'boss' }); for (const s of MONT) ev(s, 'click');
  ev(PERFECT, 'click'); ev(PERFECT, 'music', { sec: 'street' }); ev(13.3, 'achieve'); ev(13.4, 'cheer');
  ev(15.2, 'music', { sec: 'stop' }); ev(15.3, 'mumble', { d: 1.8 });
  ev(17.3, 'music', { sec: 'sad' }); ev(17.4, 'achieve');
  return { DUR, EV, render };
}
