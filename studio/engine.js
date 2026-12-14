// PS2-era cutscene look, drawn in code with three.js.
// Low internal resolution, gouraud-lit flat colours, slight vertex snapping, fog,
// colour quantisation with dither, soft bilinear upscale. HUD is HTML on top.
import * as THREE from '/node_modules/three/build/three.module.js';
export { THREE };

THREE.ColorManagement.enabled = false;

export const W = innerWidth, H = innerHeight;
export const LOW_W = Math.round(W * 0.375 / 2) * 2, LOW_H = Math.round(H * 0.375 / 2) * 2;

// ---------- seeded random ----------
export function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// ---------- easing / keys ----------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const easeOut = k => 1 - (1 - k) * (1 - k);
export const back = k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
// keys: [{t, ...numbers or [x,y,z]}], smooth between keys
export function key(keys, t) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const k = ss(a.t, b.t, t), o = {};
      for (const n in a) {
        if (n === 't') continue;
        const va = a[n], vb = b[n] ?? va;
        o[n] = Array.isArray(va) ? va.map((v, j) => lerp(v, vb[j], k)) : lerp(va, vb, k);
      }
      return o;
    }
  }
  return keys[keys.length - 1];
}

// ---------- renderer + post ----------
let renderer, rt, postScene, postCam, postMat;
export function initRenderer() {
  const canvas = document.createElement('canvas');
  canvas.width = LOW_W; canvas.height = LOW_H;
  canvas.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:auto';
  document.getElementById('stage').appendChild(canvas);
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(LOW_W, LOW_H, false);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  rt = new THREE.WebGLRenderTarget(LOW_W, LOW_H);
  postMat = new THREE.ShaderMaterial({
    uniforms: { tex: { value: rt.texture }, desat: { value: 0 }, fade: { value: 0 }, flash: { value: 0 },
      tint: { value: new THREE.Vector3(1, 1, 1) }, red: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `
      uniform sampler2D tex; uniform float desat, fade, flash, red; uniform vec3 tint; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tex, vUv).rgb;
        float g = dot(c, vec3(.299, .587, .114));
        c = mix(c, vec3(g), desat);
        c = mix(c, vec3(g * 1.1, g * .25, g * .22), red);
        c *= tint;
        c += (h(floor(gl_FragCoord.xy)) - .5) / 30.;
        c = floor(c * 31. + .5) / 31.;
        vec2 d = vUv - .5; c *= 1. - dot(d, d) * .6;
        c = mix(c, vec3(1.), flash); c *= 1. - fade;
        gl_FragColor = vec4(c, 1.);
      }`,
    depthTest: false, depthWrite: false,
  });
  postScene = new THREE.Scene();
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));
  postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
}
export function draw(scene, camera, fx = {}) {
  renderer.setRenderTarget(rt);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  const u = postMat.uniforms;
  u.desat.value = fx.desat || 0; u.fade.value = fx.fade || 0; u.flash.value = fx.flash || 0; u.red.value = fx.red || 0;
  const t = fx.tint || [1, 1, 1]; u.tint.value.set(t[0], t[1], t[2]);
  renderer.render(postScene, postCam);
}

// ---------- materials ----------
const matCache = new Map();
function snap(m) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec2 sr = vec2(${(LOW_W / 2).toFixed(1)}, ${(LOW_H / 2).toFixed(1)});
        gl_Position.xy = floor(gl_Position.xy / gl_Position.w * sr + .5) / sr * gl_Position.w; }`);
  };
  return m;
}
export function mat(color, opts = {}) {
  if (typeof color === 'number' && !opts.map && !opts.emissive && !opts.noCache) {
    if (!matCache.has(color)) matCache.set(color, snap(new THREE.MeshLambertMaterial({ color })));
    return matCache.get(color);
  }
  const p = { color: opts.map ? 0xffffff : color, ...opts }; delete p.noCache;
  return snap(new THREE.MeshLambertMaterial(p));
}
export function glow(color) { return snap(new THREE.MeshBasicMaterial({ color })); }

export function canvasTex(w, h, drawFn, repeat = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.NoColorSpace;
  return t;
}
// noisy painted surface
export function noiseTex(base, amt = 18, seed = 1, size = 64, repeat = [1, 1]) {
  const r = mulberry(seed);
  return canvasTex(size, size, (g, w, h) => {
    const c = new THREE.Color(base);
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
      const n = (r() - .5) * amt;
      g.fillStyle = `rgb(${c.r * 255 + n | 0},${c.g * 255 + n | 0},${c.b * 255 + n | 0})`;
      g.fillRect(x, y, 2, 2);
    }
  }, repeat);
}
export function tileTex(a, b, n = 4, seed = 2, repeat = [1, 1]) {
  const r = mulberry(seed);
  return canvasTex(64, 64, (g, w, h) => {
    const s = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const k = (r() - .5) * 14, base = new THREE.Color((x + y) % 2 ? a : b);
      g.fillStyle = `rgb(${base.r * 255 + k | 0},${base.g * 255 + k | 0},${base.b * 255 + k | 0})`;
      g.fillRect(x * s, y * s, s, s);
    }
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1;
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
  }, repeat);
}
export function plaidTex(a, b, c) {
  return canvasTex(32, 32, (g, w, h) => {
    g.fillStyle = a; g.fillRect(0, 0, w, h);
    g.globalAlpha = .55; g.fillStyle = b;
    g.fillRect(0, 4, w, 6); g.fillRect(0, 20, w, 6); g.fillRect(4, 0, 6, h); g.fillRect(20, 0, 6, h);
    g.globalAlpha = .7; g.fillStyle = c; g.fillRect(0, 14, w, 2); g.fillRect(14, 0, 2, h);
  }, [2, 2]);
}
// Arabic sign text on a board
export function signTex(text, { bg = '#1d3b2a', fg = '#f4e6b0', w = 256, h = 96, font = 'Lalezar', size = 64 } = {}) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = fg; g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.direction = 'rtl'; g.fillText(text, w / 2, h / 2 + 4);
  });
}

// ---------- geometry helpers ----------
export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o;
}
export function cyl(rt_, rb, h, m, seg = 8, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt_, rb, h, seg), m); o.position.set(x, y, z); return o;
}
export function plane(w, h, m, x = 0, y = 0, z = 0, rx = 0, ry = 0) {
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); return o;
}
export function newScene(sky = 0x8fb0c8, fogNear = 8, fogFar = 40) {
  const s = new THREE.Scene(); s.background = new THREE.Color(sky);
  s.fog = new THREE.Fog(sky, fogNear, fogFar); return s;
}
export function lights(scene, { sky = 0xdde6ff, ground = 0x6a5a48, hemi = .75, sun = 0xfff1d6, sunI = .9, dir = [3, 6, 4] } = {}) {
  scene.add(new THREE.HemisphereLight(sky, ground, hemi));
  const d = new THREE.DirectionalLight(sun, sunI); d.position.set(...dir); scene.add(d); return d;
}
export function camera(fov = 40) { return new THREE.PerspectiveCamera(fov, W / H, .05, 120); }
export function setCam(cam, pos, look, fov) {
  cam.position.set(...pos); cam.lookAt(...look); if (fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
}

// ---------- people ----------
// faces +z, feet at origin, ~1.72 m tall. Pose fields (radians): hy hips drop, hx hry hips rot,
// tx ty torso, nx ny nz head, laF laO leF / raF raO reF arms (forward, out, elbow),
// llF llO lk / rlF rlO rk legs (forward, out, knee), mouth 0..1, brow (anger +)
const PI2 = Math.PI * 2;
export function makePerson(o = {}) {
  const skin = mat(o.skin ?? 0xc8946c), shirt = o.shirtMat ?? mat(o.shirt ?? 0x46628f),
    pants = mat(o.pants ?? 0x2b3140), shoe = mat(o.shoe ?? 0x1e1c1a), hair = mat(o.hair ?? 0x1c130e),
    dark = mat(0x150d0b), lip = mat(0x7a3a30);
  const root = new THREE.Group(); root.scale.setScalar(o.scale ?? .9);
  const hips = new THREE.Group(); hips.position.y = 1; root.add(hips);
  hips.add(box(.36, .16, .22, pants));
  const torso = new THREE.Group(); torso.position.y = .05; hips.add(torso);
  const belly = o.belly ? .06 : 0;
  { const tg = new THREE.Mesh(new THREE.CylinderGeometry(.215 + belly / 2, .185 + belly / 2, .52, 7), shirt);
    tg.position.set(0, .26, belly / 2); tg.scale.z = .62 + belly; torso.add(tg); }
  if (o.vest) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.222 + belly / 2, .195 + belly / 2, .42, 7), mat(o.vest)); v.position.set(0, .3, belly / 2); v.scale.z = .64 + belly; torso.add(v); }
  const neck = new THREE.Group(); neck.position.y = .54; torso.add(neck);
  neck.add(box(.1, .06, .1, skin, 0, .02, 0));
  const head = new THREE.Group(); head.position.y = .04; neck.add(head);
  { const hg = new THREE.Mesh(new THREE.SphereGeometry(.125, 8, 6), skin); hg.scale.set(1, 1.18, 1.04); hg.position.y = .14; head.add(hg);
    head.add(box(.16, .06, .14, skin, 0, .04, .03)); }
  const eyeL = box(.045, .03, .012, dark, .055, .165, .132), eyeR = box(.045, .03, .012, dark, -.055, .165, .132);
  const browL = box(.065, .016, .014, hair, .055, .205, .134), browR = box(.065, .016, .014, hair, -.055, .205, .134);
  const mouth = box(.075, .016, .012, lip, 0, .062, .118);
  head.add(eyeL, eyeR, browL, browR, mouth, box(.035, .05, .03, skin, 0, .115, .142));
  head.add(box(.03, .07, .05, skin, .13, .14, 0), box(.03, .07, .05, skin, -.13, .14, 0)); // ears
  if (o.glasses) { const gm = mat(0x222222); head.add(box(.22, .012, .012, gm, 0, .19, .14), box(.06, .045, .01, mat(0x9fb4c0), .055, .165, .14), box(.06, .045, .01, mat(0x9fb4c0), -.055, .165, .14)); }
  if (o.mustache) head.add(box(.11, .03, .02, mat(o.mustache), 0, .085, .128));
  if (o.beard) head.add(box(.25, .1, .2, mat(o.beard), 0, .03, .04));
  const hs = o.hairStyle ?? 'short';
  const cap = (r = 1.08, k = .5) => { const c = new THREE.Mesh(new THREE.SphereGeometry(.125 * r, 8, 5, 0, PI2, 0, Math.PI * k), hair); c.scale.set(1, 1.18, 1.04); c.position.set(0, .2, -.02); c.rotation.x = -.3; return c; };
  if (hs === 'short') { head.add(cap(1.08, .5), box(.2, .12, .05, hair, 0, .19, -.1)); }
  if (hs === 'messy') { head.add(cap(1.12, .52), box(.2, .14, .06, hair, 0, .19, -.1), box(.1, .06, .08, hair, .05, .31, .05), box(.09, .05, .07, hair, -.06, .31, -.02), box(.12, .04, .05, hair, .02, .25, .12)); }
  if (hs === 'bald') { head.add(box(.2, .08, .05, hair, 0, .16, -.115), box(.02, .06, .12, hair, .122, .16, -.05), box(.02, .06, .12, hair, -.122, .16, -.05)); }
  if (hs === 'cap') { const cm = mat(o.capColor ?? 0x4a4038); head.add(box(.28, .08, .3, cm, 0, .3, 0), box(.26, .02, .1, cm, 0, .27, .17), box(.26, .12, .05, hair, 0, .2, -.12)); }
  if (hs === 'scarf') { const sm = mat(o.scarf ?? 0x6b2f45); head.add(box(.3, .08, .3, sm, 0, .31, -.01), box(.045, .36, .26, sm, .14, .15, -.03), box(.045, .36, .26, sm, -.14, .15, -.03), box(.3, .36, .08, sm, 0, .15, -.13), box(.34, .16, .26, sm, 0, -.03, -.05), box(.24, .05, .04, sm, 0, .275, .115)); }
  function arm(side) {
    const sh = new THREE.Group(); sh.position.set(side * (.27 + belly / 2), .47, 0); torso.add(sh);
    sh.add(cyl(.058, .05, .3, shirt, 6, 0, -.15, 0));
    const el = new THREE.Group(); el.position.y = -.3; sh.add(el);
    el.add(cyl(.05, .042, .26, o.shortSleeve ? skin : shirt, 6, 0, -.13, 0));
    el.add(box(.085, .1, .06, skin, 0, -.31, 0));
    return { sh, el };
  }
  function leg(side) {
    const hp = new THREE.Group(); hp.position.set(side * .1, -.06, 0); hips.add(hp);
    hp.add(cyl(.085, .07, .46, pants, 6, 0, -.23, 0));
    const kn = new THREE.Group(); kn.position.y = -.46; hp.add(kn);
    kn.add(cyl(.07, .058, .42, pants, 6, 0, -.21, 0));
    kn.add(box(.12, .08, .25, shoe, 0, -.44, .05));
    return { hp, kn };
  }
  const L = arm(1), R = arm(-1), LL = leg(1), RL = leg(-1);
  if (o.skirt) hips.add(cyl(.2, .3, .82, mat(o.skirt), 8, 0, -.45, 0));
  if (o.cane) { const c = cyl(.02, .02, .9, mat(0x5a3a22), 6, 0, -.73, .05); R.el.add(c); }
  const api = {
    root, hips, torso, head, L, R, LL, RL, mouth, browL, browR, eyeL, eyeR,
    setPose(p = {}) {
      hips.position.y = 1 + (p.hy || 0); hips.rotation.set(p.hx || 0, p.hry || 0, 0);
      torso.rotation.set(p.tx || 0, p.ty || 0, p.tz || 0);
      head.rotation.set(p.nx || 0, p.ny || 0, p.nz || 0);
      L.sh.rotation.set(-(p.laF || 0), 0, (p.laO || 0) + .06); L.el.rotation.x = -(p.leF || 0);
      R.sh.rotation.set(-(p.raF || 0), 0, -(p.raO || 0) - .06); R.el.rotation.x = -(p.reF || 0);
      LL.hp.rotation.set(-(p.llF || 0), 0, (p.llO || 0)); LL.kn.rotation.x = p.lk || 0;
      RL.hp.rotation.set(-(p.rlF || 0), 0, -(p.rlO || 0)); RL.kn.rotation.x = p.rk || 0;
      mouth.scale.y = 1 + (p.mouth || 0) * 4;
      browL.rotation.z = -(p.brow || 0) * .5; browR.rotation.z = (p.brow || 0) * .5;
      browL.position.y = browR.position.y = .205 + (p.browUp || 0) * .02;
      const blink = p.blink ? .15 : 1; eyeL.scale.y = eyeR.scale.y = blink;
    },
  };
  api.setPose({});
  return api;
}
export function lerpPose(a, b, k) {
  const o = {}; const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const n of keys) o[n] = lerp(a[n] || 0, b[n] || 0, k);
  return o;
}
export function walkPose(ph, amt = 1) {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { llF: s * .42 * amt, rlF: -s * .42 * amt, lk: Math.max(0, -c) * .6 * amt, rk: Math.max(0, c) * .6 * amt,
    laF: -s * .3 * amt, raF: s * .3 * amt, leF: .25, reF: .25, hy: -Math.abs(s) * .025 * amt, ty: s * .05 * amt };
}
export function talkMouth(t, on = true) { return on ? Math.max(0, Math.sin(t * 22) * .5 + Math.sin(t * 13.3) * .4) : 0; }

// ---------- HUD (HTML over the picture) ----------
const hud = {}; let hudRoot;
export function hudInit() { hudRoot = document.getElementById('hud'); }
export function hudAdd(id, html, css, text) {
  const e = document.createElement('div'); e.innerHTML = html; e.style.cssText = 'position:absolute;display:none;' + css;
  if (text) e.dataset.text = text; hudRoot.appendChild(e); hud[id] = e; return e;
}
export function hudFrame() { for (const id in hud) hud[id].style.display = 'none'; }
export function hudShow(id, { o = 1, tx = 0, ty = 0, s = 1, rot = 0 } = {}) {
  const e = hud[id]; if (o <= 0) return; e.style.display = 'block'; e.style.opacity = o;
  e.style.transform = `translate(${tx}px,${ty}px) scale(${s}) rotate(${rot}deg)`;
}
export function hudSet(id, sel, html) { const n = sel ? hud[id].querySelector(sel) : hud[id]; n.innerHTML = html; }
export function hudTexts() {
  const out = [];
  for (const id in hud) {
    const e = hud[id]; if (e.style.display === 'none' || !e.dataset.text) continue;
    const r = e.getBoundingClientRect();
    out.push({ id, text: e.dataset.text, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, pass: e.dataset.pass === '1' });
  }
  return out;
}
