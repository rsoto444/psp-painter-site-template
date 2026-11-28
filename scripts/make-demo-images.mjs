#!/usr/bin/env node
// Draws the DEMO site's placeholder images (flat illustrations, no people)
// into /images. Original work made for this template: no third-party license.
// Real client sites replace these with the client's own photos.
//   node scripts/make-demo-images.mjs
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const OUT = join(new URL("..", import.meta.url).pathname, "images");
mkdirSync(OUT, { recursive: true });
const W = 1600, H = 1200;

const defs = `
<defs>
  <linearGradient id="floorWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a5e"/><stop offset="1" stop-color="#8f6440"/></linearGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ec"/><stop offset="1" stop-color="#d9eefb"/></linearGradient>
  <linearGradient id="light" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".10"/></linearGradient>
  <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>
</defs>`;

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;

function windowPane(x, y, w, h, frame = "#fff") {
  return `<rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" fill="${frame}" rx="4"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sky)"/>
  <path d="M${x} ${y + h * 0.75} q ${w * 0.25} -${h * 0.18} ${w * 0.5} -${h * 0.05} t ${w * 0.5} -${h * 0.08} V ${y + h} H ${x} Z" fill="#7aa46a" opacity=".8"/>
  <rect x="${x + w / 2 - 6}" y="${y}" width="12" height="${h}" fill="${frame}"/>
  <rect x="${x}" y="${y + h / 2 - 6}" width="${w}" height="12" fill="${frame}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#light)"/>`;
}

function room({ wall, trim = "#f7f5f0", floor = "url(#floorWood)", extra = "" }) {
  return `<rect width="${W}" height="${H}" fill="${wall}"/>
  <rect width="${W}" height="${H}" fill="url(#shade)"/>
  <rect y="0" width="${W}" height="40" fill="${trim}"/>
  <rect y="40" width="${W}" height="14" fill="#000" opacity=".05"/>
  <rect y="930" width="${W}" height="270" fill="${floor}"/>
  <rect y="900" width="${W}" height="36" fill="${trim}"/>
  <rect y="934" width="${W}" height="8" fill="#000" opacity=".08"/>
  ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 200}" y1="942" x2="${i * 200 - 120}" y2="1200" stroke="#000" stroke-opacity=".07" stroke-width="4"/>`).join("")}
  ${extra}`;
}

const images = {
  "interior-living-room.jpg": svg(room({
    wall: "#9fb59a",
    extra: `${windowPane(980, 230, 420, 470)}
    <rect x="200" y="250" width="380" height="260" fill="#f7f5f0" rx="4"/><rect x="222" y="272" width="336" height="216" fill="#d9c7a5"/>
    <path d="M222 488 L330 360 L420 450 L480 400 L558 488 Z" fill="#7d8f6e"/><circle cx="480" cy="330" r="28" fill="#f2d27a"/>
    <rect x="120" y="640" width="760" height="210" rx="40" fill="#e9e3d6"/>
    <rect x="150" y="570" width="700" height="140" rx="40" fill="#f2ede3"/>
    <rect x="90" y="620" width="90" height="230" rx="40" fill="#e1d9c8"/><rect x="820" y="620" width="90" height="230" rx="40" fill="#e1d9c8"/>
    <rect x="250" y="600" width="140" height="110" rx="20" fill="#c9784f"/><rect x="600" y="600" width="140" height="110" rx="20" fill="#4f6d7a"/>
    <rect x="160" y="850" width="20" height="60" fill="#6b4a2f"/><rect x="820" y="850" width="20" height="60" fill="#6b4a2f"/>
    <ellipse cx="520" cy="1060" rx="420" ry="70" fill="#d8cfbf" opacity=".9"/>
    <rect x="1090" y="560" width="22" height="340" fill="#3c3c3c"/><path d="M1020 560 h162 l-30 -110 h-102 Z" fill="#f4ead2"/>
    <circle cx="1100" cy="520" r="200" fill="url(#lamp)"/>
    <rect x="1250" y="760" width="160" height="140" rx="12" fill="#b9745a"/><path d="M1330 760 c-60 -80 -40 -190 0 -230 c40 40 60 150 0 230" fill="#5f8a55"/>`,
  })),

  "bedroom-terracotta.jpg": svg(`<rect width="${W}" height="${H}" fill="#efe7dc"/>
    <rect x="420" y="0" width="760" height="930" fill="#c46f4e"/>
    <rect width="${W}" height="${H}" fill="url(#shade)"/>
    <rect y="930" width="${W}" height="270" fill="url(#floorWood)"/><rect y="900" width="${W}" height="36" fill="#f7f5f0"/>
    <rect x="520" y="430" width="560" height="240" rx="24" fill="#8a4d34"/>
    <rect x="460" y="640" width="680" height="200" rx="20" fill="#f7f3ec"/>
    <rect x="460" y="720" width="680" height="140" rx="16" fill="#e9dfcf"/>
    <rect x="540" y="580" width="220" height="110" rx="30" fill="#ffffff"/><rect x="840" y="580" width="220" height="110" rx="30" fill="#ffffff"/>
    <rect x="460" y="860" width="24" height="60" fill="#6b4a2f"/><rect x="1116" y="860" width="24" height="60" fill="#6b4a2f"/>
    <rect x="230" y="700" width="160" height="200" rx="10" fill="#d9c7a5"/><rect x="290" y="560" width="16" height="140" fill="#444"/><path d="M240 560 h120 l-24 -90 h-72 Z" fill="#f6efe0"/>
    <circle cx="300" cy="520" r="170" fill="url(#lamp)"/>
    <rect x="630" y="140" width="340" height="220" fill="#f7f5f0" rx="4"/><rect x="650" y="160" width="300" height="180" fill="#e8d9bd"/><circle cx="800" cy="250" r="56" fill="#d99a6c"/>
    ${windowPane(1260, 260, 260, 400)}`),

  "hallway-white.jpg": svg(`<rect width="${W}" height="${H}" fill="#f3f2ee"/>
    <polygon points="0,0 520,300 520,860 0,1200" fill="#e7e5df"/>
    <polygon points="1600,0 1080,300 1080,860 1600,1200" fill="#e9e7e1"/>
    <rect x="520" y="300" width="560" height="560" fill="#f8f7f3"/>
    <polygon points="0,1200 520,860 1080,860 1600,1200" fill="url(#floorWood)"/>
    <polygon points="160,190 400,330 400,900 160,1060" fill="#6e7a86"/><circle cx="370" cy="640" r="12" fill="#d9c68c"/>
    <polygon points="1440,190 1200,330 1200,900 1440,1060" fill="#6e7a86"/><circle cx="1230" cy="640" r="12" fill="#d9c68c"/>
    <rect x="700" y="380" width="200" height="480" fill="#6e7a86"/><circle cx="880" cy="630" r="9" fill="#d9c68c"/>
    <rect x="560" y="420" width="90" height="120" fill="#cfd8de"/><rect x="950" y="420" width="90" height="120" fill="#cfd8de"/>
    <ellipse cx="800" cy="200" rx="90" ry="22" fill="#fff"/><ellipse cx="800" cy="260" rx="300" ry="120" fill="url(#lamp)"/>
    <polygon points="560,1000 1040,1000 1150,1140 450,1140" fill="#5a6f7c" opacity=".55"/>`),

  "cabinets-kitchen.jpg": svg(`<rect width="${W}" height="${H}" fill="#f1eee8"/>
    <rect width="${W}" height="${H}" fill="url(#shade)"/>
    <rect y="520" width="${W}" height="200" fill="#e6e2da"/>
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 100}" y1="520" x2="${i * 100}" y2="720" stroke="#d3cec4" stroke-width="3"/>`).join("")}
    <line x1="0" y1="620" x2="${W}" y2="620" stroke="#d3cec4" stroke-width="3"/>
    ${[60, 340, 1080, 1340].map((x) => `<rect x="${x}" y="80" width="250" height="400" rx="6" fill="#23395b"/><rect x="${x + 22}" y="102" width="206" height="356" rx="4" fill="none" stroke="#2f4a73" stroke-width="10"/><rect x="${x + 112}" y="420" width="26" height="8" rx="4" fill="#c9a25a"/>`).join("")}
    ${windowPane(660, 120, 360, 330)}
    <rect y="700" width="${W}" height="40" fill="#e9e6df"/><rect y="736" width="${W}" height="10" fill="#000" opacity=".08"/>
    ${[40, 360, 680, 1000, 1320].map((x) => `<rect x="${x}" y="760" width="290" height="360" rx="6" fill="#23395b"/><rect x="${x + 20}" y="780" width="250" height="100" rx="4" fill="none" stroke="#2f4a73" stroke-width="10"/><rect x="${x + 20}" y="900" width="250" height="200" rx="4" fill="none" stroke="#2f4a73" stroke-width="10"/><rect x="${x + 110}" y="826" width="70" height="10" rx="5" fill="#c9a25a"/><rect x="${x + 110}" y="920" width="70" height="10" rx="5" fill="#c9a25a"/>`).join("")}
    <rect y="1120" width="${W}" height="80" fill="#8f6440"/>
    <rect x="760" y="640" width="160" height="60" rx="8" fill="#b9b4aa"/><path d="M840 640 v-70 q0 -30 40 -30" stroke="#b9b4aa" stroke-width="12" fill="none"/>
    <rect x="200" y="610" width="80" height="90" rx="10" fill="#f7f5f0"/><path d="M240 610 c-30 -60 -10 -110 0 -130 c10 20 30 70 0 130" fill="#5f8a55"/>`),

  "exterior-house.jpg": svg(`<rect width="${W}" height="${H}" fill="url(#sky)"/>
    <ellipse cx="300" cy="200" rx="160" ry="40" fill="#fff" opacity=".8"/><ellipse cx="1250" cy="150" rx="200" ry="45" fill="#fff" opacity=".7"/>
    <path d="M0 760 q 400 -160 800 -60 t 800 -40 V 1200 H 0 Z" fill="#9db0bd" opacity=".5"/>
    <rect y="900" width="${W}" height="300" fill="#7fa65f"/>
    <polygon points="330,480 800,180 1270,480" fill="#3d434a"/>
    <rect x="380" y="470" width="840" height="450" fill="#6f8796"/>
    ${Array.from({ length: 18 }, (_, i) => `<line x1="380" y1="${490 + i * 24}" x2="1220" y2="${490 + i * 24}" stroke="#5f7685" stroke-width="3"/>`).join("")}
    <rect x="370" y="470" width="860" height="18" fill="#fff"/><rect x="380" y="470" width="16" height="450" fill="#fff"/><rect x="1204" y="470" width="16" height="450" fill="#fff"/>
    <polygon points="690,330 800,250 910,330" fill="#fff"/><circle cx="800" cy="300" r="22" fill="#d9eefb" stroke="#fff" stroke-width="8"/>
    ${[[460, 540], [1000, 540]].map(([x, y]) => windowPane(x, y, 140, 120)).join("")}
    ${[[460, 730], [1000, 730]].map(([x, y]) => windowPane(x, y, 140, 120)).join("")}
    ${[440, 616, 980, 1156].map((x) => `<rect x="${x}" y="526" width="24" height="148" fill="#2f3b45"/><rect x="${x}" y="716" width="24" height="148" fill="#2f3b45"/>`).join("")}
    <rect x="720" y="680" width="160" height="240" fill="#fff"/><rect x="740" y="700" width="120" height="220" fill="#a33b32"/><circle cx="842" cy="815" r="7" fill="#d9c68c"/>
    <rect x="690" y="920" width="220" height="30" fill="#c9c3b8"/><polygon points="700,950 900,950 960,1200 640,1200" fill="#d6d0c4"/>
    <ellipse cx="420" cy="930" rx="90" ry="50" fill="#5d8a4a"/><ellipse cx="1180" cy="930" rx="90" ry="50" fill="#5d8a4a"/>
    <ellipse cx="600" cy="940" rx="70" ry="38" fill="#4f7a3f"/><ellipse cx="1000" cy="940" rx="70" ry="38" fill="#4f7a3f"/>
    <rect x="1380" y="560" width="40" height="380" fill="#6b4a2f"/><circle cx="1400" cy="500" r="150" fill="#4f7a3f"/><circle cx="1330" cy="560" r="100" fill="#5d8a4a"/>`),

  "exterior-front-door.jpg": svg(`<rect width="${W}" height="${H}" fill="#7d8f9c"/>
    ${Array.from({ length: 40 }, (_, i) => `<line x1="0" y1="${i * 30}" x2="${W}" y2="${i * 30}" stroke="#6d7f8c" stroke-width="3"/>`).join("")}
    <rect x="480" y="120" width="640" height="900" fill="#ffffff"/>
    <rect x="540" y="180" width="520" height="840" fill="#b3372d"/>
    <rect x="590" y="230" width="190" height="300" rx="4" fill="none" stroke="#97291f" stroke-width="14"/><rect x="820" y="230" width="190" height="300" rx="4" fill="none" stroke="#97291f" stroke-width="14"/>
    <rect x="590" y="580" width="190" height="380" rx="4" fill="none" stroke="#97291f" stroke-width="14"/><rect x="820" y="580" width="190" height="380" rx="4" fill="none" stroke="#97291f" stroke-width="14"/>
    <circle cx="1010" cy="610" r="18" fill="#d9c68c"/><rect x="760" y="440" width="80" height="18" rx="6" fill="#d9c68c"/>
    <rect x="320" y="260" width="110" height="520" fill="#fff"/><rect x="336" y="276" width="78" height="488" fill="url(#sky)" opacity=".8"/>
    <rect x="1170" y="260" width="110" height="520" fill="#fff"/><rect x="1186" y="276" width="78" height="488" fill="url(#sky)" opacity=".8"/>
    <rect x="1330" y="360" width="20" height="60" fill="#2f2f2f"/><path d="M1310 420 h60 l-10 80 h-40 Z" fill="#f4ead2"/><circle cx="1340" cy="460" r="90" fill="url(#lamp)"/>
    <rect x="380" y="1020" width="840" height="60" fill="#c9c3b8"/><rect x="320" y="1080" width="960" height="120" fill="#b5afa3"/>
    <rect x="180" y="860" width="140" height="160" rx="12" fill="#3d434a"/><ellipse cx="250" cy="840" rx="110" ry="80" fill="#5d8a4a"/>
    <rect x="1280" y="860" width="140" height="160" rx="12" fill="#3d434a"/><ellipse cx="1350" cy="840" rx="110" ry="80" fill="#5d8a4a"/>`),
};

for (const [file, content] of Object.entries(images)) {
  await sharp(Buffer.from(content)).jpeg({ quality: 88, mozjpeg: true }).toFile(join(OUT, file));
  console.log("wrote images/" + file);
}
