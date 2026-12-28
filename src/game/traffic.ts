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
  kind: 'pothole' | 'alcabala';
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
  private alcabalaDistAccum = 0;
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
      alcabalasDodged: 0,
    };

    const distDelta = playerSpeedMs * dt;
    this.spawnDistAccum += distDelta;
    this.oncomingDistAccum += distDelta;
    this.hazardDistAccum += distDelta;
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
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x16161c, roughness: 0.88, metalness: 0.08 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.32, metalness: 0.72 });
    const bumperMat = new THREE.MeshStandardMaterial({ color: 0x22252e, roughness: 0.6, metalness: 0.3 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1a2638, roughness: 0.16, metalness: 0.55 });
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
      const w = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thickness, 10), wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(x, y, z);
      group.add(w);
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, thickness + 0.02, 8),
        rimMat
      );
      rim.rotation.z = Math.PI / 2;
      rim.position.set(x, y, z);
      group.add(rim);
    };

    if (kind === 'moto') {
      // Fellow Venezuelan mototaxista / delivery rider weaving through traffic!
      const width = 0.96;
      const length = 2.35;
      addShadow(width * 1.15, length * 1.1);

      const bikeColors = [0xd62828, 0x1d6bd6, 0xf2b705, 0x2b8a3e, 0x1f2937];
      const bikeMat = new THREE.MeshStandardMaterial({
        color: bikeColors[Math.floor(Math.random() * bikeColors.length)],
        roughness: 0.35,
        metalness: 0.3,
        flatShading: true,
      });
      const riderJacketColors = [0x1e293b, 0xffe033, 0xe63946, 0x2563eb];
      const jacketMat = new THREE.MeshStandardMaterial({
        color: riderJacketColors[Math.floor(Math.random() * riderJacketColors.length)],
        roughness: 0.78,
        flatShading: true,
      });
      const helmetMat = new THREE.MeshStandardMaterial({
        color: Math.random() < 0.5 ? 0x111827 : 0xf8fafc,
        roughness: 0.25,
        metalness: 0.2,
      });

      // Front & rear tires with rims
      for (const wz of [-0.78, 0.78]) {
        addWheelWithRim(0, 0.34, wz, 0.34, 0.16);
      }

      // Moto body & fuel tank + chrome exhaust muffler
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 1.55), bikeMat);
      frame.position.set(0, 0.62, 0);
      group.add(frame);

      const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.85, 6), rimMat);
      muffler.rotation.x = Math.PI / 2 - 0.14;
      muffler.position.set(0.26, 0.44, 0.48);
      group.add(muffler);

      // Handlebars
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.86, 6), bumperMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 1.05, -0.52);
      group.add(bar);

      // Tail light, Venezuelan mini plate & front headlight
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.08), tailLightMat);
      tl.position.set(0, 0.82, 0.9);
      group.add(tl);

      const motoPlate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.18),
        new THREE.MeshBasicMaterial({ map: getRandomVenezuelanPlate(false) })
      );
      motoPlate.position.set(0, 0.62, 0.94);
      group.add(motoPlate);

      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.18, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xfff8c9 })
      );
      hl.position.set(0, 0.92, -0.82);
      group.add(hl);

      // Blinkers for lane-splitting turns
      const blinkerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
      const blinkerLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.08), blinkerMat);
      blinkerLeft.position.set(-0.28, 0.8, 0.86);
      blinkerLeft.visible = false;
      group.add(blinkerLeft);

      const blinkerRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.08), blinkerMat);
      blinkerRight.position.set(0.28, 0.8, 0.86);
      blinkerRight.visible = false;
      group.add(blinkerRight);

      // Rider torso leaning slightly forward + helmet
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.36), jacketMat);
      torso.position.set(0, 1.24, 0.08);
      torso.rotation.x = -0.22;
      group.add(torso);

      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 10), helmetMat);
      helmet.position.set(0, 1.72, -0.02);
      group.add(helmet);

      // 45% chance: Iconic square delivery thermal backpack (Yummy/PedidosYa Caracas vibe!)
      if (Math.random() < 0.45) {
        const bagColors = [0xff4d4f, 0xff8c00, 0x10b981];
        const bagMat = new THREE.MeshStandardMaterial({
          color: bagColors[Math.floor(Math.random() * bagColors.length)],
          roughness: 0.6,
          flatShading: true,
        });
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.56, 0.44), bagMat);
        bag.position.set(0, 1.32, 0.42);
        group.add(bag);
      }

      return { group, width, length, blinkerLeft, blinkerRight };
    }

    if (kind === 'buseta') {
      // Iconic Venezuelan Encava / Camionetica with route banner & Venezuelan public plate!
      const width = 2.48;
      const length = 6.9;
      addShadow(width, length);

      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ea, roughness: 0.4, metalness: 0.18, flatShading: true });
      const stripeColors = [0xd62828, 0x0077b6, 0x2a9d8f, 0xf77f00];
      const stripeMat = new THREE.MeshStandardMaterial({
        color: stripeColors[Math.floor(Math.random() * stripeColors.length)],
        roughness: 0.35,
        metalness: 0.25,
        flatShading: true,
      });

      const body = new THREE.Mesh(new THREE.BoxGeometry(width, 2.25, length), bodyMat);
      body.position.y = 1.48;
      group.add(body);

      // Chrome rear & front bumpers
      const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.26, 0.22), rimMat);
      rearBumper.position.set(0, 0.52, length * 0.5 + 0.06);
      group.add(rearBumper);

      // Colorful side/rear racing stripe
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.46, length + 0.04), stripeMat);
      stripe.position.y = 1.22;
      group.add(stripe);

      // Side windows band
      const sideWindows = new THREE.Mesh(new THREE.BoxGeometry(width + 0.03, 0.62, length * 0.8), glassMat);
      sideWindows.position.set(0, 1.98, 0);
      group.add(sideWindows);

      // Authentic Venezuelan rear buseta window with route & "DIOS ME GUÍA"!
      const rearWin = new THREE.Mesh(
        new THREE.PlaneGeometry(width * 0.82, 0.78),
        new THREE.MeshBasicMaterial({ map: getBusetaRearBannerTexture() })
      );
      rearWin.position.set(0, 1.98, length * 0.5 + 0.03);
      group.add(rearWin);

      // Venezuelan public transport plate on rear!
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 0.34),
        new THREE.MeshBasicMaterial({ map: getRandomVenezuelanPlate(true) })
      );
      plate.position.set(0, 0.84, length * 0.5 + 0.04);
      group.add(plate);

      // Roof AC unit + rear marker LEDs
      const ac = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.28, 2.2), new THREE.MeshStandardMaterial({ color: 0xcbd2d9, roughness: 0.5 }));
      ac.position.set(0, 2.72, -0.4);
      group.add(ac);

      // Tail lights + bright lane-change blinkers + roof red marker dots
      const blinkerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
      let blinkerLeft: THREE.Mesh | undefined;
      let blinkerRight: THREE.Mesh | undefined;
      for (const s of [-1, 1]) {
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.08), tailLightMat);
        tl.position.set(s * 0.86, 0.88, length * 0.5 + 0.03);
        group.add(tl);

        const topDot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.06), tailLightMat);
        topDot.position.set(s * 1.0, 2.48, length * 0.5 + 0.03);
        group.add(topDot);

        const bl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.1), blinkerMat);
        bl.position.set(s * 1.02, 1.16, length * 0.5 + 0.05);
        bl.visible = false;
        group.add(bl);
        if (s < 0) blinkerLeft = bl;
        else blinkerRight = bl;
      }

      // Wheels with metallic rims
      for (const sx of [-1, 1]) {
        for (const sz of [-2.15, 2.15]) {
          addWheelWithRim(sx * 1.15, 0.42, sz, 0.42, 0.3);
        }
      }

      return { group, width, length, blinkerLeft, blinkerRight };
    }

    // Car / SUV / Taxi / Pickup / Accidentado — upgraded with glossy paint, bumpers, mirrors, rims & Venezuelan plate!
    const sedanPalette = [0xc93b3b, 0x2b6cb0, 0xe5e7eb, 0x2f855a, 0x854d0e, 0x475569, 0xe07a5f, 0x1e293b];
    const suvPalette = [0x111827, 0xf8fafc, 0x334155, 0x064e3b, 0x7f1d1d, 0x9ca3af];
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

    const width = kind === 'suv' ? 2.18 : kind === 'pickup' ? 2.15 : 2.02;
    const length = kind === 'suv' || kind === 'pickup' ? 4.85 : 4.35;
    addShadow(width, length);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: bodyColor,
      roughness: 0.32,
      metalness: 0.32,
      flatShading: true,
    });

    const chassisH = kind === 'suv' ? 0.92 : 0.78;
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(width, chassisH, length), bodyMat);
    chassis.position.y = kind === 'suv' ? 0.84 : 0.72;
    group.add(chassis);

    // Front & rear dark bumpers + exhaust pipe
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.06, 0.24, 0.16), bumperMat);
    rearBumper.position.set(0, 0.44, length * 0.5 + 0.03);
    group.add(rearBumper);

    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.06, 0.24, 0.16), bumperMat);
    frontBumper.position.set(0, 0.44, -(length * 0.5 + 0.03));
    group.add(frontBumper);

    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.24, 6), rimMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(width * 0.32, 0.34, length * 0.5 + 0.12);
    group.add(exhaust);

    // Side mirrors ("¡pa' chupar espejo!")
    for (const s of [-1, 1]) {
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.14), bodyMat);
      mirror.position.set(s * (width * 0.5 + 0.08), kind === 'suv' ? 1.38 : 1.18, -0.45);
      group.add(mirror);
    }

    if (kind === 'suv') {
      // Classic Caracas 4x4 SUV (Fortuner / 4Runner / Merú vibe): full enclosed tall roof, tinted glass, roof rails & rear spare wheel!
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(width * 0.9, 0.78, length * 0.72), bodyMat);
      cabin.position.set(0, 1.66, 0.32);
      group.add(cabin);

      const tintedGlass = new THREE.MeshStandardMaterial({ color: 0x0b101b, roughness: 0.12, metalness: 0.65 });
      const sideWin = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.5, length * 0.62), tintedGlass);
      sideWin.position.set(0, 1.66, 0.32);
      group.add(sideWin);

      const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(width * 0.78, 0.52, 0.08), tintedGlass);
      rearGlass.position.set(0, 1.68, length * 0.36 + 0.33);
      group.add(rearGlass);

      // Roof rails
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, length * 0.62), rimMat);
        rail.position.set(s * (width * 0.38), 2.1, 0.3);
        group.add(rail);
      }

      // Rear-mounted spare tire on tailgate (iconic Merú / Prado / Autana look!)
      const spareTire = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.24, 12), wheelMat);
      spareTire.rotation.x = Math.PI / 2;
      spareTire.position.set(0.32, 1.15, length * 0.5 + 0.14);
      group.add(spareTire);

      const spareCover = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.26, 10), bodyMat);
      spareCover.rotation.x = Math.PI / 2;
      spareCover.position.set(0.32, 1.15, length * 0.5 + 0.15);
      group.add(spareCover);
    } else if (kind === 'pickup') {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(width * 0.88, 0.74, 1.95), bodyMat);
      cab.position.set(0, 1.44, -0.62);
      group.add(cab);

      const sideWin = new THREE.Mesh(new THREE.BoxGeometry(width * 0.9, 0.46, 1.55), glassMat);
      sideWin.position.set(0, 1.46, -0.62);
      group.add(sideWin);

      const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(width * 0.76, 0.52, 0.08), glassMat);
      rearGlass.position.set(0, 1.46, 0.36);
      group.add(rearGlass);

      // Sport rollbar in pickup bed
      const rollbar = new THREE.Mesh(new THREE.BoxGeometry(width * 0.8, 0.52, 0.12), bumperMat);
      rollbar.position.set(0, 1.38, 0.52);
      group.add(rollbar);
    } else {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(width * 0.84, 0.64, 2.25), bodyMat);
      cab.position.set(0, 1.39, -0.1);
      group.add(cab);

      const sideWin = new THREE.Mesh(new THREE.BoxGeometry(width * 0.86, 0.4, 1.8), glassMat);
      sideWin.position.set(0, 1.4, -0.1);
      group.add(sideWin);

      const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(width * 0.74, 0.46, 0.08), glassMat);
      rearGlass.position.set(0, 1.4, 1.03);
      group.add(rearGlass);

      if (kind === 'taxi') {
        const sign = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 0.22, 0.24),
          new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
        );
        sign.position.set(0, 1.82, -0.1);
        group.add(sign);
      }
    }

    // Tail lights + blinkers
    const blinkerMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
    let blinkerLeft: THREE.Mesh | undefined;
    let blinkerRight: THREE.Mesh | undefined;
    for (const s of [-1, 1]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.19, 0.06), tailLightMat);
      tl.position.set(s * (width * 0.36), 0.82, length * 0.5 + 0.03);
      group.add(tl);

      if (kind === 'pickup' || kind === 'suv' || kind === 'accidentado') {
        const bl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.09), blinkerMat);
        bl.position.set(s * (width * 0.44), kind === 'suv' ? 1.12 : 1.0, length * 0.5 + 0.05);
        bl.visible = kind === 'accidentado';
        group.add(bl);
        if (s < 0) blinkerLeft = bl;
        else blinkerRight = bl;
      }
    }
    if (kind === 'accidentado') {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 0.85, 5),
        new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.6, flatShading: true })
      );
      cone.position.set(0, 0.42, length * 0.5 + 2.2);
      group.add(cone);
    }

    // Authentic Venezuelan license plate (front AND rear! Offset left on SUVs to clear the spare tire)
    const plateTex = getRandomVenezuelanPlate(kind === 'taxi');
    const plateMat = new THREE.MeshBasicMaterial({ map: plateTex });
    const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), plateMat);
    rearPlate.position.set(kind === 'suv' ? -0.44 : 0, kind === 'suv' ? 0.78 : 0.67, length * 0.5 + 0.04);
    group.add(rearPlate);

    const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), plateMat);
    frontPlate.rotation.y = Math.PI;
    frontPlate.position.set(0, 0.64, -(length * 0.5 + 0.04));
    group.add(frontPlate);

    // Bright white/gold front headlights — super visible for ONCOMING contravía cars!
    const headLightMat = new THREE.MeshBasicMaterial({ color: oncoming ? 0xfffbe0 : 0xfde68a });
    for (const s of [-1, 1]) {
      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(oncoming ? 0.48 : 0.36, oncoming ? 0.24 : 0.17, 0.08),
        headLightMat
      );
      hl.position.set(s * (width * 0.36), 0.78, -(length * 0.5 + 0.03));
      group.add(hl);
    }

    // 4 wheels with metallic rims
    for (const sx of [-1, 1]) {
      for (const sz of [-length * 0.3, length * 0.3]) {
        addWheelWithRim(sx * (width * 0.48), 0.34, sz, 0.34, 0.24);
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

  private buildPoliceOfficer(withBaton: boolean): { group: THREE.Group; waveArm: THREE.Mesh } {
    const g = new THREE.Group();
    const uniformMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8, flatShading: true });
    const vestMat = new THREE.MeshStandardMaterial({ color: 0xbef264, roughness: 0.5, flatShading: true }); // Reflective traffic police vest!
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.7 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    // Contact shadow under officer
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ map: getContactShadowTexture(), transparent: true, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.03;
    g.add(sh);

    // Legs / boots
    for (const sx of [-0.13, 0.13]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.82, 0.2), uniformMat);
      leg.position.set(sx, 0.41, 0);
      g.add(leg);
    }

    // Torso + bright reflective police traffic vest
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.68, 0.28), uniformMat);
    torso.position.y = 1.15;
    g.add(torso);

    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.31), vestMat);
    vest.position.y = 1.15;
    g.add(vest);

    // Head + Police peaked cap with gold badge
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), skinMat);
    head.position.y = 1.68;
    g.add(head);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.16, 8), capMat);
    cap.position.y = 1.84;
    g.add(cap);

    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.2), uniformMat);
    brim.position.set(0, 1.77, 0.16);
    g.add(brim);

    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.04), goldMat);
    badge.position.set(0, 1.84, 0.2);
    g.add(badge);

    // Idle arm
    const idleArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.54, 0.14), uniformMat);
    idleArm.position.set(withBaton ? -0.34 : 0.34, 1.14, 0);
    idleArm.rotation.z = withBaton ? 0.16 : -0.16;
    g.add(idleArm);

    // Raised waving halt arm (pivoted at shoulder!)
    const armGeo = new THREE.BoxGeometry(0.14, 0.56, 0.14);
    armGeo.translate(0, 0.24, 0);
    const waveArm = new THREE.Mesh(armGeo, uniformMat);
    waveArm.position.set(withBaton ? 0.34 : -0.34, 1.4, 0);

    if (withBaton) {
      // Glowing orange traffic wand / baton in hand!
      const baton = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.42, 6),
        new THREE.MeshBasicMaterial({ color: 0xff5a1f })
      );
      baton.position.set(0, 0.62, 0);
      waveArm.add(baton);
    } else {
      // White traffic glove / palm signaling STOP
      const hand = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.14, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xf8fafc })
      );
      hand.position.set(0, 0.52, 0);
      waveArm.add(hand);
    }

    g.add(waveArm);
    return { group: g, waveArm };
  }

  private spawnAlcabala(z: number): void {
    // Blocks ~1.5 normal lanes inside the 17m highway
    const placements = [-1.8, 1.6, 4.9];
    const x = placements[Math.floor(Math.random() * placements.length)];
    const side = x < 0 ? -1 : 1;

    const group = new THREE.Group();

    // Contact shadow under patrol SUV
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 5.4),
      new THREE.MeshBasicMaterial({ map: getContactShadowTexture(), transparent: true, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.025;
    group.add(sh);

    // Patrol SUV angled across the checkpoint
    const patrolBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 1.15, 4.45),
      new THREE.MeshStandardMaterial({ color: 0x1a2639, roughness: 0.38, metalness: 0.3, flatShading: true })
    );
    patrolBody.position.set(0, 0.78, 0);
    patrolBody.rotation.y = side * 0.32;
    group.add(patrolBody);

    const patrolCab = new THREE.Mesh(
      new THREE.BoxGeometry(1.88, 0.65, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, flatShading: true })
    );
    patrolCab.position.set(0, 1.55, 0);
    patrolCab.rotation.y = side * 0.32;
    group.add(patrolCab);

    // Flashing red & blue siren bar
    const sirenRed = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.24, 0.3),
      new THREE.MeshBasicMaterial({ color: 0xff2222 })
    );
    sirenRed.position.set(-0.35, 2.0, 0);
    group.add(sirenRed);

    const sirenBlue = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.24, 0.3),
      new THREE.MeshBasicMaterial({ color: 0x2288ff })
    );
    sirenBlue.position.set(0.35, 2.0, 0);
    group.add(sirenBlue);

    // === TWO 3D POLICE OFFICERS standing right in front of the patrol car! ===
    const officerLeft = this.buildPoliceOfficer(true);
    officerLeft.group.position.set(-1.25, 0, 2.65);
    group.add(officerLeft.group);

    const officerRight = this.buildPoliceOfficer(false);
    officerRight.group.position.set(1.25, 0, 2.55);
    group.add(officerRight.group);

    // Row of orange traffic cones in front of the officers
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.6, flatShading: true });
    for (let c = -2; c <= 2; c++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.85, 5), coneMat);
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
