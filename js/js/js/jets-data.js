'use strict';

const SHAPES = {
  viper:   { pts:[[68,0],[40,-4],[24,-7],[10,-16],[-4,-34],[-16,-34],[-22,-9],[-34,-9],[-44,-22],[-49,-22],[-47,-6],[-49,-5],[-49,0]], tip:4, R:7, ns:.6, cp:[30,13], eng:[[-49,0]], ik:[30,-5,0,14,5,9], fin:{x:-30,z:0,h:17,c:20,sw:10} },
  delta:   { pts:[[66,0],[46,-3],[38,-5],[33,-15],[28,-15],[26,-7],[18,-8],[-40,-42],[-44,-40],[-42,-8],[-50,-5],[-50,0]], tip:7, R:7, ns:.62, cp:[32,11], eng:[[-50,0]], ik:[10,-1,7,18,6,4], fin:{x:-36,z:0,h:17,c:22,sw:12} },
  stealth: { pts:[[70,0],[48,-5],[30,-10],[14,-12],[-6,-36],[-16,-36],[-26,-12],[-30,-12],[-42,-26],[-50,-24],[-48,-8],[-52,-6],[-52,0]], tip:4, R:8, ns:.62, cp:[38,13], eng:[[-52,-7],[-52,7]], ik:[26,-2,7,14,5,4], fin:{x:-36,z:10,h:15,c:16,sw:7,cant:.5} },
  flanker: { pts:[[72,0],[52,-3],[32,-8],[16,-14],[0,-40],[-14,-42],[-18,-16],[-30,-14],[-38,-24],[-48,-22],[-46,-8],[-52,-6],[-52,0]], tip:4, R:8, ns:.62, cp:[42,12], eng:[[-52,-7],[-52,7]], ik:[24,-4,7,14,5,5], fin:{x:-40,z:13,h:19,c:18,sw:8} },
  tomcat:  { pts:[[66,0],[44,-4],[28,-9],[20,-13],[-6,-46],[-18,-46],[-24,-16],[-34,-14],[-44,-28],[-52,-26],[-50,-8],[-54,-6],[-54,0]], tip:4, R:9, ns:.6, cp:[36,12], eng:[[-54,-7],[-54,7]], ik:[22,-4,8,16,5,5], fin:{x:-42,z:13,h:17,c:18,sw:8,cant:.1} },
  eagle:   { pts:[[68,0],[46,-4],[28,-9],[16,-12],[-2,-42],[-10,-42],[-20,-12],[-26,-12],[-38,-24],[-46,-24],[-46,-8],[-50,-6],[-50,0]], tip:4, R:8, ns:.62, cp:[38,12], eng:[[-50,-7],[-50,7]], ik:[22,-2,7,14,6,4], fin:{x:-34,z:12,h:19,c:18,sw:8} },
  foxbat:  { pts:[[70,0],[50,-3],[34,-8],[26,-14],[12,-14],[2,-44],[-20,-44],[-24,-14],[-30,-14],[-38,-26],[-48,-26],[-48,-10],[-52,-8],[-52,0]], tip:5, R:8, ns:.65, cp:[44,11], eng:[[-52,-8],[-52,8]], ik:[26,0,10,18,8,6], fin:{x:-40,z:13,h:19,c:20,sw:9,cant:.2} },
  sr71:    { pts:[[88,0],[58,-2],[34,-7],[18,-12],[-34,-48],[-44,-48],[-46,-24],[-62,-22],[-62,-14],[-48,-12],[-54,-6],[-54,0]], tip:4, R:6.5, ns:.45, cp:[52,9], eng:[[-62,-18],[-62,18]], nac:true, fin:{x:-50,z:18,h:14,c:22,sw:10,cant:.2} }
};

/* Original real-world liveries:
   - F-16: two-tone grey (USAF)
   - Mirage 2000: blue-grey (Armée de l'Air)
   - F-22: dark matte grey stealth
   - F-14: gull grey / white (VF-84 Jolly Rogers style)
   - J-11B: Su-27 style blue-grey camo
   - Su-27: blue-grey splinter camo (Russian)
   - F-15: air superiority blue-grey
   - MiG-31: grey-white (Russian PVO)
   - MiG-25: light grey
   - SR-71: matte black
*/
const jets = [
  { rank:10, name:'F-16 FIGHTING FALCON', country:'USA',    flag:'US', m:2.05, kmh:'2,178 km/h', body:'#8b95a4', trim:'#38bdf8', style:'viper',   skin:'f16'   },
  { rank:9,  name:'MIRAGE 2000',          country:'FRANCE', flag:'FR', m:2.20, kmh:'2,336 km/h', body:'#9aa6b4', trim:'#60a5fa', style:'delta',   skin:'mirage'},
  { rank:8,  name:'F-22 RAPTOR',          country:'USA',    flag:'US', m:2.25, kmh:'2,414 km/h', body:'#5d6673', trim:'#a78bfa', style:'stealth', skin:'f22'   },
  { rank:7,  name:'F-14 TOMCAT',          country:'USA',    flag:'US', m:2.34, kmh:'2,485 km/h', body:'#8a97a6', trim:'#f472b6', style:'tomcat',  skin:'f14'   },
  { rank:6,  name:'J-11B DRAGON',         country:'CHINA',  flag:'CN', m:2.35, kmh:'2,500 km/h', body:'#6f8398', trim:'#f87171', style:'flanker', skin:'j11'   },
  { rank:5,  name:'SU-27 FLANKER',        country:'RUSSIA', flag:'RU', m:2.35, kmh:'2,500 km/h', body:'#7690a8', trim:'#facc15', style:'flanker', skin:'su27'  },
  { rank:4,  name:'F-15 EAGLE',           country:'USA',    flag:'US', m:2.50, kmh:'2,655 km/h', body:'#7f8d9e', trim:'#4ade80', style:'eagle',   skin:'f15'   },
  { rank:3,  name:'MIG-31 FOXHOUND',      country:'RUSSIA', flag:'RU', m:2.83, kmh:'3,000 km/h', body:'#6c7b8c', trim:'#2dd4bf', style:'foxbat',  skin:'mig31' },
  { rank:2,  name:'MIG-25 FOXBAT',        country:'RUSSIA', flag:'RU', m:3.20, kmh:'3,395 km/h', body:'#76849a', trim:'#fb923c', style:'foxbat',  skin:'mig25' },
  { rank:1,  name:'SR-71 BLACKBIRD',      country:'USA',    flag:'US', m:3.30, kmh:'3,530 km/h', body:'#1a1c20', trim:'#fde047', style:'sr71',    skin:'sr71'  }
];
const MAX_M = 3.4;

function flagURL(code) {
  const c = document.createElement('canvas'); c.width = 60; c.height = 40;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 60, 40);
  if (code === 'US') {
    for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#fff' : '#dc2626'; g.fillRect(0, i * 40 / 7, 60, 40 / 7 + 1); }
    g.fillStyle = '#1e3a8a'; g.fillRect(0, 0, 29, 22); g.fillStyle = '#fff';
    for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { g.beginPath(); g.arc(5 + q * 6.5, 5 + r * 6, 1.4, 0, 6.3); g.fill(); }
  } else if (code === 'RU') {
    ['#fff', '#1d4ed8', '#dc2626'].forEach((c2, i) => { g.fillStyle = c2; g.fillRect(0, i * 40 / 3, 60, 14); });
  } else if (code === 'FR') {
    ['#1d4ed8', '#fff', '#dc2626'].forEach((c2, i) => { g.fillStyle = c2; g.fillRect(i * 20, 0, 21, 40); });
  } else if (code === 'CN') {
    g.fillStyle = '#dc2626'; g.fillRect(0, 0, 60, 40); g.fillStyle = '#facc15';
    g.beginPath(); g.arc(15, 14, 7, 0, 6.3); g.fill();
    [[27, 6], [31, 12], [31, 19], [27, 25]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 2.2, 0, 6.3); g.fill(); });
  }
  return c.toDataURL();
}
const flags = {}; ['US', 'RU', 'FR', 'CN'].forEach(c => flags[c] = flagURL(c));
