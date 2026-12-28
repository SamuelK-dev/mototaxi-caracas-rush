import * as THREE from 'three';
import { TimeOfDay, WeatherType } from './types';
import { getBillboardTexture, getBuildingFacadeTexture } from './plates';

export const ROAD_WIDTH = 17.0;          // 5 exact lanes of 3.4m (1 contravía + 4 normal), zero outer-wall exploit gap!
export const LANE_WIDTH = 3.4;
export const ONCOMING_LANE_X = -6.8;     // left-most lane: CONTRAVÍA snug against left wall (-8.5)
export const CONTRAVIA_DIVIDER_X = -5.1; // double yellow line separating contravía from normal lanes
export const LANE_CENTERS = [-3.4, 0.0, 3.4, 6.8];
export const SHOULDER_CENTERS = [6.8];
export const ROAD_MIN_X = -7.65;         // concrete barrier left edge (no gap behind oncoming cars!)
export const ROAD_MAX_X = 7.65;          // concrete barrier right edge (no gap behind right-lane cars!)

const CHUNK_LENGTH = 55;
const NUM_CHUNKS = 9;

const HIGHWAY_SIGNS = [
  ['CHACAÍTO', 'ALTAMIRA', '→'],
  ['PLAZA VZLA', 'SABANA GRANDE', '↑'],
  ['LAS MERCEDES', 'CHUAO', '→'],
  ['PETARE', 'LA CALIFORNIA', '↑'],
  ['EL VALLE', 'AUTOPISTA', '←'],
  ['LOS CORTIJOS', 'BOLEÍTA', '→'],
  ['PARQUE CENTRAL', 'BELLAS ARTES', '↑'],
];

interface RoadChunk {
  group: THREE.Group;
  zStart: number;
}

interface GuacamayaBird {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  phase: number;
}

export class CaracasWorld {
  public readonly scene: THREE.Scene;
  private chunks: RoadChunk[] = [];
  private sunGroup: THREE.Group;
  private avilaGroup: THREE.Group;
  private signCounter = 0;
  private roadTexOffset = 0;

  // Dynamic atmosphere references
  private hemiLight!: THREE.HemisphereLight;
  private sunLight!: THREE.DirectionalLight;
  private backLight!: THREE.DirectionalLight;
  private skyCanvas!: HTMLCanvasElement;
  private skyTex!: THREE.CanvasTexture;
  private sunMesh!: THREE.Mesh;
  private haloMesh!: THREE.Mesh;
  private cloudMat!: THREE.MeshBasicMaterial;
  private starsPoints!: THREE.Points;
  private mountainMatFar!: THREE.MeshLambertMaterial;
  private mountainMatNear!: THREE.MeshLambertMaterial;
  private roadMaterial: THREE.MeshLambertMaterial;
  private groundMat: THREE.MeshLambertMaterial;
  private lampGlowMat: THREE.MeshBasicMaterial;
  private windowMat: THREE.MeshBasicMaterial;

  // 3D Rain streaks
  private rainLines!: THREE.LineSegments;
  private rainPositions!: Float32Array;
  private rainCount = 520;
  private isRaining = false;

  // Caracas Guacamayas (Macaws) flying across the sky!
  private guacamayas: GuacamayaBird[] = [];
  private guacamayaTimer = 2.5;
  private currentTimeOfDay: TimeOfDay = 'sunset';
  private worldClock = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    // Shared materials updated by setAtmosphere()
    this.groundMat = new THREE.MeshLambertMaterial({ color: 0x3b2a34, flatShading: true });
    this.lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd180 });
    this.windowMat = new THREE.MeshBasicMaterial({ color: 0xffd275 });

    // Default golden-hour Caracas sunset
    scene.fog = new THREE.FogExp2(0xd96b43, 0.0046);
    scene.background = new THREE.Color(0x2d1b4e);

    this.setupLighting();
    this.sunGroup = this.createSunsetSky();
    this.avilaGroup = this.createElAvilaRange();

    this.roadMaterial = this.createRoadMaterial();
    this.buildRoadChunks();
    this.createRainSystem();
    this.setAtmosphere('sunset', 'clear');
  }

  private setupLighting(): void {
    this.hemiLight = new THREE.HemisphereLight(0xffb47d, 0x2c2040, 1.15);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffa45b, 1.85);
    this.sunLight.position.set(-45, 38, -120);
    this.scene.add(this.sunLight);

    // Subtle cool rim from twilight sky behind
    this.backLight = new THREE.DirectionalLight(0x6d5acf, 0.55);
    this.backLight.position.set(30, 20, 60);
    this.scene.add(this.backLight);
  }

  private createSunsetSky(): THREE.Group {
    const group = new THREE.Group();

    // Big retro gradient sky dome (canvas redrawn per time of day / weather)
    this.skyCanvas = document.createElement('canvas');
    this.skyCanvas.width = 32;
    this.skyCanvas.height = 256;
    this.skyTex = new THREE.CanvasTexture(this.skyCanvas);
    this.skyTex.colorSpace = THREE.SRGBColorSpace;

    const domeGeo = new THREE.SphereGeometry(420, 20, 16);
    const domeMat = new THREE.MeshBasicMaterial({
      map: this.skyTex,
      side: THREE.BackSide,
      fog: false,
      depthWrite: false,
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    group.add(dome);

    // Stylized Sun / Moon disc on sky
    const sunGeo = new THREE.CircleGeometry(32, 24);
    const sunMat = new THREE.MeshBasicMaterial({
      color: 0xffd269,
      fog: false,
    });
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.sunMesh.position.set(-42, 42, -340);
    group.add(this.sunMesh);

    // Soft glow halo
    const haloGeo = new THREE.CircleGeometry(56, 24);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xff7b39,
      transparent: true,
      opacity: 0.28,
      fog: false,
    });
    this.haloMesh = new THREE.Mesh(haloGeo, haloMat);
    this.haloMesh.position.set(-42, 42, -342);
    group.add(this.haloMesh);

    // Night stars field
    const starCount = 260;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42; // upper dome only
      const r = 370;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starsPoints = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, fog: false })
    );
    this.starsPoints.visible = false;
    group.add(this.starsPoints);

    // Retro low-poly clouds
    this.cloudMat = new THREE.MeshBasicMaterial({
      color: 0xffa06b,
      transparent: true,
      opacity: 0.45,
      fog: false,
    });
    for (let i = 0; i < 12; i++) {
      const w = 24 + (i % 4) * 16;
      const cloud = new THREE.Mesh(new THREE.BoxGeometry(w, 2.8, 7), this.cloudMat);
      cloud.position.set(-180 + i * 34, 52 + (i % 3) * 12, -285 - (i % 3) * 20);
      group.add(cloud);
    }

    this.scene.add(group);
    return group;
  }

  private createElAvilaRange(): THREE.Group {
    const group = new THREE.Group();

    // Distant iconic Caracas backdrop: El Ávila mountain ridge looming along the left & horizon!
    this.mountainMatFar = new THREE.MeshLambertMaterial({
      color: 0x3b2c59,
      flatShading: true,
      fog: false,
    });
    this.mountainMatNear = new THREE.MeshLambertMaterial({
      color: 0x2f4b47,
      flatShading: true,
      fog: false,
    });

    // Main horizon peaks
    const peaks = [
      { x: -175, z: -270, r: 95, h: 115, near: false },
      { x: -95, z: -260, r: 85, h: 132, near: true }, // Pico Ávila
      { x: -12, z: -275, r: 105, h: 102, near: false },
      { x: 82, z: -265, r: 90, h: 124, near: true },  // Pico Naiguatá silhouette
      { x: 175, z: -270, r: 95, h: 98, near: false },
      // Side flanks along the left of the Fajardo highway
      { x: -155, z: -150, r: 80, h: 82, near: true },
      { x: -165, z: -40, r: 85, h: 74, near: true },
    ];

    for (const p of peaks) {
      const geo = new THREE.ConeGeometry(p.r, p.h, 6);
      const mesh = new THREE.Mesh(geo, p.near ? this.mountainMatNear : this.mountainMatFar);
      mesh.position.set(p.x, p.h * 0.44 - 8, p.z);
      mesh.rotation.y = p.x * 0.03;
      group.add(mesh);
    }

    // Iconic Hotel Humboldt cylindrical tower silhouette perched atop Pico Ávila!
    const humboldt = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.2, 16, 8),
      new THREE.MeshBasicMaterial({ color: 0xffdfb0, fog: false })
    );
    humboldt.position.set(-95, 118, -260);
    group.add(humboldt);

    // Subtle red aviation beacon on top of Humboldt
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xff3b3b, fog: false })
    );
    beacon.position.set(-95, 127.2, -260);
    group.add(beacon);

    this.scene.add(group);
    return group;
  }

  private createRoadMaterial(): THREE.MeshLambertMaterial {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Sun-baked Caracas highway asphalt
    ctx.fillStyle = '#33343d';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle retro pixel grain / worn asphalt streaks
    for (let i = 0; i < 1600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, y, 4, 8);
    }

    // Slightly darker tire wear tracks in all 5 lanes (1 contravía + 4 normal, 102.4px each)
    ctx.fillStyle = 'rgba(18, 18, 24, 0.22)';
    const laneXs = [51, 154, 256, 358, 461];
    for (const lx of laneXs) {
      ctx.fillRect(lx - 18, 0, 10, 512);
      ctx.fillRect(lx + 8, 0, 10, 512);
    }

    // Red-tinted asphalt warning strip & oncoming arrows in the CONTRAVÍA lane (px 6..98, center 51)
    ctx.fillStyle = 'rgba(220, 38, 38, 0.16)';
    ctx.fillRect(6, 0, 92, 512);
    ctx.fillStyle = 'rgba(255, 224, 102, 0.6)';
    for (let y = 70; y < 512; y += 256) {
      // Downward-pointing arrow indicating ONCOMING traffic (contravía!)
      ctx.fillRect(47, y, 8, 38);
      ctx.beginPath();
      ctx.moveTo(33, y + 36);
      ctx.lineTo(69, y + 36);
      ctx.lineTo(51, y + 62);
      ctx.closePath();
      ctx.fill();
    }

    // Left & right outer edge white lines right beside the concrete barriers
    ctx.fillStyle = '#ececec';
    ctx.fillRect(4, 0, 5, 512);
    ctx.fillRect(503, 0, 5, 512);

    // DOUBLE SOLID YELLOW LINE separating Contravía from the 4 normal lanes! (x = -5.1 -> px 102)
    ctx.fillStyle = '#f5c242';
    ctx.fillRect(98, 0, 4, 512);
    ctx.fillRect(105, 0, 4, 512);

    // Dashed lane dividers between the 4 normal lanes (512 / 64 = 8 exact tiles for seamless chunk joins)
    ctx.fillStyle = '#e8e8e8';
    const dividers = [205, 307, 410];
    for (const dx of dividers) {
      for (let y = 0; y < 512; y += 64) {
        ctx.fillRect(dx - 2, y + 10, 5, 34);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 3);
    tex.anisotropy = 4;
    tex.colorSpace = THREE.SRGBColorSpace;

    return new THREE.MeshLambertMaterial({ map: tex });
  }

  private buildRoadChunks(): void {
    for (let i = 0; i < NUM_CHUNKS; i++) {
      const zStart = 35 - i * CHUNK_LENGTH;
      const group = this.createChunkMesh(i);
      group.position.z = zStart;
      this.scene.add(group);
      this.chunks.push({ group, zStart });
    }
  }

  private createChunkMesh(index: number): THREE.Group {
    const group = new THREE.Group();

    // Road deck
    const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, CHUNK_LENGTH);
    const roadMesh = new THREE.Mesh(roadGeo, this.roadMaterial);
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.set(0, 0, -CHUNK_LENGTH / 2);
    group.add(roadMesh);

    // Surrounding ground planes (valley floor + concrete embankment)
    const leftGround = new THREE.Mesh(new THREE.PlaneGeometry(140, CHUNK_LENGTH), this.groundMat);
    leftGround.rotation.x = -Math.PI / 2;
    leftGround.position.set(-ROAD_WIDTH / 2 - 70, -0.35, -CHUNK_LENGTH / 2);
    group.add(leftGround);

    const rightGround = new THREE.Mesh(new THREE.PlaneGeometry(140, CHUNK_LENGTH), this.groundMat);
    rightGround.rotation.x = -Math.PI / 2;
    rightGround.position.set(ROAD_WIDTH / 2 + 70, -0.35, -CHUNK_LENGTH / 2);
    group.add(rightGround);

    // Concrete Jersey barriers ("defensas") with yellow-black retro paint stripes
    const barrierMat = new THREE.MeshLambertMaterial({ color: 0xa59a92, flatShading: true });
    const stripeMat = new THREE.MeshLambertMaterial({ color: 0xf4b41a, flatShading: true });
    const barrierGeo = new THREE.BoxGeometry(0.65, 1.05, CHUNK_LENGTH);
    for (const side of [-1, 1]) {
      const barrier = new THREE.Mesh(barrierGeo, barrierMat);
      barrier.position.set(side * (ROAD_WIDTH / 2 + 0.35), 0.52, -CHUNK_LENGTH / 2);
      group.add(barrier);

      // Painted accent blocks along the defense wall
      for (let z = -6; z > -CHUNK_LENGTH; z -= 14) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.25, 3.2), stripeMat);
        cap.position.set(side * (ROAD_WIDTH / 2 + 0.35), 0.96, z);
        group.add(cap);
      }
    }

    // Highway streetlamps (warm sodium orange glow at sunset/night, dim in sunny day)
    const poleMat = new THREE.MeshLambertMaterial({ color: 0x5c5b66 });
    for (const z of [-12, -40]) {
      for (const side of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 7.6, 5), poleMat);
        pole.position.set(side * (ROAD_WIDTH / 2 + 1.05), 3.8, z);
        group.add(pole);

        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 0.14), poleMat);
        arm.position.set(side * (ROAD_WIDTH / 2 + 0.2), 7.5, z);
        group.add(arm);

        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 0.32), this.lampGlowMat);
        bulb.position.set(side * (ROAD_WIDTH / 2 - 0.55), 7.36, z);
        group.add(bulb);
      }
    }

    // Tropical royal palms, textured Caracas buildings & Venezuelan billboards on both sides
    this.populateScenery(group, index);

    // Every 3rd chunk gets an iconic green Venezuelan highway gantry sign!
    if (index % 3 === 1) {
      const gantry = this.createHighwayGantry(this.signCounter++);
      gantry.position.set(0, 0, -26);
      group.add(gantry);
    } else if (index % 3 === 2) {
      // Venezuelan highway roadside illuminated billboard ("AREPAS 24 HORAS", "REPUESTOS EL CHIVO", etc.)
      const side = index % 2 === 0 ? 1 : -1;
      const bb = this.createBillboard(index, side);
      bb.position.set(side * (ROAD_WIDTH / 2 + 5.8), 0, -28);
      group.add(bb);
    }

    return group;
  }

  private createBillboard(seed: number, side: number): THREE.Group {
    const g = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6, metalness: 0.4 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 9.2, 6), steelMat);
    post.position.y = 4.6;
    g.add(post);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(8.6, 3.4, 0.35), steelMat);
    frame.position.set(0, 9.6, 0);
    frame.rotation.y = side * -0.22;
    g.add(frame);

    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(8.3, 3.15),
      new THREE.MeshBasicMaterial({ map: getBillboardTexture(seed) })
    );
    face.position.set(0, 9.6, 0.2);
    face.rotation.y = side * -0.22;
    g.add(face);

    return g;
  }

  private populateScenery(group: THREE.Group, seed: number): void {
    const buildingPalette = [0xb8664e, 0xd48e66, 0x7a5c72, 0xc77c58, 0x5d4c6b, 0x9c5548];
    const facadeTex = getBuildingFacadeTexture();
    const roofDetailMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x6e4f3c, flatShading: true });
    const frondMat = new THREE.MeshLambertMaterial({ color: 0x2e6f40, flatShading: true });

    // Low-poly Caracas buildings (mix of tall blocks & hillside terracotta houses with facade texture & rooftop tanks)
    for (const side of [-1, 1]) {
      for (let b = 0; b < 3; b++) {
        const hash = Math.abs(Math.sin((seed + 1) * 19.3 + b * 7.1 + side * 3.7));
        const w = 6 + hash * 10;
        const d = 8 + ((hash * 13) % 7);
        const h = 9 + ((hash * 37) % 28);
        const color = buildingPalette[Math.floor(hash * buildingPalette.length) % buildingPalette.length];

        const bMesh = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshStandardMaterial({ color, map: facadeTex, roughness: 0.82, metalness: 0.05 })
        );
        const xOff = side * (ROAD_WIDTH / 2 + 10 + w * 0.5 + (b % 2) * 8);
        const zOff = -8 - b * 17;
        bMesh.position.set(xOff, h * 0.5 - 0.5, zOff);
        group.add(bMesh);

        // Iconic Caracas rooftop water tank / penthouse box
        const tank = new THREE.Mesh(new THREE.BoxGeometry(w * 0.35, 2.2, d * 0.35), roofDetailMat);
        tank.position.set(xOff, h + 0.5, zOff);
        group.add(tank);

        // Glowing warm apartment windows facing the highway
        const winRows = Math.min(4, Math.floor(h / 5));
        for (let r = 0; r < winRows; r++) {
          if ((r + b + seed) % 2 === 0) {
            const win = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.1, d * 0.55), this.windowMat);
            win.position.set(
              xOff - side * (w * 0.5 + 0.05),
              3.5 + r * 4.5,
              zOff
            );
            group.add(win);
          }
        }
      }

      // 2 tropical palm trees per side
      for (let p = 0; p < 2; p++) {
        const palm = new THREE.Group();
        const trunkH = 6.5 + ((seed + p) % 3) * 1.4;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, trunkH, 5), trunkMat);
        trunk.position.y = trunkH * 0.5;
        trunk.rotation.z = side * -0.08;
        palm.add(trunk);

        // Crown of 5 low-poly fronds
        for (let f = 0; f < 5; f++) {
          const angle = (f / 5) * Math.PI * 2 + seed;
          const frond = new THREE.Mesh(new THREE.ConeGeometry(0.65, 3.2, 4), frondMat);
          frond.position.set(
            Math.cos(angle) * 1.1,
            trunkH + 0.1,
            Math.sin(angle) * 1.1
          );
          frond.rotation.z = Math.cos(angle) * -1.15;
          frond.rotation.x = Math.sin(angle) * 1.15;
          palm.add(frond);
        }

        palm.position.set(
          side * (ROAD_WIDTH / 2 + 3.6 + p * 1.6),
          0,
          -14 - p * 26
        );
        group.add(palm);
      }
    }
  }

  private createHighwayGantry(signIndex: number): THREE.Group {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshLambertMaterial({ color: 0x7c808a, flatShading: true });

    // Side truss pillars
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.6, 0.55), steelMat);
      pillar.position.set(side * (ROAD_WIDTH / 2 + 1.2), 4.3, 0);
      group.add(pillar);
    }

    // Overhead beam
    const beam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 3.0, 0.55, 0.55), steelMat);
    beam.position.set(0, 8.2, 0);
    group.add(beam);

    // Green Venezuelan highway sign board (CanvasTexture)
    const entry = HIGHWAY_SIGNS[signIndex % HIGHWAY_SIGNS.length];
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 144;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#0e6b3e';
    ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 128);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 40px "Arial Black", Impact, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(entry[0], 30, 62);
    ctx.font = '700 30px Arial, sans-serif';
    ctx.fillStyle = '#ffd966';
    ctx.fillText(entry[1], 30, 110);

    ctx.font = '900 66px Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.fillText(entry[2], 478, 96);

    const signTex = new THREE.CanvasTexture(canvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 2.5, 0.22),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    board.position.set(0, 7.6, 0.35);
    group.add(board);

    return group;
  }

  private createRainSystem(): void {
    this.rainPositions = new Float32Array(this.rainCount * 6);
    for (let i = 0; i < this.rainCount; i++) {
      this.resetRaindrop(i, true);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xcbe8ff,
      transparent: true,
      opacity: 0.52,
    });
    this.rainLines = new THREE.LineSegments(geo, mat);
    this.rainLines.visible = false;
    this.scene.add(this.rainLines);
  }

  private resetRaindrop(i: number, randomY: boolean): void {
    const x = (Math.random() - 0.5) * 34;
    const y = randomY ? Math.random() * 18 : 14 + Math.random() * 6;
    const z = -Math.random() * 68;
    const base = i * 6;
    this.rainPositions[base] = x;
    this.rainPositions[base + 1] = y;
    this.rainPositions[base + 2] = z;
    this.rainPositions[base + 3] = x - 0.14;
    this.rainPositions[base + 4] = y - 1.15;
    this.rainPositions[base + 5] = z + 0.55;
  }

  private paintSkyGradient(stops: [number, string][]): void {
    const ctx = this.skyCanvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    for (const [pos, col] of stops) {
      grad.addColorStop(pos, col);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 256);
    this.skyTex.needsUpdate = true;
  }

  public setAtmosphere(timeOfDay: TimeOfDay, weather: WeatherType): void {
    this.currentTimeOfDay = timeOfDay;
    this.isRaining = weather === 'rain';
    this.rainLines.visible = this.isRaining;
    if (timeOfDay === 'night') {
      this.clearGuacamayas();
    }

    const sunMat = this.sunMesh.material as THREE.MeshBasicMaterial;
    const haloMat = this.haloMesh.material as THREE.MeshBasicMaterial;
    const rainMat = this.rainLines.material as THREE.LineBasicMaterial;

    if (timeOfDay === 'day') {
      if (this.isRaining) {
        // Tropical Caracas storm during the day
        this.paintSkyGradient([
          [0.0, '#2c3e50'],
          [0.4, '#4a6073'],
          [0.72, '#73899c'],
          [1.0, '#8fa3b0'],
        ]);
        this.scene.fog = new THREE.FogExp2(0x6f8496, 0.0085);
        this.scene.background = new THREE.Color(0x4a6073);
        this.hemiLight.color.setHex(0xb8cde0);
        this.hemiLight.groundColor.setHex(0x3a424d);
        this.hemiLight.intensity = 1.1;
        this.sunLight.color.setHex(0xd6e6f5);
        this.sunLight.intensity = 0.95;
        this.sunLight.position.set(25, 85, -70);
        this.backLight.color.setHex(0x8aa3b8);
        this.backLight.intensity = 0.45;
        this.sunMesh.visible = false;
        this.haloMesh.visible = false;
        this.cloudMat.color.setHex(0x526373);
        this.cloudMat.opacity = 0.82;
        this.lampGlowMat.color.setHex(0xffe099);
        this.windowMat.color.setHex(0xffe08a);
        this.mountainMatFar.color.setHex(0x3a5258);
        this.mountainMatNear.color.setHex(0x284b44);
        this.groundMat.color.setHex(0x35403c);
        rainMat.color.setHex(0xdaf0ff);
      } else {
        // Bright tropical Caribbean sunny day!
        this.paintSkyGradient([
          [0.0, '#0f5fb8'],
          [0.35, '#2b8ae2'],
          [0.68, '#7cc6f7'],
          [0.88, '#d4f1ff'],
          [1.0, '#bfe6ff'],
        ]);
        this.scene.fog = new THREE.FogExp2(0x9ed4f5, 0.0032);
        this.scene.background = new THREE.Color(0x2b8ae2);
        this.hemiLight.color.setHex(0xe8f6ff);
        this.hemiLight.groundColor.setHex(0x526b5c);
        this.hemiLight.intensity = 1.45;
        this.sunLight.color.setHex(0xfff6dc);
        this.sunLight.intensity = 2.2;
        this.sunLight.position.set(35, 110, -80);
        this.backLight.color.setHex(0x9bd3ff);
        this.backLight.intensity = 0.65;
        this.sunMesh.visible = true;
        this.haloMesh.visible = true;
        this.sunMesh.position.set(55, 128, -320);
        this.haloMesh.position.set(55, 128, -322);
        sunMat.color.setHex(0xfff7c2);
        haloMat.color.setHex(0xffe680);
        haloMat.opacity = 0.3;
        this.cloudMat.color.setHex(0xffffff);
        this.cloudMat.opacity = 0.78;
        this.lampGlowMat.color.setHex(0x8f96a3); // streetlamps off during sunny day
        this.windowMat.color.setHex(0x4c6278);   // reflective glass in daylight
        this.mountainMatFar.color.setHex(0x3a7d6c);
        this.mountainMatNear.color.setHex(0x2d6a4f); // lush green Ávila!
        this.groundMat.color.setHex(0x4a5e48);
      }
      this.starsPoints.visible = false;
    } else if (timeOfDay === 'night') {
      // Caracas night highway!
      this.paintSkyGradient(
        this.isRaining
          ? [
              [0.0, '#04060f'],
              [0.5, '#0b1224'],
              [0.85, '#17233b'],
              [1.0, '#1d2b44'],
            ]
          : [
              [0.0, '#030510'],
              [0.42, '#0a1026'],
              [0.74, '#182447'],
              [0.92, '#24315c'],
              [1.0, '#1c2442'],
            ]
      );
      this.scene.fog = new THREE.FogExp2(this.isRaining ? 0x0f182b : 0x101730, this.isRaining ? 0.0095 : 0.0056);
      this.scene.background = new THREE.Color(0x060a18);
      this.hemiLight.color.setHex(0x4c669e);
      this.hemiLight.groundColor.setHex(0x111524);
      this.hemiLight.intensity = 0.68;
      this.sunLight.color.setHex(0x82aaff);
      this.sunLight.intensity = 0.65;
      this.sunLight.position.set(40, 80, -110);
      this.backLight.color.setHex(0xff9f43); // subtle warm highway ambient
      this.backLight.intensity = 0.35;

      this.sunMesh.visible = !this.isRaining;
      this.haloMesh.visible = !this.isRaining;
      this.sunMesh.position.set(70, 112, -335);
      this.haloMesh.position.set(70, 112, -337);
      sunMat.color.setHex(0xeef6ff); // bright moon
      haloMat.color.setHex(0x7aa2f7);
      haloMat.opacity = 0.22;
      this.starsPoints.visible = !this.isRaining;
      this.cloudMat.color.setHex(0x1e2b47);
      this.cloudMat.opacity = this.isRaining ? 0.85 : 0.4;
      this.lampGlowMat.color.setHex(0xffcf6e); // glowing sodium streetlights!
      this.windowMat.color.setHex(0xffe082);   // lit Caracas skyline apartments!
      this.mountainMatFar.color.setHex(0x121830);
      this.mountainMatNear.color.setHex(0x162436);
      this.groundMat.color.setHex(0x141624);
      rainMat.color.setHex(0x9bc4ff);
    } else {
      // Sunset (Golden hour Caracas!)
      this.paintSkyGradient(
        this.isRaining
          ? [
              [0.0, '#1b142e'],
              [0.35, '#422c4a'],
              [0.68, '#7d4a54'],
              [1.0, '#6e4e57'],
            ]
          : [
              [0.0, '#140c2e'],
              [0.28, '#381d5c'],
              [0.48, '#8d2f63'],
              [0.64, '#df5c43'],
              [0.77, '#ff9d47'],
              [0.87, '#ffd573'],
              [1.0, '#c85a3a'],
            ]
      );
      this.scene.fog = new THREE.FogExp2(this.isRaining ? 0x6b4550 : 0xd96b43, this.isRaining ? 0.0082 : 0.0046);
      this.scene.background = new THREE.Color(0x2d1b4e);
      this.hemiLight.color.setHex(this.isRaining ? 0xc2938a : 0xffb47d);
      this.hemiLight.groundColor.setHex(0x2c2040);
      this.hemiLight.intensity = this.isRaining ? 0.92 : 1.15;
      this.sunLight.color.setHex(0xffa45b);
      this.sunLight.intensity = this.isRaining ? 1.05 : 1.85;
      this.sunLight.position.set(-45, 38, -120);
      this.backLight.color.setHex(0x6d5acf);
      this.backLight.intensity = 0.55;

      this.sunMesh.visible = !this.isRaining;
      this.haloMesh.visible = !this.isRaining;
      this.sunMesh.position.set(-42, 42, -340);
      this.haloMesh.position.set(-42, 42, -342);
      sunMat.color.setHex(0xffd269);
      haloMat.color.setHex(0xff7b39);
      haloMat.opacity = 0.28;
      this.starsPoints.visible = false;
      this.cloudMat.color.setHex(this.isRaining ? 0x573b4d : 0xffa06b);
      this.cloudMat.opacity = this.isRaining ? 0.8 : 0.45;
      this.lampGlowMat.color.setHex(0xffd180);
      this.windowMat.color.setHex(0xffd275);
      this.mountainMatFar.color.setHex(0x3b2c59);
      this.mountainMatNear.color.setHex(0x2f4b47);
      this.groundMat.color.setHex(0x3b2a34);
      rainMat.color.setHex(0xffd8c2);
    }

    // Wet dark asphalt sheen in rain!
    this.roadMaterial.color.setHex(this.isRaining ? 0x9aa9bd : 0xffffff);
  }

  private clearGuacamayas(): void {
    for (const g of this.guacamayas) this.scene.remove(g.group);
    this.guacamayas = [];
  }

  private spawnGuacamayaFlock(): void {
    // Caracas macaws fly in vibrant pairs or small flocks of 2–4!
    const count = 2 + Math.floor(Math.random() * 3);
    const fromLeft = Math.random() < 0.5;
    const baseY = 12 + Math.random() * 14;
    const baseZ = -45 - Math.random() * 65;
    const baseX = fromLeft ? -48 : 48;
    const speedX = (fromLeft ? 1 : -1) * (12 + Math.random() * 6);
    const scarlet = Math.random() < 0.35; // Blue-and-gold (iconic Caracas!) or Scarlet Macaw

    for (let i = 0; i < count; i++) {
      const bird = this.createGuacamayaMesh(scarlet);
      bird.group.position.set(
        baseX - Math.sign(speedX) * i * 3.8 + (Math.random() - 0.5) * 2,
        baseY + (Math.random() - 0.5) * 3.2,
        baseZ - i * 3.2
      );
      // Face flight direction
      bird.group.rotation.y = fromLeft ? Math.PI / 2 : -Math.PI / 2;
      this.scene.add(bird.group);

      this.guacamayas.push({
        group: bird.group,
        leftWing: bird.leftWing,
        rightWing: bird.rightWing,
        vx: speedX,
        vy: (Math.random() - 0.5) * 0.8,
        vz: 2.5 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  private createGuacamayaMesh(scarlet: boolean): {
    group: THREE.Group;
    leftWing: THREE.Mesh;
    rightWing: THREE.Mesh;
  } {
    const g = new THREE.Group();
    const topMat = new THREE.MeshBasicMaterial({ color: scarlet ? 0xef233c : 0x0ea5e9 });
    const bellyMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const tipMat = new THREE.MeshBasicMaterial({ color: scarlet ? 0x2563eb : 0x0284c7 });
    const beakMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });

    // Body + colorful yellow belly
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.34, 1.1), topMat);
    g.add(body);

    const belly = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.95), bellyMat);
    belly.position.y = -0.14;
    g.add(belly);

    // Long trailing macaw tail feathers!
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.75, 4), tipMat);
    tail.rotation.x = Math.PI / 2;
    tail.position.set(0, 0, -1.35);
    g.add(tail);

    // Curved macaw beak
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.32, 4), beakMat);
    beak.rotation.x = -Math.PI / 2;
    beak.position.set(0, -0.02, 0.68);
    g.add(beak);

    // Articulated flapping wings (pivoted at shoulders!)
    const leftGeo = new THREE.BoxGeometry(1.45, 0.08, 0.68);
    leftGeo.translate(-0.72, 0, 0);
    const leftWing = new THREE.Mesh(leftGeo, topMat);
    leftWing.position.set(-0.18, 0.06, 0.05);
    g.add(leftWing);

    const rightGeo = new THREE.BoxGeometry(1.45, 0.08, 0.68);
    rightGeo.translate(0.72, 0, 0);
    const rightWing = new THREE.Mesh(rightGeo, topMat);
    rightWing.position.set(0.18, 0.06, 0.05);
    g.add(rightWing);

    g.scale.setScalar(1.25); // Clearly readable soaring across the sky!
    return { group: g, leftWing, rightWing };
  }

  public update(distanceDelta: number, dt = 0.016): void {
    this.worldClock += dt;
    // Move and recycle physical road chunks so asphalt markings stay locked to hazards & barriers
    this.roadTexOffset += distanceDelta;

    let minZ = Infinity;
    for (const c of this.chunks) {
      c.group.position.z += distanceDelta;
      if (c.group.position.z < minZ) minZ = c.group.position.z;
    }

    for (const c of this.chunks) {
      if (c.group.position.z > CHUNK_LENGTH + 25) {
        c.group.position.z = minZ - CHUNK_LENGTH;
        minZ = c.group.position.z;
      }
    }

    // Animate random Caracas Guacamayas soaring across the sky during Day & Sunset!
    if (this.currentTimeOfDay !== 'night') {
      this.guacamayaTimer -= dt;
      if (this.guacamayaTimer <= 0 && this.guacamayas.length < 7) {
        this.spawnGuacamayaFlock();
        this.guacamayaTimer = 5.5 + Math.random() * 6.5;
      }
    }
    for (let i = this.guacamayas.length - 1; i >= 0; i--) {
      const b = this.guacamayas[i];
      b.group.position.x += b.vx * dt;
      b.group.position.y += (b.vy + Math.sin(this.worldClock * 3 + b.phase) * 0.6) * dt;
      b.group.position.z += b.vz * dt;

      const flap = Math.sin(this.worldClock * 11 + b.phase) * 0.65;
      b.leftWing.rotation.z = -flap;
      b.rightWing.rotation.z = flap;

      if (Math.abs(b.group.position.x) > 78 || b.group.position.z > 25) {
        this.scene.remove(b.group);
        this.guacamayas.splice(i, 1);
      }
    }

    // Animate 3D rain streaks slicing past the rider
    if (this.isRaining) {
      const fallY = 36 * dt;
      const rushZ = distanceDelta * 1.15;
      for (let i = 0; i < this.rainCount; i++) {
        const base = i * 6;
        this.rainPositions[base + 1] -= fallY;
        this.rainPositions[base + 4] -= fallY;
        this.rainPositions[base + 2] += rushZ;
        this.rainPositions[base + 5] += rushZ;

        if (this.rainPositions[base + 1] < 0 || this.rainPositions[base + 2] > 4) {
          this.resetRaindrop(i, false);
        }
      }
      (this.rainLines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Keep sun/Avila slightly parallaxed at infinity
    this.sunGroup.position.z = 0;
    this.avilaGroup.position.z = 0;
  }
}
