#!/usr/bin/env node
// Pictures of a VRM's face in a real browser (three.js + @pixiv/three-vrm, headless Chrome), for
// several expressions, plus one with a test pattern on the eye meshes to show what they cover.
//
//   node face-shots.mjs --modules <folder with node_modules: three, @pixiv/three-vrm, esbuild, puppeteer-core>
//                       --exe <chrome binary> --out <dir> --vrm name=path [--vrm name=path ...]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2); const args = { vrm: [] };
for (let i = 0; i < argv.length; i += 2) { const k = argv[i].slice(2); if (k === 'vrm') args.vrm.push(argv[i + 1]); else args[k] = argv[i + 1]; }
const req = createRequire(path.join(path.resolve(args.modules), 'package.json'));
const { build } = req('esbuild'); const puppeteer = req('puppeteer-core');
const OUT = path.resolve(args.out); fs.mkdirSync(OUT, { recursive: true });

const entry = `
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';
const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
function pattern() {                       // a grid with letters, so coverage and orientation both show
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 32; x++) { g.fillStyle = (x + y) % 2 ? '#ff5a36' : '#ffe066'; g.fillRect(x * 32, y * 32, 32, 32); }
  g.strokeStyle = '#1b1b1b'; g.lineWidth = 2; for (let x = 0; x <= 1024; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; return t;
}
window.shots = async function (b64, list) {
  const W = 900, H = 420;
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.setClearColor(0xb9c0c9, 1);
  const scene = new THREE.Scene(); const light = new THREE.DirectionalLight(0xffffff, Math.PI); light.position.set(0.4, 0.6, 1).normalize(); scene.add(light);
  const loader = new GLTFLoader(); loader.register((p) => new VRMLoaderPlugin(p));
  const gltf = await new Promise((res, rej) => loader.parse(fromB64(b64).buffer, '', res, rej));
  const vrm = gltf.userData.vrm; scene.add(vrm.scene); vrm.update(0); vrm.scene.updateMatrixWorld(true);
  const head = vrm.humanoid.getRawBoneNode('head').getWorldPosition(new THREE.Vector3());
  const camera = new THREE.PerspectiveCamera(6.2, W / H, 0.01, 10);
  const eyeL = vrm.humanoid.getRawBoneNode('leftEye'), eyeR = vrm.humanoid.getRawBoneNode('rightEye');
  const q0L = eyeL.quaternion.clone(), q0R = eyeR.quaternion.clone();
  const out = {}; const names = vrm.expressionManager.expressions.map((e) => e.expressionName);
  const eyeMats = []; vrm.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) if (/EyeIris|EyeHighlight|FaceBrow|FaceEyeline|FaceEyelash/.test(m.name) && !/Outline/.test(m.name)) eyeMats.push(m); });
  for (const s of list) {
    for (const n of names) vrm.expressionManager.setValue(n, 0);
    eyeL.quaternion.copy(q0L); eyeR.quaternion.copy(q0R);
    for (const [n, v] of Object.entries(s.expr || {})) vrm.expressionManager.setValue(n, v);
    if (s.look) { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, THREE.MathUtils.degToRad(s.look), 0)); eyeL.quaternion.multiply(q); eyeR.quaternion.multiply(q); }
    const saved = [];
    if (s.pattern) { const t = pattern(); for (const m of eyeMats) { saved.push([m, m.map, m.shadeMultiplyTexture, m.transparent, m.opacity]); m.map = t; if ('shadeMultiplyTexture' in m) m.shadeMultiplyTexture = t; m.needsUpdate = true; } }
    vrm.update(0); vrm.scene.updateMatrixWorld(true);
    const side = s.side || 0;
    camera.position.set(head.x + Math.sin(side) * 1.0, head.y + 0.062, head.z + Math.cos(side) * 1.0); camera.lookAt(head.x, head.y + 0.062, head.z + 0.02);
    renderer.render(scene, camera);
    out[s.name] = canvas.toDataURL('image/png').split(',')[1];
    for (const [m, map, sh] of saved) { m.map = map; if ('shadeMultiplyTexture' in m) m.shadeMultiplyTexture = sh; m.needsUpdate = true; }
  }
  return { out, three: THREE.REVISION, expressions: names };
};
window.ready = true;
`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'face-shots-'));
const entryFile = path.join(tmp, 'entry.mjs'); fs.writeFileSync(entryFile, entry);
const r = await build({ entryPoints: [entryFile], bundle: true, format: 'iife', write: false, target: 'es2022', logLevel: 'warning', nodePaths: [path.join(path.resolve(args.modules), 'node_modules')] });
const pageFile = path.join(tmp, 'page.html');
fs.writeFileSync(pageFile, `<!doctype html><meta charset="utf-8"><body><script>${r.outputFiles[0].text.replace(/<\/script/g, '<\\/script')}</script></body>`);
const list = [
  { name: '1-rest' }, { name: '2-blink', expr: { blink: 1 } }, { name: '3-blink-half', expr: { blink: 0.5 } },
  { name: '4-happy', expr: { happy: 1 } }, { name: '5-angry', expr: { angry: 1 } }, { name: '6-surprised', expr: { surprised: 1 } },
  { name: '7-look-side', look: 18 }, { name: '8-three-quarter', side: 0.6 }, { name: '9-test-pattern', pattern: true },
];
const browser = await puppeteer.launch({ executablePath: args.exe, headless: true, args: ['--no-first-run', '--disable-background-networking', '--use-angle=metal', '--enable-unsafe-swiftshader'] });
try {
  for (const spec of args.vrm) {
    const [name, file] = spec.split('=');
    const page = await browser.newPage(); page.on('pageerror', (e) => console.error('page error:', e.message));
    await page.goto(pathToFileURL(pageFile).href); await page.waitForFunction('window.ready');
    const b64 = fs.readFileSync(file).toString('base64');
    const res = await page.evaluate(async (b, l) => window.shots(b, l), b64, list);
    for (const [n, png] of Object.entries(res.out)) fs.writeFileSync(path.join(OUT, `${name}__${n}.png`), Buffer.from(png, 'base64'));
    console.log(name, 'three r' + res.three, Object.keys(res.out).length, 'pictures; expressions:', res.expressions.join(', '));
    await page.close();
  }
} finally { await browser.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
