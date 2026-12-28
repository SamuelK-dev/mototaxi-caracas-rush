import * as THREE from 'three';
import { TimeOfDay, WeatherType } from './types';

// ===== ADDITIVE GLOW SPRITES (lightweight mobile-friendly bloom!) =====
const glowTexCache = new Map<string, THREE.CanvasTexture>();

export function getGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const key = `${innerHex}_${midHex}`;
  const cached = glowTexCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  grad.addColorStop(0.0, innerHex);
  grad.addColorStop(0.28, midHex);
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  glowTexCache.set(key, tex);
  return tex;
}

export function createGlowSprite(
  innerHex: string,
  midHex: string,
  scaleX: number,
  scaleY = scaleX,
  opacity = 0.85
): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({
    map: getGlowTexture(innerHex, midHex),
    blending: THREE.AdditiveBlending,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(scaleX, scaleY, 1);
  return sprite;
}

// ===== PROCEDURAL SKY ENVIRONMENT MAP (PMREMGenerator) =====
// Gives real glossy reflections on car paint, chrome rims, dark glass, and wet asphalt!
export class DynamicEnvMap {
  private pmrem: THREE.PMREMGenerator;
  private cache = new Map<string, THREE.Texture>();

  constructor(renderer: THREE.WebGLRenderer) {
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();
  }

  public applyToScene(scene: THREE.Scene, timeOfDay: TimeOfDay, weather: WeatherType): void {
    const key = `${timeOfDay}_${weather}`;
    let envTex = this.cache.get(key);
    if (!envTex) {
      const envScene = new THREE.Scene();

      // Gradient sky sphere inside mini env scene
      const skyC = document.createElement('canvas');
      skyC.width = 32;
      skyC.height = 128;
      const ctx = skyC.getContext('2d')!;
      const g = ctx.createLinearGradient(0, 0, 0, 128);

      if (timeOfDay === 'day') {
        if (weather === 'rain') {
          g.addColorStop(0, '#334155');
          g.addColorStop(0.5, '#64748b');
          g.addColorStop(0.55, '#334155');
          g.addColorStop(1, '#1e293b');
        } else {
          g.addColorStop(0, '#1d75d8');
          g.addColorStop(0.42, '#93d5ff');
          g.addColorStop(0.52, '#fff7d6');
          g.addColorStop(0.6, '#4b5563');
          g.addColorStop(1, '#1f2937');
        }
      } else if (timeOfDay === 'night') {
        g.addColorStop(0, '#040714');
        g.addColorStop(0.4, '#111b3b');
        g.addColorStop(0.52, '#3b4a7a');
        g.addColorStop(0.58, '#1e293b');
        g.addColorStop(1, '#090d1a');
      } else {
        // Golden hour Caracas sunset!
        g.addColorStop(0, '#1d1038');
        g.addColorStop(0.35, '#9d3666');
        g.addColorStop(0.5, '#ffad4d');
        g.addColorStop(0.56, '#ffd670');
        g.addColorStop(0.64, '#3a2b3d');
        g.addColorStop(1, '#181421');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 32, 128);

      const tex = new THREE.CanvasTexture(skyC);
      tex.colorSpace = THREE.SRGBColorSpace;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(20, 16, 12),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })
      );
      envScene.add(dome);

      // Bright specular highlight panels (sun / streetlights) so car clearcoat gleams sharply!
      const sunCol =
        timeOfDay === 'night' ? 0xffd180 : timeOfDay === 'day' ? 0xffffff : 0xffd275;
      const sunStrip = new THREE.Mesh(
        new THREE.BoxGeometry(6, 2.5, 1),
        new THREE.MeshBasicMaterial({ color: sunCol })
      );
      sunStrip.position.set(-4, 6, -12);
      envScene.add(sunStrip);

      // Side highway lamp highlights for night/sunset streaks along car doors!
      if (timeOfDay !== 'day') {
        const lampMat = new THREE.MeshBasicMaterial({ color: 0xffc86b });
        for (const sx of [-10, 10]) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 14), lampMat);
          strip.position.set(sx, 4, 0);
          envScene.add(strip);
        }
      }

      const rt = this.pmrem.fromScene(envScene, 0.03);
      envTex = rt.texture;
      this.cache.set(key, envTex);
      tex.dispose();
    }

    scene.environment = envTex;
  }
}

// ===== SCULPTED, BEVELED VEHICLE GEOMETRIES (Horizon Chase / Art of Rally style!) =====
// Extruded along X (width) from a sleek 2D side silhouette (Z = length, Y = height),
// centered cleanly and cached so zero geometry is rebuilt per spawn!

function buildExtrudedProfile(points: [number, number][], width: number, bevel = 0.12): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const depth = Math.max(0.2, width - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.85,
    bevelSegments: 3,
    curveSegments: 8,
  });

  // ExtrudeGeometry puts 2D shape in XY and extrudes along +Z.
  // Rotate +90° around Y so shape X maps to -Z (front is -Z, rear is +Z) and depth spans X!
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export interface SculptedVehicleGeos {
  sedanBody: THREE.BufferGeometry;
  sedanCabin: THREE.BufferGeometry;
  suvBody: THREE.BufferGeometry;
  suvCabin: THREE.BufferGeometry;
  pickupBody: THREE.BufferGeometry;
  pickupCabin: THREE.BufferGeometry;
  busetaBody: THREE.BufferGeometry;
}

let cachedVehicleGeos: SculptedVehicleGeos | null = null;

export function getSculptedVehicleGeos(): SculptedVehicleGeos {
  if (cachedVehicleGeos) return cachedVehicleGeos;

  // Note: shape X becomes -Z after rotateY(+PI/2), so +X = front (-Z), -X = rear (+Z)
  // 1. Sleek Aerodynamic Sedan (length ~4.35, width ~1.98)
  const sedanBody = buildExtrudedProfile(
    [
      [-2.12, 0.36],
      [2.08, 0.36],
      [2.16, 0.62],
      [2.02, 0.92],   // sloped nose
      [1.08, 1.02],   // hood line
      [-1.32, 1.02],  // beltline
      [-2.08, 0.96],  // trunk deck
      [-2.16, 0.68],
    ],
    1.96,
    0.13
  );

  const sedanCabin = buildExtrudedProfile(
    [
      [-1.45, 0.96],
      [1.05, 0.96],
      [0.48, 1.56],   // angled windshield!
      [-0.78, 1.56],  // sleek roof
      [-1.42, 1.04],  // angled rear glass!
    ],
    1.62,
    0.1
  );

  // 2. Muscular 4x4 SUV (Fortuner / 4Runner / Merú silhouette, length ~4.85, width ~2.16)
  const suvBody = buildExtrudedProfile(
    [
      [-2.35, 0.42],
      [2.32, 0.42],
      [2.42, 0.72],
      [2.26, 1.18],   // bold SUV hood nose
      [1.15, 1.24],
      [-2.28, 1.24],
      [-2.38, 0.85],
    ],
    2.14,
    0.14
  );

  const suvCabin = buildExtrudedProfile(
    [
      [-2.2, 1.16],
      [1.12, 1.16],
      [0.62, 1.92],   // angled SUV windshield
      [-1.85, 1.92],  // long enclosed roof
      [-2.22, 1.28],  // subtle angled tailgate
    ],
    1.9,
    0.12
  );

  // 3. Pickup 4x4 (Hilux / Machito silhouette, length ~4.85, width ~2.12)
  const pickupBody = buildExtrudedProfile(
    [
      [-2.36, 0.42],
      [2.34, 0.42],
      [2.42, 0.72],
      [2.28, 1.14],
      [1.15, 1.2],
      [-2.34, 1.16],
      [-2.38, 0.75],
    ],
    2.1,
    0.13
  );

  const pickupCabin = buildExtrudedProfile(
    [
      [-0.25, 1.12],
      [1.18, 1.12],
      [0.65, 1.84],   // sloped pickup windshield
      [-0.2, 1.84],
    ],
    1.84,
    0.1
  );

  // 4. Venezuelan Encava Buseta (rounded front nose & curved roof!)
  const busetaBody = buildExtrudedProfile(
    [
      [-3.38, 0.44],
      [3.32, 0.44],
      [3.44, 0.85],
      [3.35, 1.55],
      [2.95, 2.52],   // sloped panoramic buseta windshield!
      [-3.12, 2.54],  // curved roof
      [-3.4, 2.28],
      [-3.42, 0.85],
    ],
    2.44,
    0.16
  );

  cachedVehicleGeos = {
    sedanBody,
    sedanCabin,
    suvBody,
    suvCabin,
    pickupBody,
    pickupCabin,
    busetaBody,
  };
  return cachedVehicleGeos;
}

// ===== DYNAMIC PARTICLE SYSTEM (Water Spray in Rain, Wall/Crash Sparks, Turbo Exhaust) =====
interface Particle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  maxAge: number;
  baseScale: number;
  gravity: number;
}

export class ParticleFX {
  private scene: THREE.Scene;
  private particles: Particle[] = [];
  private sparkGeo = new THREE.OctahedronGeometry(0.08, 0);
  private sprayGeo = new THREE.SphereGeometry(0.11, 6, 6);
  private maxParticles = 75;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public clear(): void {
    for (const p of this.particles) this.scene.remove(p.mesh);
    this.particles = [];
  }

  public emitSparks(x: number, y: number, z: number, count = 10): void {
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) break;
      const mat = new THREE.MeshBasicMaterial({
        color: Math.random() < 0.5 ? 0xfef08a : 0xff6b35,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vx: (Math.random() - 0.5) * 9,
        vy: 2.5 + Math.random() * 5.5,
        vz: 4 + Math.random() * 10,
        age: 0,
        maxAge: 0.35 + Math.random() * 0.25,
        baseScale: 0.7 + Math.random() * 0.8,
        gravity: 18,
      });
    }
  }

  public emitWaterSpray(x: number, z: number, speedMs: number): void {
    if (this.particles.length >= this.maxParticles) return;
    const mat = new THREE.MeshBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.42,
    });
    const mesh = new THREE.Mesh(this.sprayGeo, mat);
    mesh.position.set(x + (Math.random() - 0.5) * 0.35, 0.14, z + 0.85);
    this.scene.add(mesh);
    this.particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 1.1 + Math.random() * 1.4,
      vz: speedMs * 0.42 + 4,
      age: 0,
      maxAge: 0.28 + Math.random() * 0.18,
      baseScale: 0.9 + Math.random() * 0.7,
      gravity: 6.5,
    });
  }

  public emitTurboTrail(x: number, z: number, colorHex: number): void {
    if (this.particles.length >= this.maxParticles) return;
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.75,
    });
    const mesh = new THREE.Mesh(this.sparkGeo, mat);
    mesh.position.set(x + 0.28 + (Math.random() - 0.5) * 0.12, 0.44, z + 1.1);
    this.scene.add(mesh);
    this.particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 1.2,
      vy: 0.3 + Math.random() * 0.8,
      vz: 14 + Math.random() * 8,
      age: 0,
      maxAge: 0.22 + Math.random() * 0.12,
      baseScale: 0.9 + Math.random() * 0.6,
      gravity: 0,
    });
  }

  public update(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      p.vy -= p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.04, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;

      const t = p.age / p.maxAge;
      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, (1 - t) * 0.85);
      p.mesh.scale.setScalar(p.baseScale * (1 + t * 0.8));

      if (p.age >= p.maxAge) {
        this.scene.remove(p.mesh);
        mat.dispose();
        this.particles.splice(i, 1);
      }
    }
  }
}
