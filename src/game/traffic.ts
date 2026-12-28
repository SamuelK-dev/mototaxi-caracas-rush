import * as THREE from 'three';
import {
  LANE_CENTERS,
  LANE_WIDTH,
  ONCOMING_LANE_X,
  CONTRAVIA_DIVIDER_X,
  SHOULDER_CENTERS,
  ROAD_MAX_X,
} from './world';
import {
  getBusetaRearBannerTexture,
  getContactShadowTexture,
  getRandomVenezuelanPlate,
} from './plates';
import { createGlowSprite, getSculptedVehicleGeos } from './visuals';

export type TrafficKind = 'sedan' | 'suv' | 'taxi' | 'pickup' | 'buseta' | 'accidentado' | 'moto';

export interface TrafficVehicle {
  id: number;
  kind: TrafficKind;
  oncoming: boolean;
  mesh: THREE.Group;
  x: number;
  targetX: number;
  z: number;
  speedMs: number;        // positive = same direction, negative = ONCOMING (contravía!)
  width: number;
  length: number;
  nearMissed: boolean;
  hit: boolean;
  // Buseta erratic lane-cut telegraphing
  laneChangeTimer: number;
  laneChangeDir: number;  // -1, 0, 1
  blinkerLeft?: THREE.Mesh;
  blinkerRight?: THREE.Mesh;
  hornNudgeOffset: number;
}

export interface RoadHazard {
  id: number;
  kind: 'pothole' | 'alcabala' | 'oil';
  mesh: THREE.Group;
  x: number;
  z: number;
  width: number;
  length: number;
  resolved: boolean; // hit, jumped over, or dodged
  sirenRed?: THREE.Mesh;
  sirenBlue?: THREE.Mesh;
  officerArms?: THREE.Mesh[];
}

export interface TrafficStepEvents {
  nearMisses: { vehicle: TrafficVehicle; tightness: number }[];
  crashes: { source: 'vehicle' | 'alcabala'; x: number }[];
  potholeHits: number;
  potholeWheelies: number;
  oilHits: number;
  alcabalasDodged: number;
}

export class TrafficManager {
  private scene: THREE.Scene;
  public vehicles: TrafficVehicle[] = [];
  public hazards: RoadHazard[] = [];
  private nextId = 1;
  private spawnDistAccum = 0;
  private oncomingDistAccum = 0;
  private hazardDistAccum = 0;
  private oilDistAccum = 0;
  private alcabalaDistAccum = 0;
  private oilTexture: THREE.CanvasTexture | null = null;
  private clock = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public clear(): void {
    for (const v of this.vehicles) this.scene.remove(v.mesh);
    for (const h of this.hazards) this.scene.remove(h.mesh);
    this.vehicles = [];
    this.hazards = [];
    this.spawnDistAccum = 0;
    this.oncomingDistAccum = 0;
    this.hazardDistAccum = 0;
    this.oilDistAccum = 0;
    this.alcabalaDistAccum = 0;
  }

  /** Sudden Caracas Tranca / Cola: 3 slow vehicles packed across normal lanes! */
  public spawnTrancaJam(): void {
    const zBase = -215;
    // Leave 1 lane or wide gap + contravía open so skilled riders can honk/weave through!
    const openLane = Math.floor(Math.random() * LANE_CENTERS.length);
    for (let i = 0; i < LANE_CENTERS.length; i++) {
      if (i === openLane) continue;
      const x = LANE_CENTERS[i] + (Math.random() - 0.5) * 0.3;
      const z = zBase - (i % 2) * 5.5;
      const kinds: TrafficKind[] = ['sedan', 'suv', 'buseta', 'taxi'];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      this.spawnVehicleAtX(x, z, kind, false);
      const last = this.vehicles[this.vehicles.length - 1];
      if (last) last.speedMs = 6.5; // creeping Caracas cola!
    }
  }

  /** Creates a visible golden-marked street-race rival motorcycle for a Pique duel! */
  public createPiqueRivalMesh(): THREE.Group {
    const { group } = this.buildVehicleMesh('moto', false);
    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.38, 0),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    beacon.position.set(0, 2.45, 0);
    beacon.name = 'rivalBeacon';
    group.add(beacon);
    this.scene.add(group);
    return group;
  }

  public seedInitialTraffic(): void {
    // Breathable, readable Caracas highway traffic ahead (with another moto & an oncoming car!)
    const zSpots = [-68, -112, -156, -204, -252];
    for (let i = 0; i < zSpots.length; i++) {
      const z = zSpots[i];
      const laneIdx = Math.floor(Math.random() * LANE_CENTERS.length);
      const x = LANE_CENTERS[laneIdx] + (Math.random() - 0.5) * 0.55;
      const forceKind: TrafficKind | undefined =
        i === 1 ? 'moto' : Math.random() < 0.22 ? 'buseta' : undefined;
      this.spawnVehicleAtX(x, z, forceKind, false);
    }
    // Early oncoming car in the contravía lane so player immediately sees it's two-way!
    this.spawnVehicleAtX(ONCOMING_LANE_X, -185, 'sedan', true);
  }

  public applyHornWave(
    playerX: number,
    rangeMeters: number,
    forceStrength: number,
    obeyChance: number
  ): { nudged: number; ignored: number } {
    let nudged = 0;
    let ignored = 0;
    for (const v of this.vehicles) {
      if (v.kind === 'accidentado' || v.oncoming) continue;
      if (v.z < -2 && v.z > -rangeMeters) {
        const dx = v.x - playerX;
        if (Math.abs(dx) < 4.8) {
          // Not every Caracas driver obeys your horn! Busetas & big SUVs are extra stubborn.
          const kindPenalty =
            v.kind === 'buseta' || v.kind === 'suv'
              ? -0.18
              : v.kind === 'moto'
                ? 0.22
                : 0;
          const finalChance = THREE.MathUtils.clamp(obeyChance + kindPenalty, 0.22, 0.92);

          if (Math.random() > finalChance) {
            ignored++;
            continue;
          }

          const pushDir = dx >= 0 ? 1 : -1;
          if (v.laneChangeDir === -pushDir) {
            v.laneChangeDir = 0;
            v.laneChangeTimer = 0;
          }
          v.hornNudgeOffset = THREE.MathUtils.clamp(
            v.hornNudgeOffset + pushDir * forceStrength,
            -1.55,
            1.55
          );
          v.targetX = THREE.MathUtils.clamp(
            v.x + pushDir * forceStrength,
            CONTRAVIA_DIVIDER_X + 1.35,
            ROAD_MAX_X - 1.1
          );
          nudged++;
        }
      }
    }
    return { nudged, ignored };
  }

  public update(
    dt: number,
    playerSpeedMs: number,
    playerX: number,
    isWheelie: boolean,
    difficulty: number
  ): TrafficStepEvents {
    this.clock += dt;
    const events: TrafficStepEvents = {
      nearMisses: [],
      crashes: [],
      potholeHits: 0,
      potholeWheelies: 0,
      oilHits: 0,
      alcabalasDodged: 0,
    };

    const distDelta = playerSpeedMs * dt;
    this.spawnDistAccum += distDelta;
    this.oncomingDistAccum += distDelta;
    this.hazardDistAccum += distDelta;
    this.oilDistAccum += distDelta;
    this.alcabalaDistAccum += distDelta;

    // Lighter, more readable traffic cadence so high-speed bikes (200-300 km/h) feel great!
    const spawnInterval = Math.max(25, 39 - difficulty * 4.5);
    if (this.spawnDistAccum >= spawnInterval && this.vehicles.length < 20) {
      this.spawnDistAccum = 0;
      this.spawnTrafficWave(difficulty);
    }

    // Spawn ONCOMING traffic in the left contravía lane (snug against left wall — zero gap!)
    const oncomingInterval = Math.max(58, 92 - difficulty * 10);
    if (this.oncomingDistAccum >= oncomingInterval) {
      this.oncomingDistAccum = 0;
      const z = -285 - Math.random() * 25;
      const tooClose = this.vehicles.some((v) => v.oncoming && Math.abs(v.z - z) < 48);
      if (!tooClose) {
        const kinds: TrafficKind[] = ['sedan', 'suv', 'pickup', 'taxi'];
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        // Positioned slightly toward the outer wall so there's ZERO room to slip around on the left!
        this.spawnVehicleAtX(ONCOMING_LANE_X - 0.15 + (Math.random() - 0.5) * 0.25, z, kind, true);
      }
    }

    // Spawn potholes (huecos)
    const potholeInterval = Math.max(66, 98 - difficulty * 10);
    if (this.hazardDistAccum >= potholeInterval) {
      this.hazardDistAccum = 0;
      this.spawnPothole(-265 - Math.random() * 40);
    }

    // Spawn iridescent Venezuelan gasoil / diesel slicks on the asphalt!
    const oilInterval = Math.max(92, 145 - difficulty * 14);
    if (this.oilDistAccum >= oilInterval) {
      this.oilDistAccum = 0;
      this.spawnOilSlick(-275 - Math.random() * 35);
    }

    // Spawn periodic Alcabala Express checkpoint!
    const alcabalaInterval = 420 - difficulty * 35;
    if (this.alcabalaDistAccum >= alcabalaInterval) {
      this.alcabalaDistAccum = 0;
      this.spawnAlcabala(-305);
    }

    // Update vehicles (honest handlebar-width moto hitbox!)
    const bikeHalfW = 0.48;
    const bikeHalfL = 1.08;

    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];
      // Relative movement toward camera (+Z)
      const relSpeed = playerSpeedMs - v.speedMs;
      v.z += relSpeed * dt;

      // Stopped broken-down cars on the shoulder flash BOTH hazard lights!
      if (v.kind === 'accidentado') {
        const blinkOn = Math.floor(this.clock * 5) % 2 === 0;
        if (v.blinkerLeft) v.blinkerLeft.visible = blinkOn;
        if (v.blinkerRight) v.blinkerRight.visible = blinkOn;
      }

      // Buseta, SUV, pickup & fellow MOTO agile lane-change AI (normal-direction lanes only)
      if (!v.oncoming && (v.kind === 'buseta' || v.kind === 'pickup' || v.kind === 'suv' || v.kind === 'moto') && v.z > -120 && v.z < -28) {
        const chance = v.kind === 'moto' ? 0.48 : v.kind === 'buseta' ? 0.36 : 0.16;
        if (v.laneChangeTimer === 0 && v.laneChangeDir === 0 && Math.random() < dt * chance) {
          const dir = v.x > 1.7 ? -1 : 1;
          const nextX = v.x + dir * LANE_WIDTH;
          if (nextX >= -3.6 && nextX <= 7.0) {
            v.laneChangeDir = dir;
            v.laneChangeTimer = v.kind === 'moto' ? 0.55 : 0.72;
          }
        }
      }

      if (v.laneChangeTimer > 0) {
        v.laneChangeTimer -= dt;
        const blinkOn = Math.floor(this.clock * 12) % 2 === 0;
        if (v.blinkerLeft) v.blinkerLeft.visible = v.laneChangeDir < 0 && blinkOn;
        if (v.blinkerRight) v.blinkerRight.visible = v.laneChangeDir > 0 && blinkOn;
        if (v.laneChangeTimer <= 0 && v.laneChangeDir !== 0) {
          v.targetX = THREE.MathUtils.clamp(v.x + v.laneChangeDir * LANE_WIDTH, -3.5, 6.9);
          v.laneChangeDir = 0;
          if (v.blinkerLeft) v.blinkerLeft.visible = false;
          if (v.blinkerRight) v.blinkerRight.visible = false;
        }
      }

      // Smooth lateral movement (horn dodge or lane switch; AI motos lean realistically!)
      const prevX = v.x;
      v.x += (v.targetX - v.x) * Math.min(1, dt * (v.kind === 'moto' ? 6.2 : 4.5));
      const lateralVel = (v.x - prevX) / Math.max(0.001, dt);

      v.mesh.position.set(v.x, 0, v.z);
      const baseRotY = v.oncoming ? Math.PI : 0;
      v.mesh.rotation.y = baseRotY + THREE.MathUtils.clamp(-lateralVel * 0.03, -0.14, 0.14);
      if (v.kind === 'moto') {
        v.mesh.rotation.z = THREE.MathUtils.clamp(-lateralVel * 0.055, -0.34, 0.34);
      }

      // Collision & Near-Miss check (player is at z = 0)
      const halfW = v.width * 0.5;
      const halfL = v.length * 0.5;
      const zOverlap = Math.abs(v.z) < halfL + bikeHalfL;
      const xDist = Math.abs(v.x - playerX);

      if (!v.hit && zOverlap && xDist < halfW + bikeHalfW) {
        v.hit = true;
        events.crashes.push({ source: 'vehicle', x: v.x });
      } else if (
        !v.hit &&
        !v.nearMissed &&
        v.z > -0.5 &&
        v.z < halfL + 3.2 &&
        playerSpeedMs > 12 &&
        xDist >= halfW + bikeHalfW &&
        xDist < halfW + bikeHalfW + 1.42
      ) {
        v.nearMissed = true;
        const tightness = 1 - (xDist - (halfW + bikeHalfW)) / 1.38;
        events.nearMisses.push({ vehicle: v, tightness });
      }

      // Despawn behind camera or way too far ahead
      if (v.z > 24 || v.z < -340) {
        this.scene.remove(v.mesh);
        this.vehicles.splice(i, 1);
      }
    }

    // Update road hazards (huecos & alcabalas)
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.z += playerSpeedMs * dt;
      h.mesh.position.z = h.z;

      // Animate alcabala flashing siren lights & police officers waving halt!
      if (h.kind === 'alcabala' && h.sirenRed && h.sirenBlue) {
        const phase = Math.floor(this.clock * 8) % 2 === 0;
        (h.sirenRed.material as THREE.MeshBasicMaterial).color.setHex(phase ? 0xff2222 : 0x440808);
        (h.sirenBlue.material as THREE.MeshBasicMaterial).color.setHex(phase ? 0x081544 : 0x2288ff);
        if (h.officerArms) {
          h.officerArms.forEach((arm, idx) => {
            arm.rotation.z = (idx === 0 ? -2.45 : 2.35) + Math.sin(this.clock * 9 + idx * 1.4) * 0.32;
          });
        }
      }

      const xDist = Math.abs(h.x - playerX);
      const zOverlap = Math.abs(h.z) < h.length * 0.5 + bikeHalfL;

      if (!h.resolved && zOverlap && xDist < h.width * 0.5 + bikeHalfW) {
        h.resolved = true;
        if (h.kind === 'pothole') {
          if (isWheelie) {
            events.potholeWheelies++;
          } else {
            events.potholeHits++;
          }
        } else if (h.kind === 'oil') {
          events.oilHits++;
        } else if (h.kind === 'alcabala') {
          events.crashes.push({ source: 'alcabala', x: h.x });
        }
      } else if (!h.resolved && h.kind === 'alcabala' && h.z > h.length * 0.5 + 2.5) {
        // Player zipped safely past the alcabala!
        h.resolved = true;
        if (playerSpeedMs > 22) {
          events.alcabalasDodged++;
        }
      }

      if (h.z > 24) {
        this.scene.remove(h.mesh);
        this.hazards.splice(i, 1);
      }
    }

    return events;
  }

  private spawnTrafficWave(difficulty: number): void {
    const zBase = -265 - Math.random() * 25;
    // Lighter waves (1-2 vehicles most of the time, spaced cleanly for 200+ km/h speeds!)
    const roll = Math.random();
    const count = roll < 0.12 + difficulty * 0.08 ? 3 : roll < 0.72 ? 2 : 1;

    // Candidate X slots across the 4 normal lanes, plus occasional divider straddler
    const slots = [...LANE_CENTERS];
    if (Math.random() < 0.3) {
      const dividerSpots = [-1.7, 1.7, 5.1];
      slots[Math.floor(Math.random() * slots.length)] =
        dividerSpots[Math.floor(Math.random() * dividerSpots.length)];
    }

    const chosenXs = slots.sort(() => Math.random() - 0.5).slice(0, count);

    for (let i = 0; i < chosenXs.length; i++) {
      const z = zBase - i * (16 + Math.random() * 14);
      const jitter = (Math.random() - 0.5) * 0.65;
      const x = THREE.MathUtils.clamp(chosenXs[i] + jitter, CONTRAVIA_DIVIDER_X + 1.4, 7.2);
      const tooClose = this.vehicles.some((v) => !v.oncoming && Math.abs(v.x - x) < 2.6 && Math.abs(v.z - z) < 24);
      if (tooClose) continue;
      this.spawnVehicleAtX(x, z, undefined, false);
    }

    // Occasional broken-down car on the right hombrilla so the right edge isn't a free exploit
    if (Math.random() < 0.24 + difficulty * 0.05) {
      const shoulderX = SHOULDER_CENTERS[0];
      const sz = zBase - 18 - Math.random() * 20;
      const tooClose = this.vehicles.some((v) => Math.abs(v.x - shoulderX) < 2.5 && Math.abs(v.z - sz) < 34);
      if (!tooClose) {
        this.spawnVehicleAtX(shoulderX, sz, Math.random() < 0.75 ? 'accidentado' : 'taxi', false);
      }
    }
  }

  private spawnVehicleAtX(x: number, z: number, forceKind?: TrafficKind, oncoming = false): void {
    let kind: TrafficKind = forceKind ?? 'sedan';
    if (!forceKind) {
      const r = Math.random();
      if (r < 0.16) kind = 'moto';
      else if (r < 0.32) kind = 'buseta';
      else if (r < 0.54) kind = 'suv';
      else if (r < 0.68) kind = 'taxi';
      else if (r < 0.82) kind = 'pickup';
      else kind = 'sedan';
    }

    const { group, width, length, blinkerLeft, blinkerRight } = this.buildVehicleMesh(kind, oncoming);
    group.position.set(x, 0, z);
    if (oncoming) group.rotation.y = Math.PI;
    this.scene.add(group);

    // Calibrated realistic Caracas rush-hour speeds so even the 72 km/h Bera Milan scooter overtakes smoothly!
    const baseSpeed = oncoming
      ? -(14 + Math.random() * 6)
      : kind === 'accidentado'
        ? 0
        : kind === 'moto'
          ? 15 + Math.random() * 4.5
          : kind === 'buseta'
            ? 9 + Math.random() * 3
            : 10.5 + Math.random() * 4.5;

    this.vehicles.push({
      id: this.nextId++,
      kind,
      oncoming,
      mesh: group,
      x,
      targetX: x,
      z,
      speedMs: baseSpeed,
      width,
      length,
      nearMissed: false,
      hit: false,
      laneChangeTimer: 0,
      laneChangeDir: 0,
      blinkerLeft,
      blinkerRight,
      hornNudgeOffset: 0,
    });
  }

  private buildVehicleMesh(kind: TrafficKind, oncoming = false): {
    group: THREE.Group;
    width: number;
    length: number;
    blinkerLeft?: THREE.Mesh;
    blinkerRight?: THREE.Mesh;
  } {
    const group = new THREE.Group();
    const geos = getSculptedVehicleGeos();
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x16161c, roughness: 0.86, metalness: 0.08 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.88 });
    const bumperMat = new THREE.MeshStandardMaterial({ color: 0x20232d, roughness: 0.52, metalness: 0.35 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1a2c,
      roughness: 0.08,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xff2432 });
    const shadowMat = new THREE.MeshBasicMaterial({
      map: getContactShadowTexture(),
      transparent: true,
      depthWrite: false,
    });

    const addShadow = (w: number, l: number) => {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.32, l * 1.18), shadowMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.025;
      group.add(sh);
    };

    const addWheelWithRim = (x: number, y: number, z: number, radius: number, thickness: number) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thickness, 16), wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(x, y, z);
      group.add(w);
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, thickness + 0.02, 12),
        rimMat
      );
      rim.rotation.z = Math.PI / 2;
      rim.position.set(x, y, z);
      group.add(rim);
    };

    if (kind === 'moto') {
      // Sleek sculpted fellow Venezuelan mototaxista / delivery rider!
      const width = 0.96;
      const length = 2.35;
      addShadow(width * 1.15, length * 1.1);

      const bikeColors = [0xd62828, 0x1d6bd6, 0xf2b705, 0x2b8a3e, 0x1f2937];
      const bikeMat = new THREE.MeshPhysicalMaterial({
        color: bikeColors[Math.floor(Math.random() * bikeColors.length)],
        roughness: 0.25,
        metalness: 0.35,
        clearcoat: 0.85,
      });
      const riderJacketColors = [0x1e293b, 0xffe033, 0xe63946, 0x2563eb];
      const jacketMat = new THREE.MeshStandardMaterial({
        color: riderJacketColors[Math.floor(Math.random() * riderJacketColors.length)],
        roughness: 0.72,
      });
      const helmetMat = new THREE.MeshPhysicalMaterial({
        color: Math.random() < 0.5 ? 0x111827 : 0xf8fafc,
        roughness: 0.16,
        metalness: 0.2,
        clearcoat: 1.0,
      });

      for (const wz of [-0.78, 0.78]) {
        addWheelWithRim(0, 0.34, wz, 0.34, 0.16);
      }

      // Sculpted rounded fuel tank + engine core + front fork
      const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.55, 6, 12), bikeMat);
      tank.rotation.x = Math.PI / 2;
      tank.position.set(0, 0.82, -0.18);
      group.add(tank);

      const engineCore = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.45, 6, 10), bumperMat);
      engineCore.rotation.x = Math.PI / 2;
      engineCore.position.set(0, 0.52, 0.05);
      group.add(engineCore);

      for (const s of [-0.11, 0.11]) {
        const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), rimMat);
        fork.position.set(s, 0.68, -0.62);
        fork.rotation.x = -0.34;
        group.add(fork);
      }

      const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.85, 10), rimMat);
      muffler.rotation.x = Math.PI / 2 - 0.14;
      muffler.position.set(0.25, 0.44, 0.48);
      group.add(muffler);

      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.86, 8), bumperMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 1.05, -0.52);
      group.add(bar);

      // Tail light + soft red glow + Venezuelan mini plate + front headlight
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.08), tailLightMat);
      tl.position.set(0, 0.82, 0.9);
      group.add(tl);

      const tlGlow = createGlowSprite('rgba(255,60,70,0.9)', 'rgba(255,0,30,0.35)', 0.9, 0.9, 0.65);
      tlGlow.position.set(0, 0.82, 0.98);
      group.add(tlGlow);

      const motoPlate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.18),
        new THREE.MeshBasicMaterial({ map: getRandomVenezuelanPlate(false) })
      );
      motoPlate.position.set(0, 0.62, 0.94);
      group.add(motoPlate);

      const hl = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfff8c9 })
      );
      hl.position.set(0, 0.92, -0.82);
      group.add(hl);

      const blinkerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
      const blinkerLeft = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), blinkerMat);
      blinkerLeft.position.set(-0.28, 0.8, 0.86);
      blinkerLeft.visible = false;
      group.add(blinkerLeft);

      const blinkerRight = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), blinkerMat);
      blinkerRight.position.set(0.28, 0.8, 0.86);
      blinkerRight.visible = false;
      group.add(blinkerRight);

      // Rounded CapsuleGeometry rider torso & arms!
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.34, 6, 12), jacketMat);
      torso.position.set(0, 1.24, 0.08);
      torso.rotation.x = -0.24;
      group.add(torso);

      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), helmetMat);
      helmet.position.set(0, 1.72, -0.02);
      group.add(helmet);

      if (Math.random() < 0.45) {
        const bagColors = [0xff4d4f, 0xff8c00, 0x10b981];
        const bagMat = new THREE.MeshStandardMaterial({
          color: bagColors[Math.floor(Math.random() * bagColors.length)],
          roughness: 0.55,
        });
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.54, 0.42), bagMat);
        bag.position.set(0, 1.32, 0.42);
        group.add(bag);
      }

      return { group, width, length, blinkerLeft, blinkerRight };
    }

    if (kind === 'buseta') {
      // Sculpted Curved Venezuelan Encava / Camionetica!
      const width = 2.48;
      const length = 6.9;
      addShadow(width, length);

      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0xf4f2ea,
        roughness: 0.3,
        metalness: 0.15,
        clearcoat: 0.75,
        clearcoatRoughness: 0.2,
      });
      const stripeColors = [0xd62828, 0x0077b6, 0x2a9d8f, 0xf77f00];
      const stripeMat = new THREE.MeshPhysicalMaterial({
        color: stripeColors[Math.floor(Math.random() * stripeColors.length)],
        roughness: 0.25,
        metalness: 0.25,
        clearcoat: 0.8,
      });

      const body = new THREE.Mesh(geos.busetaBody, bodyMat);
      group.add(body);

      const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.06, 0.24, 0.22), rimMat);
      rearBumper.position.set(0, 0.5, length * 0.5 + 0.04);
      group.add(rearBumper);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(width + 0.03, 0.44, length * 0.94), stripeMat);
      stripe.position.set(0, 1.18, 0.02);
      group.add(stripe);

      const sideWindows = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.62, length * 0.78), glassMat);
      sideWindows.position.set(0, 1.94, 0.05);
      group.add(sideWindows);

      // Authentic Venezuelan rear buseta window with route & "DIOS ME GUÍA"!
      const rearWin = new THREE.Mesh(
        new THREE.PlaneGeometry(width * 0.8, 0.78),
        new THREE.MeshBasicMaterial({ map: getBusetaRearBannerTexture() })
      );
      rearWin.position.set(0, 1.92, length * 0.5 + 0.04);
      group.add(rearWin);

      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 0.34),
        new THREE.MeshBasicMaterial({ map: getRandomVenezuelanPlate(true) })
      );
      plate.position.set(0, 0.84, length * 0.5 + 0.05);
      group.add(plate);

      const ac = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.55, 1.4, 6, 12),
        new THREE.MeshStandardMaterial({ color: 0xdbe2ef, roughness: 0.42 })
      );
      ac.rotation.x = Math.PI / 2;
      ac.scale.set(1.1, 0.32, 1);
      ac.position.set(0, 2.66, -0.35);
      group.add(ac);

      const blinkerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
      let blinkerLeft: THREE.Mesh | undefined;
      let blinkerRight: THREE.Mesh | undefined;
      for (const s of [-1, 1]) {
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.08), tailLightMat);
        tl.position.set(s * 0.86, 0.88, length * 0.5 + 0.04);
        group.add(tl);

        const tlGlow = createGlowSprite('rgba(255,55,65,0.9)', 'rgba(255,0,20,0.3)', 1.15, 1.15, 0.6);
        tlGlow.position.set(s * 0.86, 0.88, length * 0.5 + 0.14);
        group.add(tlGlow);

        const topDot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), tailLightMat);
        topDot.position.set(s * 1.0, 2.46, length * 0.5 + 0.02);
        group.add(topDot);

        const bl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.1), blinkerMat);
        bl.position.set(s * 1.02, 1.16, length * 0.5 + 0.06);
        bl.visible = false;
        group.add(bl);
        if (s < 0) blinkerLeft = bl;
        else blinkerRight = bl;
      }

      for (const sx of [-1, 1]) {
        for (const sz of [-2.15, 2.15]) {
          addWheelWithRim(sx * 1.14, 0.42, sz, 0.42, 0.3);
        }
      }

      return { group, width, length, blinkerLeft, blinkerRight };
    }

    // === SCULPTED GLOSSY CLEARCOAT SEDAN / SUV / PICKUP / TAXI / ACCIDENTADO ===
    const sedanPalette = [0xc93b3b, 0x2563eb, 0xe5e7eb, 0x16a34a, 0x92400e, 0x475569, 0xe07a5f, 0x1e293b];
    const suvPalette = [0x111827, 0xf8fafc, 0x334155, 0x065f46, 0x881337, 0x94a3b8];
    const bodyColor =
      kind === 'taxi'
        ? 0xf6c90e
        : kind === 'accidentado'
          ? 0x8d99ae
          : kind === 'suv'
            ? suvPalette[Math.floor(Math.random() * suvPalette.length)]
            : kind === 'pickup'
              ? (Math.random() < 0.5 ? 0xf1f5f9 : 0x2f4858)
              : sedanPalette[Math.floor(Math.random() * sedanPalette.length)];

    const width = kind === 'suv' ? 2.16 : kind === 'pickup' ? 2.12 : 1.98;
    const length = kind === 'suv' || kind === 'pickup' ? 4.8 : 4.32;
    addShadow(width, length);

    // Clearcoat automotive paint reflecting the Caracas sky!
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: bodyColor,
      roughness: 0.26,
      metalness: 0.32,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });

    if (kind === 'suv') {
      group.add(new THREE.Mesh(geos.suvBody, bodyMat));
      group.add(new THREE.Mesh(geos.suvCabin, glassMat));

      // Painted roof cap over tinted SUV greenhouse
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.08, 2.38), bodyMat);
      roof.position.set(0, 1.97, 0.58);
      group.add(roof);

      // Chrome roof rails
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.25, 8), rimMat);
        rail.rotation.x = Math.PI / 2;
        rail.position.set(s * 0.78, 2.06, 0.58);
        group.add(rail);
      }

      // Iconic rear-mounted spare tire on tailgate (Merú / Prado / Autana!)
      const spareTire = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.24, 16), wheelMat);
      spareTire.rotation.x = Math.PI / 2;
      spareTire.position.set(0.32, 1.16, length * 0.5 + 0.14);
      group.add(spareTire);

      const spareCover = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.26, 14), bodyMat);
      spareCover.rotation.x = Math.PI / 2;
      spareCover.position.set(0.32, 1.16, length * 0.5 + 0.15);
      group.add(spareCover);
    } else if (kind === 'pickup') {
      group.add(new THREE.Mesh(geos.pickupBody, bodyMat));
      group.add(new THREE.Mesh(geos.pickupCabin, glassMat));

      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.85), bodyMat);
      roof.position.set(0, 1.88, -0.25);
      group.add(roof);

      // Dark cargo bed interior + tubular sport rollbar
      const bed = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.08, 1.9), bumperMat);
      bed.position.set(0, 1.21, 1.28);
      group.add(bed);

      const rollbar = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.055, 8, 14, Math.PI), bumperMat);
      rollbar.position.set(0, 1.16, 0.35);
      group.add(rollbar);
    } else {
      // Sculpted aerodynamic Sedan / Taxi / Accidentado!
      group.add(new THREE.Mesh(geos.sedanBody, bodyMat));
      group.add(new THREE.Mesh(geos.sedanCabin, glassMat));

      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.07, 1.24), bodyMat);
      roof.position.set(0, 1.61, 0.14);
      group.add(roof);

      if (kind === 'taxi') {
        const sign = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.11, 0.34, 6, 10),
          new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
        );
        sign.rotation.z = Math.PI / 2;
        sign.position.set(0, 1.74, 0.05);
        group.add(sign);
      }
    }

    // Sculpted bumpers + chrome exhaust tip + aerodynamic side mirrors
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.22, 0.16), bumperMat);
    rearBumper.position.set(0, 0.42, length * 0.5 + 0.04);
    group.add(rearBumper);

    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.22, 0.16), bumperMat);
    frontBumper.position.set(0, 0.42, -(length * 0.5 + 0.04));
    group.add(frontBumper);

    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 10), rimMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(width * 0.32, 0.34, length * 0.5 + 0.12);
    group.add(exhaust);

    for (const s of [-1, 1]) {
      const mirror = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.12, 6, 8), bodyMat);
      mirror.rotation.z = Math.PI / 2;
      mirror.position.set(s * (width * 0.5 + 0.06), kind === 'suv' ? 1.34 : 1.12, -0.52);
      group.add(mirror);
    }

    // Glowing Tail lights + soft red glow sprites + Blinkers
    const blinkerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
    let blinkerLeft: THREE.Mesh | undefined;
    let blinkerRight: THREE.Mesh | undefined;
    const tlY = kind === 'suv' ? 0.94 : 0.8;
    for (const s of [-1, 1]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.06), tailLightMat);
      tl.position.set(s * (width * 0.35), tlY, length * 0.5 + 0.04);
      group.add(tl);

      const tlGlow = createGlowSprite('rgba(255,55,70,0.9)', 'rgba(255,0,25,0.3)', 1.05, 1.05, 0.58);
      tlGlow.position.set(s * (width * 0.35), tlY, length * 0.5 + 0.14);
      group.add(tlGlow);

      if (kind === 'pickup' || kind === 'suv' || kind === 'accidentado') {
        const bl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.08), blinkerMat);
        bl.position.set(s * (width * 0.42), tlY + 0.18, length * 0.5 + 0.06);
        bl.visible = kind === 'accidentado';
        group.add(bl);
        if (s < 0) blinkerLeft = bl;
        else blinkerRight = bl;
      }
    }

    if (kind === 'accidentado') {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.26, 0.85, 12),
        new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.55 })
      );
      cone.position.set(0, 0.42, length * 0.5 + 2.2);
      group.add(cone);
    }

    // Authentic Venezuelan license plate (front AND rear!)
    const plateTex = getRandomVenezuelanPlate(kind === 'taxi');
    const plateMat = new THREE.MeshBasicMaterial({ map: plateTex });
    const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), plateMat);
    rearPlate.position.set(kind === 'suv' ? -0.44 : 0, kind === 'suv' ? 0.78 : 0.68, length * 0.5 + 0.05);
    group.add(rearPlate);

    const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), plateMat);
    frontPlate.rotation.y = Math.PI;
    frontPlate.position.set(0, 0.64, -(length * 0.5 + 0.05));
    group.add(frontPlate);

    // Bright Headlights + bright additive glow halos (especially dramatic in contravía!)
    const headLightMat = new THREE.MeshBasicMaterial({ color: oncoming ? 0xffffff : 0xfef08a });
    for (const s of [-1, 1]) {
      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(oncoming ? 0.44 : 0.34, oncoming ? 0.2 : 0.15, 0.08),
        headLightMat
      );
      hl.position.set(s * (width * 0.35), kind === 'suv' ? 0.92 : 0.76, -(length * 0.5 + 0.04));
      group.add(hl);

      if (oncoming) {
        const hlGlow = createGlowSprite('rgba(255,255,235,1)', 'rgba(255,230,140,0.45)', 2.4, 2.4, 0.9);
        hlGlow.position.set(s * (width * 0.35), kind === 'suv' ? 0.92 : 0.76, -(length * 0.5 + 0.2));
        group.add(hlGlow);
      }
    }

    // 4 smooth wheels with shiny metallic rims
    const wheelR = kind === 'suv' || kind === 'pickup' ? 0.39 : 0.34;
    for (const sx of [-1, 1]) {
      for (const sz of [-length * 0.31, length * 0.31]) {
        addWheelWithRim(sx * (width * 0.47), wheelR, sz, wheelR, 0.25);
      }
    }

    return { group, width, length, blinkerLeft, blinkerRight };
  }

  private spawnPothole(z: number): void {
    // Can spawn across normal lanes, dividers, right shoulder, or occasionally contravía
    const spots = [
      ...LANE_CENTERS,
      -1.7,
      1.7,
      5.1,
      ...SHOULDER_CENTERS,
    ];
    const x = spots[Math.floor(Math.random() * spots.length)] + (Math.random() - 0.5) * 0.5;

    const group = new THREE.Group();
    // Jagged dark crater rim
    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.25, 0.06, 7),
      new THREE.MeshLambertMaterial({ color: 0xf4b41a, flatShading: true })
    );
    rim.position.y = 0.03;
    group.add(rim);

    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.08, 7),
      new THREE.MeshBasicMaterial({ color: 0x0b0a10 })
    );
    hole.position.y = 0.04;
    group.add(hole);

    // Tiny orange warning stick/cone beside the pothole so it's legible from far away!
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.2, 0.68, 5),
      new THREE.MeshLambertMaterial({ color: 0xff5a1f, flatShading: true })
    );
    cone.position.set(1.1, 0.34, -0.35);
    group.add(cone);

    group.position.set(x, 0, z);
    this.scene.add(group);

    this.hazards.push({
      id: this.nextId++,
      kind: 'pothole',
      mesh: group,
      x,
      z,
      width: 1.9,
      length: 1.9,
      resolved: false,
    });
  }

  private getOilSlickTexture(): THREE.CanvasTexture {
    if (this.oilTexture) return this.oilTexture;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, 256, 256);

    // Organic irregular iridescent rainbow gasoil / diesel spill!
    const drawBlob = (cx: number, cy: number, rx: number, ry: number) => {
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(rx, ry));
      grad.addColorStop(0.0, 'rgba(18, 16, 28, 0.94)');
      grad.addColorStop(0.32, 'rgba(124, 58, 237, 0.84)');  // iridescent purple
      grad.addColorStop(0.55, 'rgba(6, 182, 212, 0.78)');   // diesel cyan sheen
      grad.addColorStop(0.76, 'rgba(132, 204, 22, 0.65)');  // oily lime rainbow rim
      grad.addColorStop(0.92, 'rgba(20, 20, 30, 0.45)');
      grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawBlob(128, 128, 92, 118);
    drawBlob(92, 95, 58, 72);
    drawBlob(164, 158, 54, 66);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.oilTexture = tex;
    return tex;
  }

  private spawnOilSlick(z: number): void {
    // Spawns on any normal lane (or occasionally contravía!)
    const spots = [...LANE_CENTERS, ONCOMING_LANE_X];
    const x = spots[Math.floor(Math.random() * spots.length)] + (Math.random() - 0.5) * 0.4;

    const group = new THREE.Group();
    const mat = new THREE.MeshPhysicalMaterial({
      map: this.getOilSlickTexture(),
      transparent: true,
      roughness: 0.08,
      metalness: 0.45,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const slick = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 5.4), mat);
    slick.rotation.x = -Math.PI / 2;
    slick.position.y = 0.045;
    group.add(slick);

    group.position.set(x, 0, z);
    this.scene.add(group);

    this.hazards.push({
      id: this.nextId++,
      kind: 'oil',
      mesh: group,
      x,
      z,
      width: 2.35,
      length: 4.5,
      resolved: false,
    });
  }

  private buildPoliceOfficer(withBaton: boolean): { group: THREE.Group; waveArm: THREE.Mesh } {
    const g = new THREE.Group();
    const uniformMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72 });
    const vestMat = new THREE.MeshStandardMaterial({ color: 0xbef264, roughness: 0.42 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.65 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5 });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ map: getContactShadowTexture(), transparent: true, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.03;
    g.add(sh);

    // Rounded CapsuleGeometry legs, torso & arms!
    for (const sx of [-0.13, 0.13]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.62, 6, 10), uniformMat);
      leg.position.set(sx, 0.42, 0);
      g.add(leg);
    }

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.34, 6, 12), uniformMat);
    torso.position.y = 1.15;
    g.add(torso);

    const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.24, 0.44, 12), vestMat);
    vest.position.y = 1.15;
    g.add(vest);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), skinMat);
    head.position.y = 1.68;
    g.add(head);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.19, 0.15, 12), capMat);
    cap.position.y = 1.84;
    g.add(cap);

    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.2), uniformMat);
    brim.position.set(0, 1.77, 0.16);
    g.add(brim);

    const badge = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), goldMat);
    badge.position.set(0, 1.84, 0.2);
    g.add(badge);

    const idleArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.4, 6, 8), uniformMat);
    idleArm.position.set(withBaton ? -0.34 : 0.34, 1.14, 0);
    idleArm.rotation.z = withBaton ? 0.16 : -0.16;
    g.add(idleArm);

    const armGeo = new THREE.CapsuleGeometry(0.075, 0.42, 6, 8);
    armGeo.translate(0, 0.24, 0);
    const waveArm = new THREE.Mesh(armGeo, uniformMat);
    waveArm.position.set(withBaton ? 0.34 : -0.34, 1.4, 0);

    if (withBaton) {
      const baton = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.42, 8),
        new THREE.MeshBasicMaterial({ color: 0xff5a1f })
      );
      baton.position.set(0, 0.62, 0);
      waveArm.add(baton);
      const bGlow = createGlowSprite('rgba(255,120,40,1)', 'rgba(255,60,0,0.4)', 0.9, 0.9, 0.85);
      bGlow.position.set(0, 0.72, 0);
      waveArm.add(bGlow);
    } else {
      const hand = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf8fafc })
      );
      hand.position.set(0, 0.52, 0);
      waveArm.add(hand);
    }

    g.add(waveArm);
    return { group: g, waveArm };
  }

  private spawnAlcabala(z: number): void {
    const placements = [-1.8, 1.6, 4.9];
    const x = placements[Math.floor(Math.random() * placements.length)];
    const side = x < 0 ? -1 : 1;
    const geos = getSculptedVehicleGeos();

    const group = new THREE.Group();

    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 5.4),
      new THREE.MeshBasicMaterial({ map: getContactShadowTexture(), transparent: true, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.025;
    group.add(sh);

    // Sculpted glossy Police SUV patrol vehicle angled across the checkpoint!
    const patrolGroup = new THREE.Group();
    patrolGroup.rotation.y = side * 0.32;
    const patrolBody = new THREE.Mesh(
      geos.suvBody,
      new THREE.MeshPhysicalMaterial({ color: 0x0f1c33, roughness: 0.26, metalness: 0.35, clearcoat: 0.9 })
    );
    patrolGroup.add(patrolBody);
    const patrolCab = new THREE.Mesh(
      geos.suvCabin,
      new THREE.MeshPhysicalMaterial({ color: 0x111d30, roughness: 0.1, metalness: 0.4, clearcoat: 1.0 })
    );
    patrolGroup.add(patrolCab);
    const patrolRoof = new THREE.Mesh(
      new THREE.BoxGeometry(1.74, 0.08, 2.38),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    patrolRoof.position.set(0, 1.97, 0.58);
    patrolGroup.add(patrolRoof);
    group.add(patrolGroup);

    // Flashing red & blue siren bar with bright additive glow!
    const sirenRed = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.36, 6, 8),
      new THREE.MeshBasicMaterial({ color: 0xff2222 })
    );
    sirenRed.rotation.z = Math.PI / 2;
    sirenRed.position.set(-0.4, 2.12, 0.1);
    group.add(sirenRed);

    const sirenBlue = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.36, 6, 8),
      new THREE.MeshBasicMaterial({ color: 0x2288ff })
    );
    sirenBlue.rotation.z = Math.PI / 2;
    sirenBlue.position.set(0.4, 2.12, 0.1);
    group.add(sirenBlue);

    const redGlow = createGlowSprite('rgba(255,50,60,1)', 'rgba(255,0,20,0.4)', 2.2, 2.2, 0.8);
    redGlow.position.set(-0.4, 2.18, 0.1);
    group.add(redGlow);

    const blueGlow = createGlowSprite('rgba(60,160,255,1)', 'rgba(0,90,255,0.4)', 2.2, 2.2, 0.8);
    blueGlow.position.set(0.4, 2.18, 0.1);
    group.add(blueGlow);

    // === TWO 3D POLICE OFFICERS standing right in front of the patrol car! ===
    const officerLeft = this.buildPoliceOfficer(true);
    officerLeft.group.position.set(-1.25, 0, 2.65);
    group.add(officerLeft.group);

    const officerRight = this.buildPoliceOfficer(false);
    officerRight.group.position.set(1.25, 0, 2.55);
    group.add(officerRight.group);

    // Smooth round traffic cones in front of the officers
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.5 });
    for (let c = -2; c <= 2; c++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.85, 12), coneMat);
      cone.position.set(c * 0.95, 0.42, 3.65);
      group.add(cone);
    }

    group.position.set(x, 0, z);
    this.scene.add(group);

    this.hazards.push({
      id: this.nextId++,
      kind: 'alcabala',
      mesh: group,
      x,
      z,
      width: 4.3,
      length: 5.8,
      resolved: false,
      sirenRed,
      sirenBlue,
      officerArms: [officerLeft.waveArm, officerRight.waveArm],
    });
  }
}
