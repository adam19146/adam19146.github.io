// صورة بروفايل: البطل بستايل PS2 داخل دائرة "respawn"
export function build(E) {
  const { THREE, mat, box } = E;
  const sc = new THREE.Scene();
  sc.background = new THREE.Color(0x182254);
  sc.add(new THREE.HemisphereLight(0xdfe6ff, 0x2a2040, .85));
  const k = new THREE.DirectionalLight(0xffe2b8, 1.2); k.position.set(1.5, 2, 3); sc.add(k);
  const rim = new THREE.DirectionalLight(0x6aa8ff, 1.0); rim.position.set(-2, 1.5, -2); sc.add(rim);
  const guy = E.makePerson({ shirt: 0x9a2f3a, pants: 0x34466e, hair: 0x1a120c, hairStyle: 'messy', skin: 0xc8946c });
  sc.add(guy.root);
  const pad = new THREE.Group(); pad.add(box(.16, .05, .08, mat(0x1e1e22)), box(.05, .05, .09, mat(0x1e1e22), -.07, -.01, .04), box(.05, .05, .09, mat(0x1e1e22), .07, -.01, .04), box(.02, .012, .02, mat(0xd04a3a), .04, .03, -.01), box(.02, .012, .02, mat(0x3ab0e0), .055, .03, .01));
  // no controller in the portrait
  guy.setPose({ laF: .05, raF: .05, leF: .1, reF: .1, nx: -.04, ny: .15, mouth: .1, browUp: .6 });
  guy.root.rotation.y = -.25; guy.root.updateMatrixWorld(true);
  const a = new THREE.Vector3(0, -.33, .03), b = new THREE.Vector3(0, -.33, .03);
  guy.L.el.localToWorld(a); guy.R.el.localToWorld(b); pad.position.copy(a.add(b).multiplyScalar(.5)); pad.rotation.set(-.9, -.25, 0);
  const cam = new THREE.PerspectiveCamera(32, 1, .05, 50);
  E.hudAdd('ring', `<svg width="1080" height="1080" viewBox="0 0 1080 1080">
    <defs><radialGradient id="g" cx="50%" cy="45%" r="62%"><stop offset=".55" stop-color="#05081a" stop-opacity="0"/><stop offset="1" stop-color="#05081a" stop-opacity=".9"/></radialGradient></defs>
    <rect width="1080" height="1080" fill="url(#g)"/>
    <circle cx="540" cy="540" r="455" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="40" stroke-dasharray="2600 259" transform="rotate(-58 540 540)"/>
    <circle cx="540" cy="540" r="455" fill="none" stroke="#cdb46c" stroke-width="24" stroke-dasharray="2600 259" transform="rotate(-58 540 540)"/>
    <g transform="rotate(-58 540 540) translate(995 540)"><polygon points="-44,-10 44,-10 0,52" fill="#cdb46c" stroke="#000" stroke-opacity=".55" stroke-width="6"/></g>
  </svg>`, 'left:0;top:0;width:1080px;height:1080px');
  function render() { cam.position.set(.28, 1.62, 1.75); cam.lookAt(.0, 1.47, 0); E.draw(sc, cam, {}); E.hudShow('ring'); }
  return { DUR: 1, EV: [], render };
}
