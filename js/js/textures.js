'use strict';

/* Procedural textures for original skins.
   Each generator returns a CanvasTexture used as map + roughnessMap. */
const SkinTextures = (() => {
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return { c, g: c.getContext('2d') };
  }

  function addPanelLines(g, w, h, color, step = 32) {
    g.strokeStyle = color; g.lineWidth = 1; g.globalAlpha = 0.55;
    for (let x = step; x < w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = step; y < h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.globalAlpha = 1;
  }

  function addNoise(g, w, h, alpha = 0.08) {
    const img = g.getImageData(0, 0, w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 255 * alpha;
      img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
    }
    g.putImageData(img, 0, 0);
  }

  function addRivets(g, w, h, color) {
    g.fillStyle = color; g.globalAlpha = 0.5;
    for (let x = 8; x < w; x += 14)
      for (let y = 8; y < h; y += 14) { g.beginPath(); g.arc(x, y, 0.9, 0, 6.3); g.fill(); }
    g.globalAlpha = 1;
  }

  function finish(c) {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }

  const skins = {};

  // F-16 — two-tone grey with panel lines
  skins.f16 = () => {
    const { c, g } = makeCanvas(512, 512);
    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#98a2b2'); grad.addColorStop(1, '#7d8794');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
    addPanelLines(g, 512, 512, '#4a5260', 40);
    addRivets(g, 512, 512, '#6a7484');
    addNoise(g, 512, 512, 0.06);
    return finish(c);
  };

  // Mirage 2000 — blue-grey
  skins.mirage = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#9ba8b8'; g.fillRect(0, 0, 512, 512);
    const grad = g.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, 'rgba(120,140,170,0.5)'); grad.addColorStop(1, 'rgba(160,175,195,0.4)');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
    addPanelLines(g, 512, 512, '#5a6478', 36);
    addRivets(g, 512, 512, '#7a8498');
    addNoise(g, 512, 512, 0.05);
    return finish(c);
  };

  // F-22 — dark stealth grey with angular panels
  skins.f22 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#4e5763'; g.fillRect(0, 0, 512, 512);
    // angular camo patches
    for (let i = 0; i < 30; i++) {
      g.fillStyle = `rgba(${60 + Math.random() * 20},${70 + Math.random() * 20},${80 + Math.random() * 20},0.6)`;
      g.beginPath();
      const x = Math.random() * 512, y = Math.random() * 512;
      g.moveTo(x, y);
      for (let k = 0; k < 4; k++) g.lineTo(x + (Math.random() - 0.5) * 80, y + (Math.random() - 0.5) * 80);
      g.closePath(); g.fill();
    }
    addPanelLines(g, 512, 512, '#2a3038', 48);
    addNoise(g, 512, 512, 0.04);
    return finish(c);
  };

  // F-14 — gull grey with white belly band
  skins.f14 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#8a97a6'; g.fillRect(0, 0, 512, 512);
    g.fillStyle = '#b8c4d0'; g.fillRect(0, 380, 512, 132);
    addPanelLines(g, 512, 512, '#4a5262', 40);
    addRivets(g, 512, 512, '#6a7484');
    addNoise(g, 512, 512, 0.06);
    return finish(c);
  };

  // J-11B — blue-grey Su-27 style camo
  skins.j11 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#6f8398'; g.fillRect(0, 0, 512, 512);
    // blue camo blotches
    for (let i = 0; i < 18; i++) {
      g.fillStyle = i % 2 ? 'rgba(90,110,140,0.6)' : 'rgba(120,140,170,0.5)';
      g.beginPath();
      g.ellipse(Math.random() * 512, Math.random() * 512, 40 + Math.random() * 60, 25 + Math.random() * 40, Math.random() * 6.3, 0, 6.3);
      g.fill();
    }
    addPanelLines(g, 512, 512, '#3e4a5c', 44);
    addNoise(g, 512, 512, 0.05);
    return finish(c);
  };

  // Su-27 — Russian blue-grey splinter
  skins.su27 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#7690a8'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 20; i++) {
      g.fillStyle = i % 2 ? 'rgba(70,90,120,0.55)' : 'rgba(140,160,185,0.45)';
      const x = Math.random() * 512, y = Math.random() * 512;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 60, y - 20);
      g.lineTo(x + 80, y + 30);
      g.lineTo(x + 20, y + 50);
      g.closePath(); g.fill();
    }
    addPanelLines(g, 512, 512, '#3a4658', 42);
    addNoise(g, 512, 512, 0.05);
    return finish(c);
  };

  // F-15 — air superiority blue-grey
  skins.f15 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#8d9bae'; g.fillRect(0, 0, 512, 512);
    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(110,125,150,0.5)'); grad.addColorStop(1, 'rgba(150,165,185,0.3)');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
    addPanelLines(g, 512, 512, '#4e5a6c', 40);
    addRivets(g, 512, 512, '#6a7688');
    addNoise(g, 512, 512, 0.05);
    return finish(c);
  };

  // MiG-31 — grey-white PVO
  skins.mig31 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#a8b0bc'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 12; i++) {
      g.fillStyle = 'rgba(140,150,165,0.4)';
      g.fillRect(Math.random() * 512, Math.random() * 512, 60 + Math.random() * 80, 30 + Math.random() * 40);
    }
    addPanelLines(g, 512, 512, '#5a6472', 44);
    addNoise(g, 512, 512, 0.06);
    return finish(c);
  };

  // MiG-25 — light grey
  skins.mig25 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#9aa4b2'; g.fillRect(0, 0, 512, 512);
    const grad = g.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'rgba(120,130,150,0.3)'); grad.addColorStop(1, 'rgba(170,180,195,0.3)');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
    addPanelLines(g, 512, 512, '#525c6a', 38);
    addRivets(g, 512, 512, '#6a7484');
    addNoise(g, 512, 512, 0.05);
    return finish(c);
  };

  // SR-71 — matte black with subtle panel lines
  skins.sr71 = () => {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = '#121418'; g.fillRect(0, 0, 512, 512);
    // heat-tint patches
    for (let i = 0; i < 8; i++) {
      g.fillStyle = 'rgba(40,35,30,0.3)';
      g.beginPath();
      g.ellipse(Math.random() * 512, Math.random() * 512, 60 + Math.random() * 80, 40 + Math.random() * 60, Math.random() * 6.3, 0, 6.3);
      g.fill();
    }
    addPanelLines(g, 512, 512, '#2a2c32', 50);
    addNoise(g, 512, 512, 0.03);
    return finish(c);
  };

  // Cache generated textures
  const cache = {};
  return {
    get(name) {
      if (!cache[name]) cache[name] = skins[name] ? skins[name]() : null;
      return cache[name];
    }
  };
})();
