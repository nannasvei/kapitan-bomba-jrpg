const PAL = {
  k: "#111111", s: "#c8ccd2", S: "#8d939b", v: "#2a2d33", o: "#f4a24a", O: "#c9772c",
  w: "#f2f2f2", W: "#c9cdd6", r: "#d62828", g: "#5d7a35", G: "#3f5524", u: "#6b7d3a",
  U: "#4b5a27", b: "#6b2e22", n: "#45484f", p: "#f0c9a8", y: "#ffd23f", B: "#a01010",
  x: "#7b3fa0", X: "#4d2468", m: "#ff7fb0", e: "#ff2020", c: "#1d1d24", C: "#3c3c4c",
  h: "#e8e8e8", q: "#ff8fd0", l: "#8fd0ff", f: "#e8c49a", a: "#d9622b", t: "#8a5a2b",
  T: "#5a3a1a", z: "#2a7de1", Z: "#f0b030", i: "#b0e0ff"
};

const SPR = {
  bomba: [
    "....kkkkkk......",
    "...kssssssk.....",
    "...kssssssSk....",
    "...kssssssSk....",
    "..kkvvvvvvvkk...",
    "..kovvvvvvvok...",
    "..koooooooooookk",
    "...koooooooOOOk.",
    "...kooookkook...",
    "....kkOOOkk.....",
    "...kwrwwwrwk....",
    "..kwwwwkwwwwk...",
    "..kwwwkkwwwwk...",
    "...kbbbbbbbk....",
    "...knnk.knnk....",
    "...kkkk.kkkk...."
  ],
  bak: [
    ".....kkkkk......",
    "....kgggggk.....",
    "...kgggggggk....",
    "...kgggggggGk...",
    "...kvvvvvvvvk...",
    "....kpppppppk...",
    "....kppppppppkk.",
    "....kpppkkpk....",
    ".....kpppk......",
    "....kuUkkUuk....",
    "....kuwuuwuk....",
    "....kuuUUuuk....",
    "....kuuuuuuk....",
    "....kbbwbbbk....",
    "....knnk.knnk...",
    "....kkkk.kkkk..."
  ],
  sram: [
    "....kkkkkkk.....",
    "...kgggggggk....",
    "..kgggggggggk...",
    "..kgggggggggGk..",
    "..kvvvvvvvvvvk..",
    "..kooooooooook..",
    "..koooooooooookk",
    "..koookkkkooook.",
    "..kookooookook..",
    "...kkooooookk...",
    "..kuUuwuuwuUuk..",
    ".kuuuuuUUuuuuuk.",
    ".kuuuuuuuuuuuuk.",
    "..kbbbwbbbbbbk..",
    "..knnnk..knnnk..",
    "..kkkkk..kkkkk.."
  ],
  sram_krew: [
    "....kkkkkkk.....",
    "...kgggBgggk....",
    "..kggBgggBggk...",
    "..kgBgggggBgGk..",
    "..kvvvvvvvvvvk..",
    "..koBooooBoook..",
    "..kBooooBooooBkk",
    "..koookkkkBook.",
    "..kBokooooBook..",
    "...kkoooBookk...",
    "..kuBuwuuwBUuk..",
    ".kuuBuuUUuBuuuk.",
    ".kuuuuBuuuuuBuk.",
    "..kbbbwbbbbbbk..",
    "..knnnk..knnnk..",
    "..kkkkk..kkkkk.."
  ],
  admiral: [
    "...kkkkkkkkk....",
    "...kwwwgggwwk...",
    "...kwwgyygwwk...",
    "....kwwgggwk....",
    "....krwrwrwk....",
    "...kpppppppk....",
    "..kqqqkpkqqqk...",
    "..kqqqkpkqqqkk..",
    "..khpppppppphk..",
    "..khhhhhhhhhhk..",
    ".khhhhhhhhhhhhk.",
    ".kwwrygrlywwwwk.",
    ".kwwwwwwwwwwwwk.",
    ".kwwwwywwywwwwk.",
    "..knnnk..knnnk..",
    "..kkkkk..kkkkk.."
  ],
  torpeda: [
    "....kkkkkk......",
    "...kssssssk.....",
    "...kssssssSk....",
    "...kssssssSk....",
    "..kkvvvvvvvkk...",
    "..kavvvvvvvak...",
    "..kaooooooooookk",
    "..kaoooooooOOOk.",
    "...kaoookkook...",
    "....kkaaaak.....",
    "...kwrwwwrwk....",
    "..kwwwwwwwwwk...",
    "..kwwwwwwwwwwk..",
    "...kbbbbbbbk....",
    "...knnk.knnk....",
    "...kkkk.kkkk...."
  ],
  zolnierz: [
    ".....kkkkk......",
    "....kgggggk.....",
    "...kgggggggk....",
    "...kgggggggGk...",
    "...kvvvvvvvvk...",
    "....kfffffffk...",
    "....kffffffffkk.",
    "....kfffkkfk....",
    ".....kfffk......",
    "....kuUkkUuk....",
    "....kuwuuwuk....",
    "....kuuUUuuk....",
    "....kuuuuuuk....",
    "....kbbwbbbk....",
    "....knnk.knnk...",
    "....kkkk.kkkk..."
  ],
  kantyna: [
    ".....kkkkk......",
    "....kyyyyyk.....",
    "...kyyyyyyyk....",
    "...kyfffffyk....",
    "...kfkffkfffk...",
    "...kfffffffk....",
    "...kffmmmffk....",
    "....kfffffk.....",
    "...kwwwwwwwk....",
    "..kmwwwwwwwmk...",
    "..kmwwrrrwwmk...",
    "...kwwwwwwwk....",
    "...kwwwwwwwk....",
    "...kmmmmmmmk....",
    "....kfk.kfk.....",
    "....kkk.kkk....."
  ],
  kosmita: [
    "......kk.kk.....",
    ".....kxk.kxk....",
    "....kxxxxxxxk...",
    "...kxxxxxxxxxk..",
    "...kxkkxxxkkxk..",
    "...kxkkxxxkkxk..",
    "...kxxxxxxxxxk..",
    "....kxxmmmxxk...",
    ".....kkkkkkk....",
    "....kwwrrwwk....",
    "...kbbwrrwbbk...",
    "...kbbbrrbbbk...",
    "....kbbbbbbk....",
    "....kXk..kXk....",
    "....kXk..kXk....",
    "...kkk....kkk..."
  ],
  analbis: [
    "....kk....kk....",
    "...kck....kck...",
    "...kcCkkkkCck...",
    "..kcccccccccck..",
    "..kcekcccckeck..",
    "..kcccccccccck..",
    "..kxkcccccckxk..",
    "..kxxkkcckkxxk..",
    "...kxk.kk.kxk...",
    "..kcCCCCCCCCck..",
    ".kckccccccccckck",
    ".kc.kCCCCCCk.ck.",
    "....kccccccck...",
    "....kcCCCCCck...",
    "...kck....kck...",
    "..kkk......kkk.."
  ],
  szpieg: [
    ".....kkkkk......",
    "....kcccccck....",
    "...kcccccccck...",
    "...kcckkkkcck...",
    "...kckmmkmmkck..",
    "...kckkkkkkkck..",
    "...kcckkkkkcck..",
    "....kccccccck...",
    "...kcccccccccck.",
    "..kcccCcccCcccck",
    "..kcccCcccCccck.",
    "..kcccccccccccck",
    "...kcccccccccck.",
    "...kcccccccccck.",
    "....kck...kck...",
    "....kkk...kkk..."
  ],
  archeolog: [
    ".....kkkkk......",
    "....kyyyyyk.....",
    "...kyyyyyyyk....",
    "..kkkkkkkkkkk...",
    "....kfffffffk...",
    "....kfkffkffk...",
    "....kffffffffkk.",
    "....kfffkkfk....",
    ".....kfffk......",
    "....kZZZZZZk....",
    "...kZZwZZwZZk...",
    "...kZZZZZZZZk...",
    "....kZZZZZZk....",
    "....knnnnnnk....",
    "....knnk.knnk...",
    "....kkkk.kkkk..."
  ],
  skrzynia: [
    "................",
    "................",
    "................",
    "..kkkkkkkkkkkk..",
    ".ktttttttttttttk",
    ".kTTTTTTTTTTTTTk",
    ".kttttttttttttk.",
    ".kkkkkkyykkkkkkk",
    ".kttttkyyktttttk",
    ".kttttttttttttk.",
    ".kTTTTTTTTTTTTk.",
    ".kttttttttttttk.",
    ".kkkkkkkkkkkkkk.",
    "................",
    "................",
    "................"
  ],
  skrzynia_otw: [
    "................",
    "..kkkkkkkkkkkk..",
    ".kTTTTTTTTTTTTk.",
    ".kttttttttttttk.",
    ".kkkkkkkkkkkkkk.",
    ".kcccccccccccck.",
    ".kccccccccccccck",
    ".kkkkkkkkkkkkkkk",
    ".kttttttttttttk.",
    ".kttttttttttttk.",
    ".kTTTTTTTTTTTTk.",
    ".kttttttttttttk.",
    ".kkkkkkkkkkkkkk.",
    "................",
    "................",
    "................"
  ],
  krotkofalowka: [
    "........kk......",
    "........kk......",
    "......kkkkkk....",
    ".....kSSSSSSk...",
    ".....kSkSkSSk...",
    ".....kSSkSkSk...",
    ".....kSkSkSSk...",
    ".....kSSSSSSk...",
    ".....kSSrrSSk...",
    ".....kSSrrSSk...",
    ".....kSSSSSSk...",
    ".....kSSSSSSk...",
    "......kkkkkk....",
    "................",
    "................",
    "................"
  ]
};

const FACE_ALIAS = [["sram", "sram_krew", "sramKrew"], ["bomba", "bomba_mad", "akt2"]];

const _sprCache = {};

function spriteCanvas(name, frame = 0, flip = false) {
  const key = `${name}|${frame}|${flip}`;
  if (_sprCache[key]) return _sprCache[key];
  const rows = (SPR[name] || SPR.zolnierz).map(r => r.padEnd(16, ".").slice(0, 16));
  const c = document.createElement("canvas");
  c.width = 16; c.height = 16;
  const x = c.getContext("2d");
  for (let j = 0; j < 16; j++) {
    let row = rows[j];
    if (frame === 1 && j >= 13) row = row.split("").reverse().join("");
    for (let i = 0; i < 16; i++) {
      const ch = row[flip ? 15 - i : i];
      if (ch === "." || !PAL[ch]) continue;
      x.fillStyle = PAL[ch];
      x.fillRect(i, j, 1, 1);
    }
  }
  _sprCache[key] = c;
  return c;
}

function portrait(name, size = 96) {
  const key = `portrait|${name}|${size}`;
  if (_sprCache[key]) return _sprCache[key];
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  const x = c.getContext("2d");
  x.imageSmoothingEnabled = false;
  x.drawImage(spriteCanvas(name), 0, 0, 16, 16, 0, 0, size, size);
  _sprCache[key] = c.toDataURL();
  return _sprCache[key];
}

function rnd(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function speck(c, px, py, n, color, tx, ty, seed) {
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    c.fillRect(px + Math.floor(rnd(tx, ty, seed + i) * 16), py + Math.floor(rnd(tx, ty, seed + i + 50) * 16), 1, 1);
  }
}

function brickWall(c, px, py, base, line, tx, ty) {
  c.fillStyle = base; c.fillRect(px, py, 16, 16);
  c.fillStyle = line;
  for (let r = 0; r < 4; r++) {
    c.fillRect(px, py + r * 4, 16, 1);
    const off = (r + ty) % 2 ? 4 : 12;
    c.fillRect(px + off, py + r * 4, 1, 4);
  }
}

const TILES = {
  " ": { solid: true, draw(c, px, py) { c.fillStyle = "#000"; c.fillRect(px, py, 16, 16); } },
  ".": { draw(c, px, py, tx, ty) { c.fillStyle = "#c9a86a"; c.fillRect(px, py, 16, 16); speck(c, px, py, 6, "#b08e52", tx, ty, 1); speck(c, px, py, 3, "#dcc08a", tx, ty, 9); } },
  ",": { draw(c, px, py, tx, ty) { c.fillStyle = "#b8955a"; c.fillRect(px, py, 16, 16); speck(c, px, py, 8, "#9c7b44", tx, ty, 2); c.fillStyle = "#a88850"; c.fillRect(px, py + 6 + Math.floor(rnd(tx, ty) * 6), 16, 1); } },
  "~": { draw(c, px, py, tx, ty) { TILES["."].draw(c, px, py, tx, ty); c.fillStyle = "#e0c58e"; for (let i = 0; i < 16; i++) c.fillRect(px + i, py + 8 + Math.round(Math.sin((i + tx * 16) / 3) * 2), 1, 2); } },
  "^": { solid: true, draw(c, px, py, tx, ty) { TILES["."].draw(c, px, py, tx, ty); c.fillStyle = "#3a3248"; c.beginPath(); const w = 3 + Math.floor(rnd(tx, ty) * 3); c.moveTo(px + 8 - w, py + 16); c.lineTo(px + 7 + Math.floor(rnd(tx, ty, 3) * 3), py); c.lineTo(px + 8 + w, py + 16); c.fill(); c.fillStyle = "#56496a"; c.fillRect(px + 7, py + 5, 1, 10); } },
  "o": { solid: true, draw(c, px, py, tx, ty) { TILES["."].draw(c, px, py, tx, ty); c.fillStyle = "#6e6470"; c.beginPath(); c.ellipse(px + 8, py + 10, 7, 5, 0, 0, 7); c.fill(); c.fillStyle = "#8c8290"; c.fillRect(px + 4, py + 7, 4, 2); } },
  "#": { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#434d4a"; c.fillRect(px, py, 16, 16); c.fillStyle = "#566260"; c.fillRect(px, py, 16, 1); c.fillStyle = "#333b39"; c.fillRect(px, py + 15, 16, 1); c.fillRect(px + 15, py, 1, 16); c.fillStyle = "#2b302e"; c.fillRect(px + 2, py + 2, 1, 1); c.fillRect(px + 13, py + 2, 1, 1); c.fillRect(px + 2, py + 13, 1, 1); c.fillRect(px + 13, py + 13, 1, 1); } },
  "_": { draw(c, px, py, tx, ty) { c.fillStyle = "#7d8582"; c.fillRect(px, py, 16, 16); c.fillStyle = "#6c7471"; c.fillRect(px, py, 16, 1); c.fillRect(px, py, 1, 16); speck(c, px, py, 3, "#8e9693", tx, ty, 4); } },
  "=": { draw(c, px, py, tx, ty) { c.fillStyle = "#8b3a3a"; c.fillRect(px, py, 16, 16); c.fillStyle = "#a44848"; c.fillRect(px + 2, py, 1, 16); c.fillRect(px + 13, py, 1, 16); } },
  "D": { solid: true, draw(c, px, py, tx, ty) { TILES["_"].draw(c, px, py, tx, ty); c.fillStyle = "#6b1f2a"; c.fillRect(px, py + 3, 16, 12); c.fillStyle = "#4a1018"; c.fillRect(px, py + 13, 16, 2); c.fillStyle = "#2b2b2b"; c.fillRect(px + 1, py + 5, 1, 1); c.fillRect(px + 14, py + 5, 1, 1); if (tx % 3 === 1) { c.fillStyle = "#333"; c.fillRect(px + 3, py, 9, 7); c.fillStyle = "#5a7fa0"; c.fillRect(px + 4, py + 1, 7, 5); } } },
  "H": { solid: true, draw(c, px, py, tx, ty) { TILES["#"].draw(c, px, py, tx, ty); c.fillStyle = "#b8902a"; c.fillRect(px + 2, py + 3, 12, 10); c.fillStyle = "#4b6b3a"; c.fillRect(px + 3, py + 4, 10, 8); c.fillStyle = "#a83a2a"; c.fillRect(px + 5, py + 7, 3, 2); c.fillStyle = "#ddd"; c.fillRect(px + 9, py + 8, 2, 2); } },
  "R": { solid: true, draw(c, px, py, tx, ty) { TILES["#"].draw(c, px, py, tx, ty); c.fillStyle = "#6b4a2a"; c.fillRect(px + 4, py + 4, 8, 9); c.fillStyle = "#eee"; c.fillRect(px + 6, py + 6, 4, 4); c.fillStyle = "#ff8fd0"; c.fillRect(px + 2, py + 1, 2, 4); c.fillRect(px + 12, py + 1, 2, 4); c.fillRect(px + 1, py + 1, 2, 1); c.fillRect(px + 13, py + 1, 2, 1); } },
  "K": { solid: true, draw(c, px, py, tx, ty) { TILES["_"].draw(c, px, py, tx, ty); c.fillStyle = "#8a5a2b"; c.fillRect(px, py + 4, 16, 11); c.fillStyle = "#a8743c"; c.fillRect(px, py + 4, 16, 2); if (tx % 2) { c.fillStyle = "#e8c070"; c.fillRect(px + 4, py + 1, 5, 4); c.fillStyle = "#c08030"; c.fillRect(px + 5, py + 2, 3, 1); } } },
  "W": { solid: true, draw(c, px, py, tx, ty) { TILES["#"].draw(c, px, py, tx, ty); c.fillStyle = "#333"; c.fillRect(px + 2, py + 2, 12, 12); c.fillStyle = "#0b1030"; c.fillRect(px + 3, py + 3, 10, 10); speck(c, px + 3, py + 3, 4, "#9fe36b", tx, ty, 7); speck(c, px + 3, py + 3, 3, "#fff", tx, ty, 17); } },
  "S": { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#9aa0a8"; c.fillRect(px, py, 16, 16); c.fillStyle = "#7a8088"; c.fillRect(px, py + 15, 16, 1); c.fillStyle = "#222"; if ((tx + ty) % 2) c.fillRect(px + 4, py + 4, 1, 1); else c.fillRect(px + 11, py + 10, 1, 1); if (ty % 3 === 0) { c.fillStyle = "#f26b1d"; c.fillRect(px, py + 6, 16, 4); } } },
  "s": { draw(c, px, py, tx, ty) { c.fillStyle = "#9aa0a8"; c.fillRect(px, py, 16, 16); c.fillStyle = "#222"; c.fillRect(px + 3, py + 1, 10, 15); c.fillStyle = "#c8c8c8"; for (let i = 0; i < 4; i++) c.fillRect(px + 3, py + 4 + i * 3, 10, 1); } },
  "g": { draw(c, px, py, tx, ty) { c.fillStyle = "#3f5a2a"; c.fillRect(px, py, 16, 16); speck(c, px, py, 7, "#4f6e33", tx, ty, 3); speck(c, px, py, 4, "#2f4520", tx, ty, 13); } },
  "G": { draw(c, px, py, tx, ty) { TILES.g.draw(c, px, py, tx, ty); c.fillStyle = "#6fae3a"; for (let i = 0; i < 5; i++) { const x0 = px + 1 + Math.floor(rnd(tx, ty, i) * 13); c.fillRect(x0, py + 6 + (i % 3) * 3, 1, 4); c.fillRect(x0 + 1, py + 5 + (i % 3) * 3, 1, 3); } } },
  "P": { solid: true, draw(c, px, py, tx, ty) { TILES.g.draw(c, px, py, tx, ty); c.fillStyle = "#2d7a2a"; c.beginPath(); c.moveTo(px + 8, py + 1); c.lineTo(px + 1, py + 12); c.lineTo(px + 15, py + 12); c.fill(); c.fillStyle = "#4fbf4a"; c.fillRect(px + 7, py + 3, 2, 8); c.fillStyle = "#5a3a1a"; c.fillRect(px + 7, py + 12, 2, 4); } },
  "p": { solid: true, draw(c, px, py, tx, ty) { brickWall(c, px, py, "#6f7a68", "#4b5446", tx, ty); speck(c, px, py, 8, "#5a7a3a", tx, ty, 5); } },
  "q": { draw(c, px, py, tx, ty) { c.fillStyle = "#3e6a3a"; c.fillRect(px, py, 16, 16); c.fillStyle = "#86c24a"; c.fillRect(px + 3, py, 3, 16); c.fillRect(px + 10, py, 3, 16); } },
  "L": { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#c8c0a0"; c.fillRect(px, py, 16, 16); c.fillStyle = "#a89a70"; c.fillRect(px, py + 15, 16, 1); if (ty % 2 === 0) { c.fillStyle = "#2a5ca8"; c.fillRect(px, py + 7, 16, 2); } } },
  "l": { draw(c, px, py, tx, ty) { c.fillStyle = "#c8c0a0"; c.fillRect(px, py, 16, 16); c.fillStyle = "#333"; c.fillRect(px + 3, py + 1, 10, 15); } },
  "f": { draw(c, px, py, tx, ty) { c.fillStyle = "#5a554c"; c.fillRect(px, py, 16, 16); c.fillStyle = "#4a463e"; c.fillRect(px, py, 16, 1); c.fillRect(px, py, 1, 16); speck(c, px, py, 4, "#6a6458", tx, ty, 6); } },
  "F": { draw(c, px, py, tx, ty) { TILES.f.draw(c, px, py, tx, ty); c.fillStyle = "#2e2b26"; c.fillRect(px + 3, py + 5, 6, 1); c.fillRect(px + 8, py + 5, 1, 5); c.fillRect(px + 8, py + 10, 5, 1); if (rnd(tx, ty, 8) > .5) { c.fillStyle = "#ddd"; c.fillRect(px + 11, py + 3, 3, 2); } } },
  "w": { solid: true, draw(c, px, py, tx, ty) { brickWall(c, px, py, "#4a4640", "#2f2c28", tx, ty); if (rnd(tx, ty, 2) > .6) { c.fillStyle = "#c8a040"; c.fillRect(px + 5, py + 5, 1, 4); c.fillRect(px + 5, py + 5, 4, 1); c.fillRect(px + 9, py + 8, 2, 2); } } },
  "t": { solid: true, draw(c, px, py, tx, ty) { TILES.w.draw(c, px, py, tx, ty); c.fillStyle = "#6b4a2a"; c.fillRect(px + 7, py + 7, 2, 7); c.fillStyle = "#ff9a1a"; c.fillRect(px + 6, py + 3, 4, 4); c.fillStyle = "#ffe14a"; c.fillRect(px + 7, py + 4, 2, 2); } },
  "B": { draw(c, px, py, tx, ty) { TILES.f.draw(c, px, py, tx, ty); c.fillStyle = "#8a0e0e"; c.beginPath(); c.ellipse(px + 8, py + 9, 7, 5, 0, 0, 7); c.fill(); c.fillStyle = "#b01818"; c.fillRect(px + 5, py + 7, 3, 2); } },
  "b": { solid: true, draw(c, px, py, tx, ty) { TILES._.draw(c, px, py, tx, ty); c.fillStyle = "#4a3020"; c.fillRect(px + 1, py + 2, 14, 13); c.fillStyle = "#3a5a9a"; c.fillRect(px + 2, py + 3, 12, 11); c.fillStyle = "#eee"; c.fillRect(px + 3, py + 3, 10, 3); } },
  "c": { solid: true, draw(c, px, py, tx, ty) { TILES._.draw(c, px, py, tx, ty); c.fillStyle = "#c07a20"; c.fillRect(px + 3, py + 2, 10, 12); c.fillStyle = "#e09a40"; c.fillRect(px + 4, py + 3, 8, 6); } },
  "k": { solid: true, draw(c, px, py, tx, ty) { TILES._.draw(c, px, py, tx, ty); c.fillStyle = "#333"; c.fillRect(px, py + 2, 16, 13); const cols = ["#e33", "#3c3", "#36f", "#fc2", "#c3f"]; for (let i = 0; i < 6; i++) { c.fillStyle = cols[Math.floor(rnd(tx, ty, i) * 5)]; c.fillRect(px + 2 + (i % 3) * 4, py + 5 + Math.floor(i / 3) * 4, 3, 2); } } },
  "Y": { solid: true, draw(c, px, py, tx, ty) { TILES["#"].draw(c, px, py, tx, ty); c.fillStyle = "#3050c0"; c.fillRect(px + 2, py + 1, 12, 14); c.fillStyle = "#ffd23f"; c.fillRect(px + 4, py + 3, 8, 3); c.fillStyle = "#ff8fd0"; c.fillRect(px + 5, py + 8, 6, 5); } },
  "x": { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#3a2e22"; c.fillRect(px, py, 16, 16); c.fillStyle = "#2a2018"; c.fillRect(px + 7, py, 2, 16); c.fillStyle = "#777"; c.fillRect(px, py + 6, 16, 4); c.fillStyle = "#999"; c.fillRect(px, py + 6, 16, 1); } },
  "X": { draw(c, px, py, tx, ty) { c.fillStyle = "#1a1510"; c.fillRect(px, py, 16, 16); c.fillStyle = "#2a2018"; c.fillRect(px, py, 16, 2); } },
  "Z": { solid: true, draw(c, px, py, tx, ty) { TILES.z.draw(c, px, py, tx, ty); c.fillStyle = "#ffe48a"; c.globalAlpha = .35; c.fillRect(px, py, 16, 16); c.globalAlpha = 1; c.fillStyle = "#2a4aa8"; c.fillRect(px + 4, py + 1, 8, 15); c.fillStyle = "#c83020"; c.fillRect(px + 5, py + 6, 6, 2); c.fillStyle = "#e8c030"; c.fillRect(px + 3, py + 1, 10, 3); c.fillStyle = "#000"; c.fillRect(px + 6, py + 4, 1, 1); c.fillRect(px + 9, py + 4, 1, 1); } },
  "z": { draw(c, px, py, tx, ty) { c.fillStyle = "#8c9088"; c.fillRect(px, py, 16, 16); c.fillStyle = "#6c7068"; for (let i = 0; i < 4; i++) c.fillRect(px, py + i * 4 + 3, 16, 1); } },
  "*": { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#05060f"; c.fillRect(px, py, 16, 16); speck(c, px, py, 3, "#9fe36b", tx, ty, 11); speck(c, px, py, 2, "#fff", tx, ty, 21); } },
  "e": { draw(c, px, py, tx, ty) { TILES.f.draw(c, px, py, tx, ty); c.fillStyle = "#f4ecd8"; c.fillRect(px + 2, py + 2, 4, 6); c.fillRect(px + 9, py + 3, 5, 4); c.fillStyle = "#b8b0a0"; c.fillRect(px + 4, py + 10, 8, 3); } },
  "M": { draw(c, px, py, tx, ty) { TILES.f.draw(c, px, py, tx, ty); c.fillStyle = "#ddd"; c.fillRect(px + 3, py + 2, 1, 12); c.fillRect(px + 12, py + 2, 1, 12); c.fillStyle = "#fff8d0"; c.fillRect(px + 1, py + 1, 5, 4); c.fillRect(px + 10, py + 1, 5, 4); c.fillStyle = "#111"; speck(c, px, py, 5, "#111", tx, ty, 31); } }
};
