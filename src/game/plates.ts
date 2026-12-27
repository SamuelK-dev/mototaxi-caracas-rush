import * as THREE from 'three';

const LETTERS = 'ABCDEFGHJKLMNPRSTUVWXYZ';
const STATES = [
  'DISTRITO CAPITAL',
  'MIRANDA',
  'CARABOBO',
  'ARAGUA',
  'LA GUAIRA',
  'ZULIA',
  'LARA',
];

const BUSETA_ROUTES = [
  'CHACAÍTO · PETARE',
  'PLAZA VZLA · ALTAMIRA',
  'SILENCIO · LAS MERCEDES',
  'EL VALLE · CHACAÍTO',
  'LA CALIFORNIA · CATIA',
];

const BILLBOARDS: { bg: string; accent: string; title: string; sub: string; emoji: string }[] = [
  { bg: '#1e1b4b', accent: '#facc15', title: 'AREPAS 24 HORAS', sub: 'REINA PEPIADA · PABELLÓN', emoji: '🫓' },
  { bg: '#7f1d1d', accent: '#fbbf24', title: 'EMPANADAS EXPRESS', sub: 'CAZÓN · MECHADA · QUESO', emoji: '🥟' },
  { bg: '#064e3b', accent: '#34d399', title: 'REPUESTOS EL CHIVO', sub: 'CAUCHOS · CADENAS · ESCAPES', emoji: '🔧' },
  { bg: '#0f172a', accent: '#38bdf8', title: 'CAFÉ EL ÁVILA', sub: 'MARRÓN CLARITO · NEGRITO', emoji: '☕' },
  { bg: '#4c1d95', accent: '#f472b6', title: 'TEQUEÑOS LA FAJARDO', sub: 'FULL QUESO · SALSA TÁRTARA', emoji: '🧀' },
  { bg: '#7c2d12', accent: '#fde047', title: 'MOTO-PIEZAS CRIOLLO', sub: 'BERA · EMPIRE · KLR', emoji: '🏍️' },
];

function randChar(): string {
  return LETTERS[Math.floor(Math.random() * LETTERS.length)];
}

function randDigit(): string {
  return String(Math.floor(Math.random() * 10));
}

function generatePlateCode(isPublic: boolean): string {
  if (isPublic) {
    // Public transport / taxi style: 01AA2BC
    return `${randDigit()}${randDigit()}${randChar()}${randChar()}${randDigit()}${randChar()}${randChar()}`;
  }
  // Standard Venezuelan plate format: AB123CD
  return `${randChar()}${randChar()}${randDigit()}${randDigit()}${randDigit()}${randChar()}${randChar()}`;
}

const privatePlatePool: THREE.CanvasTexture[] = [];
const publicPlatePool: THREE.CanvasTexture[] = [];
const busetaBannerPool: THREE.CanvasTexture[] = [];
const billboardPool: THREE.CanvasTexture[] = [];

function buildPlateTexture(isPublic: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  // Plate base (classic white for private, soft cream-yellow tint for public/taxi)
  ctx.fillStyle = isPublic ? '#fef3c7' : '#f8fafc';
  ctx.fillRect(0, 0, 256, 128);

  // Subtle Venezuelan tricolor / blue header bar
  ctx.fillStyle = '#0f3d91';
  ctx.fillRect(0, 0, 256, 26);

  // Thin tricolor accent stripe below header
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 26, 85, 5);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(85, 26, 86, 5);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(171, 26, 85, 5);

  // Header text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('REPÚBLICA BOLIVARIANA DE VENEZUELA', 128, 17);

  // Subtle Venezuela map silhouette watermark in center
  ctx.fillStyle = isPublic ? 'rgba(217, 119, 6, 0.14)' : 'rgba(148, 163, 184, 0.22)';
  ctx.beginPath();
  ctx.moveTo(94, 48);
  ctx.lineTo(132, 42);
  ctx.lineTo(166, 52);
  ctx.lineTo(156, 78);
  ctx.lineTo(136, 98);
  ctx.lineTo(112, 92);
  ctx.lineTo(90, 72);
  ctx.closePath();
  ctx.fill();

  // Outer metallic border
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 5;
  ctx.strokeRect(3, 3, 250, 122);

  // Bold Venezuelan plate code!
  const code = generatePlateCode(isPublic);
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 46px "Arial Black", Impact, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(code, 128, 86);

  // Bottom state name
  const state = isPublic ? 'TRANSPORTE PÚBLICO' : STATES[Math.floor(Math.random() * STATES.length)];
  ctx.fillStyle = isPublic ? '#9a3412' : '#1e3a8a';
  ctx.font = '900 15px Arial, sans-serif';
  ctx.fillText(state, 128, 114);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function getRandomVenezuelanPlate(isPublic: boolean): THREE.CanvasTexture {
  const pool = isPublic ? publicPlatePool : privatePlatePool;
  const maxPool = 14;
  if (pool.length < maxPool) {
    const tex = buildPlateTexture(isPublic);
    pool.push(tex);
    return tex;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getBusetaRearBannerTexture(): THREE.CanvasTexture {
  if (busetaBannerPool.length < BUSETA_ROUTES.length) {
    const route = BUSETA_ROUTES[busetaBannerPool.length];
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    const ctx = c.getContext('2d')!;

    // Dark tinted rear buseta glass
    ctx.fillStyle = '#182130';
    ctx.fillRect(0, 0, 256, 96);

    // Classic tricolor sticker bar on top of rear glass
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, 256, 8);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 8, 256, 8);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 16, 256, 8);

    // Route & classic Venezuelan buseta phrase
    ctx.fillStyle = '#fde047';
    ctx.font = '900 17px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(route, 128, 52);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'italic bold 14px Arial, sans-serif';
    ctx.fillText('★ DIOS ME GUÍA ★', 128, 78);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    busetaBannerPool.push(tex);
    return tex;
  }
  return busetaBannerPool[Math.floor(Math.random() * busetaBannerPool.length)];
}

export function getBillboardTexture(index: number): THREE.CanvasTexture {
  if (billboardPool.length === 0) {
    for (const b of BILLBOARDS) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 192;
      const ctx = c.getContext('2d')!;

      ctx.fillStyle = b.bg;
      ctx.fillRect(0, 0, 512, 192);

      // Bold glowing border
      ctx.strokeStyle = b.accent;
      ctx.lineWidth = 10;
      ctx.strokeRect(8, 8, 496, 176);

      // Left emoji icon
      ctx.font = '86px Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(b.emoji, 28, 128);

      // Title & subtitle
      ctx.fillStyle = b.accent;
      ctx.font = '900 36px "Arial Black", Impact, sans-serif';
      ctx.fillText(b.title, 134, 88);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 21px Arial, sans-serif';
      ctx.fillText(b.sub, 134, 134);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      billboardPool.push(tex);
    }
  }
  return billboardPool[index % billboardPool.length];
}

let cachedBuildingTex: THREE.CanvasTexture | null = null;
export function getBuildingFacadeTexture(): THREE.CanvasTexture {
  if (cachedBuildingTex) return cachedBuildingTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  // Concrete / terracotta subtle texture base (multiplied by building material color)
  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(0, 0, 128, 256);

  // Horizontal balcony slabs & vertical dividers
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
    ctx.fillRect(0, y, 128, 5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(0, y + 5, 128, 2);

    // Recessed dark window bays
    for (let x = 10; x < 120; x += 30) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.fillRect(x, y + 10, 18, 16);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedBuildingTex = tex;
  return tex;
}

let cachedShadowTex: THREE.CanvasTexture | null = null;
export function getContactShadowTexture(): THREE.CanvasTexture {
  if (cachedShadowTex) return cachedShadowTex;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 6, 32, 32, 30);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.68)');
  grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.32)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(c);
  cachedShadowTex = tex;
  return tex;
}
