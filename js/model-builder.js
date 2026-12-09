'use strict';

const dark = new THREE.MeshStandardMaterial({ color: 0x14171c, metalness: 0.7, roughness: 0.5 });
const glassMat = new THREE.MeshStandardMaterial({
  color: 0x9a7420, metalness: 0.95, roughness: 0.08, envMapIntensity: 2.2
});

function addFin(m, f, paint) {
  const sh = new THREE.Shape();
  const ct = f.c * 0.45;
  sh.moveTo(f.c / 2, 0); sh.lineTo(-f.c / 2, 0);
  sh.lineTo(f.c / 2 - f.sw - ct, f.h); sh.lineTo(f.c / 2 - f.sw, f.h);
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25, bevelSegments: 1 });
  geo.translate(0, 0, -0.3);
  (f.z ? [1, -1] : [0]).forEach(side => {
    const fin = new THREE.Mesh(geo, paint);
    fin.position.set(f.x, 2.5, f.z * side);
    fin.rotation.x = (f.cant || 0) * side;
    m.add(fin);
  });
}

function buildJet(j) {
  const S = SHAPES[j.style], P = S.pts;
  const g = new THREE.Group(), m = new THREE.Group(); g.add(m);
  const isDark = j.style === 'sr71';

  // Build skin texture from the jet's unique skin
  const tex = SkinTextures.get(j.skin);
  const paint = new THREE.MeshStandardMaterial({
    color: isDark ? 0xffffff : 0xffffff,
    map: tex || null,
    metalness: isDark ? 0.35 : 0.55,
    roughness: isDark ? 0.55 : 0.42,
    envMapIntensity: 1.15
  });
  // Tint base if texture missing
  if (!tex) paint.color = new THREE.Color(j.body);

  // Wing/body plan-form
  const sh = new THREE.Shape();
  P.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y));
  for (let i = P.length - 2; i >= 1; i--) sh.lineTo(P[i][0], -P[i][1]);
  const eg = new THREE.ExtrudeGeometry(sh, {
    depth: 0.8, bevelEnabled: true, bevelThickness: 0.45, bevelSize: 0.45,
    bevelSegments: 2, curveSegments: 1
  });
  eg.rotateX(Math.PI / 2); eg.translate(0, 0.4, 0);
  m.add(new THREE.Mesh(eg, paint));

  // Fuselage lathe body
  const xt = P[P.length - 1][0], xn = P[0][0], pr = [];
  for (let i = 0; i <= 30; i++) {
    const t = i
