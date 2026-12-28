import * as THREE from 'three';
import { CaracasWorld, CONTRAVIA_DIVIDER_X, ROAD_MIN_X, ROAD_MAX_X } from './world';
import { MotoCockpit } from './cockpit';
import { PlayerBikeRig } from './playerBike';
import { TrafficManager } from './traffic';
import { SoundEngine, RADIO_LABELS } from './audio';
import { WreckSequence } from './wreck';
import { FinishZone3D } from './finishZone';
import { DynamicEnvMap, ParticleFX } from './visuals';
import { PASSENGER_QUOTES, RAIN_QUOTES, getTimeBadge, pickRandom } from './jobs';
import {
  BIKES,
  BikeDef,
  CarreritaJob,
  CosmeticsState,
  RunSummary,
  UpgradeLevels,
  defaultCosmetics,
  emptyUpgrades,
  getEffectiveTopSpeedKmh,
} from './types';

export interface CargoLiveStatus {
  avatar: string;
  name: string;
  stateText: string;
  meterLabel: string;
  meterPct: number;
  mood: 'good' | 'hype' | 'warn' | 'danger';
}

export interface PiqueHudState {
  active: boolean;
  remainingMeters: number;
  winning: boolean;
  reward: number;
}

export interface HudSnapshot {
  speedKmh: number;
  distanceCovered: number;
  remainingMeters: number;
  progressRatio: number;
  timeRemaining: number;
  isEndless: boolean;
  endlessLevel: number;
  turboRatio: number;
  hornReadyRatio: number;
  combo: number;
  earnedSoFar: number;
  isWheelie: boolean;
  isTurbo: boolean;
  isSkidding: boolean;
  inContravia: boolean;
  lives: number;
  maxLives: number;
  integrity: number;
  showIntegrity: boolean;
  destination: string;
  cargoBadge: string;
  radioLabel: string;
  cargoStatus: CargoLiveStatus;
  pique: PiqueHudState;
}

export interface EngineCallbacks {
  onHudUpdate: (snap: HudSnapshot) => void;
  onEventPopup: (text: string, color: string) => void;
  onChatter: (speaker: string, line: string) => void;
  onDamageFlash: () => void;
  onHornPulse: () => void;
  onWreckStart: () => void;
  onRunFinished: (summary: RunSummary) => void;
  onPauseToggle: (paused: boolean) => void;
}

export class MototaxiEngine {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private world: CaracasWorld;
  private cockpit: MotoCockpit;
  private playerBike: PlayerBikeRig;
  private traffic: TrafficManager;
  private wreck: WreckSequence;
  private finishZone: FinishZone3D;
  private envMap: DynamicEnvMap;
  private particles: ParticleFX;
  public readonly audio: SoundEngine;
  private fxCanvas: HTMLCanvasElement;
  private fxCtx: CanvasRenderingContext2D;
  private callbacks: EngineCallbacks;

  private keys = new Set<string>();
  private analogSteer = 0;
  private autoGas = false;
  private mode: 'menu' | 'playing' | 'paused' | 'wrecked' | 'result' = 'menu';
  private cameraMode: 'third' | 'first' = 'third'; // Default 3rd-person to see rider + cargo/passenger!
  private wreckActive = false;
  private wreckTimer = 0;
  private activeJob: CarreritaJob | null = null;
  private activeBike: BikeDef = BIKES[0];
  private upgrades: UpgradeLevels = emptyUpgrades();
  private cosmetics: CosmeticsState = defaultCosmetics();

  // Bike state
  private playerX = 0;
  private lateralVel = 0;
  private speedMs = 24;
  private wheelieAmount = 0;
  private wheelieActive = false;
  private turboEnergy = 0.35; // 0..1
  private turboActive = false;
  private hornCooldown = 0;
  private hornMaxCooldown = 2.0;

  // Run stats
  private distanceCovered = 0;
  private timeRemaining = 45;
  private combo = 1.0;
  private comboTimer = 0;
  private maxCombo = 1.0;
  private stuntTips = 0;
  private nearMisses = 0;
  private wheelieDodges = 0;
  private alcabalasDodged = 0;
  private crashes = 0;
  private readonly maxLives = 3;
  private lives = 3;
  private integrity = 100;
  private foodTemp = 100;       // 0..100 for hot Empanadas VIP job
  private dogJoy = 55;          // 0..100 for Perro en Morral VIP job
  private passengerStress = 12; // 0..100 for nervous señora & bombona vibration
  private passengerHype = 35;   // 0..100 for chamo adrenaline
  private invulnTimer = 0;
  private shakeIntensity = 0;
  private skidTimer = 0;
  private skidDir = 1;
  private clockSec = 0;
  private lastChatLine = '¡Listo pa’ rodar!';
  private wheelieTickAccum = 0;

  // Endless mode milestone tracking
  private endlessMilestoneEarned = 0;
  private nextEndlessMilestone = 500;
  private nextEndlessEventMeters = 650;

  // Dynamic Surprise Events (Pique Street Race & Tranca Jam!)
  private trancaTriggered = false;
  private piqueTriggered = false;
  private piqueActive = false;
  private piqueRivalMesh: THREE.Group | null = null;
  private piqueRivalZ = -18;
  private piqueRivalX = 3.4;
  private piqueRivalSpeedMs = 20;
  private piqueRemainingMeters = 0;
  private piqueBonusEarned = 0;
  private readonly piqueReward = 18;
  private wasBrakingAtFinish = false;

  // Animation loop
  private rafId = 0;
  private lastTime = 0;

  constructor(
    canvas: HTMLCanvasElement,
    fxCanvas: HTMLCanvasElement,
    callbacks: EngineCallbacks
  ) {
    this.fxCanvas = fxCanvas;
    this.fxCtx = fxCanvas.getContext('2d')!;
    this.callbacks = callbacks;
    this.audio = new SoundEngine();

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    // Crisp visuals with vibrant cinematic ACES Filmic tone mapping
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(78, window.innerWidth / window.innerHeight, 0.08, 520);
    this.camera.position.set(0, 2.55, 4.35);
    this.scene.add(this.camera);

    this.world = new CaracasWorld(this.scene);
    this.envMap = new DynamicEnvMap(this.renderer);
    this.envMap.applyToScene(this.scene, 'sunset', 'clear');
    this.particles = new ParticleFX(this.scene);
    this.cockpit = new MotoCockpit(this.camera);
    this.playerBike = new PlayerBikeRig(this.scene);
    this.traffic = new TrafficManager(this.scene);
    this.wreck = new WreckSequence(this.scene);
    this.finishZone = new FinishZone3D(this.scene);
    this.traffic.seedInitialTraffic();
    this.applyCameraVisibility();

    this.resizeFxCanvas();
    this.bindEvents();

    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  private handleResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.resizeFxCanvas();
  };

  private resizeFxCanvas(): void {
    this.fxCanvas.width = window.innerWidth;
    this.fxCanvas.height = window.innerHeight;
  }

  public setVirtualKey(code: string, pressed: boolean): void {
    if (pressed) {
      this.keys.add(code);
    } else {
      this.keys.delete(code);
    }
  }

  public setAnalogSteer(steer: number): void {
    this.analogSteer = THREE.MathUtils.clamp(steer, -1, 1);
  }

  public setAutoGas(enabled: boolean): void {
    this.autoGas = enabled;
  }

  public isAutoGas(): boolean {
    return this.autoGas;
  }

  public pressHorn(): void {
    if (this.mode === 'playing') {
      this.audio.unlock();
      this.triggerHorn();
    }
  }

  public toggleCamera(): void {
    if (this.mode !== 'playing') return;
    this.cameraMode = this.cameraMode === 'third' ? 'first' : 'third';
    this.applyCameraVisibility();
    this.callbacks.onEventPopup(
      this.cameraMode === 'third' ? '🎥 CÁMARA: TERCERA PERSONA' : '🎥 CÁMARA: PRIMERA PERSONA',
      '#e2e8f0'
    );
  }

  public cycleRadio(): void {
    if (this.mode !== 'playing') return;
    this.audio.unlock();
    const station = this.audio.cycleStation();
    this.callbacks.onEventPopup(`📻 ${RADIO_LABELS[station]}`, '#facc15');
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    const code = e.code;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
      if (this.mode === 'playing') e.preventDefault();
    }

    if (code === 'KeyM' && !e.repeat) {
      this.audio.toggleMute();
      return;
    }

    if ((code === 'KeyP' || code === 'Escape') && !e.repeat) {
      if (this.mode === 'playing') {
        this.setPaused(true);
      } else if (this.mode === 'paused') {
        this.setPaused(false);
      }
      return;
    }

    if (this.mode === 'playing' && (code === 'KeyE' || code === 'KeyH') && !e.repeat) {
      this.triggerHorn();
    }

    if (this.mode === 'playing' && code === 'KeyC' && !e.repeat) {
      this.toggleCamera();
    }

    if (this.mode === 'playing' && code === 'KeyR' && !e.repeat) {
      this.cycleRadio();
    }

    this.keys.add(code);
  };

  private applyCameraVisibility(): void {
    const showFirst = this.cameraMode === 'first' && !this.wreckActive;
    const showThird = this.cameraMode === 'third' && !this.wreckActive;
    this.cockpit.root.visible = showFirst;
    this.playerBike.setVisible(showThird);
  }

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  public setBikeLoadout(bike: BikeDef, upgrades: UpgradeLevels, cosmetics?: CosmeticsState): void {
    this.activeBike = bike;
    this.upgrades = { ...upgrades };
    if (cosmetics) this.cosmetics = cosmetics;
    this.cockpit.setBikeModel(bike, this.cosmetics);
    this.playerBike.setBikeModel(bike, this.cosmetics);
  }

  private clearPiqueRival(): void {
    if (this.piqueRivalMesh) {
      this.scene.remove(this.piqueRivalMesh);
      this.piqueRivalMesh = null;
    }
    this.piqueActive = false;
  }

  public startJob(
    job: CarreritaJob,
    bike: BikeDef,
    upgrades: UpgradeLevels,
    cosmetics: CosmeticsState
  ): void {
    this.audio.unlock();
    this.audio.setSiren(false);
    this.wreck.hide();
    this.clearPiqueRival();
    this.wreckActive = false;
    this.camera.rotation.set(0, 0, 0);

    this.setBikeLoadout(bike, upgrades, cosmetics);
    this.playerBike.setCargo(job.isEndless ? null : job.cargo);
    if (job.isEndless) {
      this.finishZone.hide();
    } else {
      this.finishZone.configure(job.destination);
    }
    this.applyCameraVisibility();

    this.activeJob = job;
    this.mode = 'playing';

    this.playerX = 0; // Start in center normal lane (safe from oncoming contravía!)
    this.lateralVel = 0;
    this.speedMs = 15; // Flying start onto the Fajardo!
    this.wheelieAmount = 0;
    this.wheelieActive = false;
    this.turboEnergy = 0.4;
    this.turboActive = false;
    this.hornCooldown = 0;
    // Snappy shorter horn cooldown!
    this.hornMaxCooldown = Math.max(0.45, 0.85 - upgrades.exhaust * 0.09);

    this.distanceCovered = 0;
    this.timeRemaining = job.timeLimitSec;
    this.combo = 1.0;
    this.comboTimer = 0;
    this.maxCombo = 1.0;
    this.stuntTips = 0;
    this.nearMisses = 0;
    this.wheelieDodges = 0;
    this.alcabalasDodged = 0;
    this.crashes = 0;
    this.lives = this.maxLives;
    this.integrity = 100;
    this.foodTemp = 100;
    this.dogJoy = 55;
    this.passengerStress = 10;
    this.passengerHype = 35;
    this.invulnTimer = 0.8;
    this.shakeIntensity = 0;
    this.skidTimer = 0;
    this.wheelieTickAccum = 0;
    this.endlessMilestoneEarned = 0;
    this.nextEndlessMilestone = 500;
    this.nextEndlessEventMeters = 650;
    this.trancaTriggered = false;
    this.piqueTriggered = false;
    this.piqueBonusEarned = 0;
    this.wasBrakingAtFinish = false;

    this.world.setAtmosphere(job.timeOfDay, job.weather);
    this.envMap.applyToScene(this.scene, job.timeOfDay, job.weather);
    this.particles.clear();
    this.cockpit.setAtmosphere(job.timeOfDay, job.weather);
    this.playerBike.setAtmosphere(job.timeOfDay, job.weather);
    this.audio.setRainAmbience(job.weather === 'rain');
    this.audio.setMusicActive(true);

    this.traffic.clear();
    this.traffic.seedInitialTraffic();

    const startLine = job.isEndless
      ? '¡Modo Infinito! Aguanta todo lo que puedas en la Fajardo.'
      : job.weather === 'rain' && Math.random() < 0.6
        ? pickRandom(RAIN_QUOTES)
        : pickRandom(PASSENGER_QUOTES[job.cargo].start);
    this.sayChatter(job.isEndless ? '♾️ MODO INFINITO' : job.cargoLabel.toUpperCase(), startLine);
  }

  public setPaused(paused: boolean): void {
    if (this.mode !== 'playing' && this.mode !== 'paused') return;
    this.mode = paused ? 'paused' : 'playing';
    this.keys.clear();
    this.callbacks.onPauseToggle(paused);
    if (paused) {
      this.audio.updateEngine(0, false, false, this.upgrades.exhaust, false);
      this.audio.setRainAmbience(false);
      this.audio.setMusicActive(false);
    } else if (this.activeJob) {
      this.audio.setRainAmbience(this.activeJob.weather === 'rain');
      this.audio.setMusicActive(true);
    }
  }

  public returnToMenu(): void {
    this.mode = 'menu';
    this.activeJob = null;
    this.keys.clear();
    this.wreck.hide();
    this.finishZone.hide();
    this.clearPiqueRival();
    this.wreckActive = false;
    this.playerBike.setCargo(null);
    this.applyCameraVisibility();
    this.camera.rotation.set(0, 0, 0);
    this.audio.updateEngine(0, false, false, this.upgrades.exhaust, false);
    this.audio.setRainAmbience(false);
    this.audio.setSiren(false);
    this.audio.setMusicActive(false);
    this.world.setAtmosphere('sunset', 'clear');
    this.envMap.applyToScene(this.scene, 'sunset', 'clear');
    this.particles.clear();
    this.cockpit.setAtmosphere('sunset', 'clear');
    this.playerBike.setAtmosphere('sunset', 'clear');
  }

  private sayChatter(speaker: string, line: string): void {
    this.lastChatLine = line;
    this.callbacks.onChatter(speaker, line);
  }

  private triggerHorn(): void {
    if (this.hornCooldown > 0) return;
    this.hornCooldown = this.hornMaxCooldown;
    this.audio.playHorn(this.upgrades.exhaust);
    this.callbacks.onHornPulse();

    const range = 38 + this.upgrades.exhaust * 9;
    const force = 0.95 + this.upgrades.exhaust * 0.24;
    const obeyChance = 0.52 + this.upgrades.exhaust * 0.09;
    const { nudged, ignored } = this.traffic.applyHornWave(this.playerX, range, force, obeyChance);
    if (nudged > 0) {
      this.callbacks.onEventPopup(`📢 ¡CORNETAZO! (${nudged} apartados)`, '#38bdf8');
    } else if (ignored > 0) {
      this.callbacks.onEventPopup('😤 ¡NI TE PARARON BOLA!', '#fb923c');
    }
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.clockSec += dt;

    if (this.mode === 'menu') {
      this.updateMenuBackdrop(dt, now);
    } else if (this.mode === 'result') {
      if (this.wreckActive) {
        this.wreck.update(dt, this.camera);
        this.world.update(0, dt);
      } else {
        this.updateMenuBackdrop(dt, now);
      }
    } else if (this.mode === 'wrecked') {
      this.wreck.update(dt, this.camera);
      this.world.update(0, dt);
      this.fxCtx.clearRect(0, 0, this.fxCanvas.width, this.fxCanvas.height);
      this.wreckTimer -= dt;
      if (this.wreckTimer <= 0) {
        this.finishRun(false, '¡3 CHOQUES! TE LLEVÓ LA AMBULANCIA');
      }
    } else if (this.mode === 'playing') {
      this.updateGameplay(dt, now);
    }

    this.renderer.render(this.scene, this.camera);
  };

  private updateMenuBackdrop(dt: number, now: number): void {
    // Smooth golden-hour cruise on the Fajardo behind the menu showing your bike live!
    const cruiseSpeed = 16;
    this.world.update(cruiseSpeed * dt, dt);
    this.traffic.update(dt, cruiseSpeed, 0, false, 1);

    const sway = Math.sin(this.clockSec * 0.65) * 1.3;
    const steerHint = Math.cos(this.clockSec * 0.65) * 0.28;
    const cruiseKmh = cruiseSpeed * 3.6;

    if (this.cameraMode === 'third') {
      this.playerBike.setVisible(true);
      this.cockpit.root.visible = false;
      this.playerBike.update(dt, sway, steerHint, cruiseSpeed, 0, false, false, 100, 0, 30, this.clockSec);
      this.camera.position.set(sway * 0.85, 2.55, 4.35);
      this.camera.lookAt(sway, 1.05, -7);
      this.camera.fov = 78;
      this.camera.updateProjectionMatrix();
    } else {
      this.playerBike.setVisible(false);
      this.cockpit.root.visible = true;
      this.camera.position.set(sway, 1.42 + Math.sin(this.clockSec * 2.1) * 0.02, 0);
      this.camera.rotation.set(0.01, 0, -steerHint * 0.14);
      this.camera.fov = 74;
      this.camera.updateProjectionMatrix();
      this.cockpit.update(dt, steerHint, cruiseKmh, this.activeBike.baseTopSpeedKmh, 0, false, this.clockSec);
      this.cockpit.drawPhoneScreen({
        destination: 'CARACAS',
        cargoEmoji: '🏍️',
        remainingMeters: 0,
        timeRemaining: 0,
        speedKmh: cruiseKmh,
        chatLine: 'Elige tu carrerita...',
      }, now);
    }

    this.fxCtx.clearRect(0, 0, this.fxCanvas.width, this.fxCanvas.height);
  }

  private updateGameplay(dt: number, now: number): void {
    const job = this.activeJob;
    if (!job) return;

    // Input reading (supports keyboard, touch buttons, Auto-Gas, and gyroscope analog tilt!)
    const brake = this.keys.has('KeyS') || this.keys.has('ArrowDown');
    const accel = (this.keys.has('KeyW') || this.keys.has('ArrowUp') || this.autoGas) && !brake;
    const steerLeft = this.keys.has('KeyA') || this.keys.has('ArrowLeft');
    const steerRight = this.keys.has('KeyD') || this.keys.has('ArrowRight');
    const wantWheelie = this.keys.has('Space');
    const wantTurbo = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    // Compute bike stats from bike model + upgrades + cargo + wet-road rain physics
    const bike = this.activeBike;
    const isRain = job.weather === 'rain';
    const rainGripPenalty = isRain
      ? Math.min(0.95, 0.64 + this.upgrades.handling * 0.05 + bike.cargoStabilityBonus * 0.45)
      : 1.0;
    const topSpeedKmh = getEffectiveTopSpeedKmh(bike, this.upgrades);
    const topSpeedMs = topSpeedKmh / 3.6;
    const turboBoostMs = ((34 + this.upgrades.turbo * 8) * bike.turboMult) / 3.6;
    const accelRate = bike.baseAccel + this.upgrades.engine * 2.8;
    const brakeRate = (28 + this.upgrades.handling * 4.5) * bike.handlingMult * (isRain ? 0.84 : 1.0);

    // Bike stability + Rack upgrade mitigates heavy cargo (Bombona) weight penalty
    const rackMitigation = bike.cargoStabilityBonus + this.upgrades.rack * 0.08;
    const cargoSteerFactor = Math.min(1.08, job.steeringWeight + rackMitigation);

    // Turbo logic
    const turboDrain = Math.max(0.2, (0.42 - this.upgrades.turbo * 0.04) / Math.sqrt(bike.turboMult));
    if (wantTurbo && this.turboEnergy > 0.04 && !brake) {
      this.turboActive = true;
      this.turboEnergy = Math.max(0, this.turboEnergy - turboDrain * dt);
    } else {
      this.turboActive = false;
    }

    // Wheelie (Caballito) logic — works even on the Bera Milan scooter!
    this.wheelieActive = wantWheelie && this.speedMs > 12 && !brake;
    const targetWheelie = this.wheelieActive ? 1 : 0;
    this.wheelieAmount += (targetWheelie - this.wheelieAmount) * Math.min(1, dt * 9);

    if (this.wheelieActive) {
      // Holding a wheelie slowly charges turbo & awards micro-stunt bonus
      const turboGain = (0.09 + this.upgrades.turbo * 0.02) * dt;
      this.turboEnergy = Math.min(1, this.turboEnergy + turboGain);
      this.wheelieTickAccum += dt;
      if (this.wheelieTickAccum >= 1.1) {
        this.wheelieTickAccum = 0;
        const tip = 0.28 * this.combo * job.nearMissBonusMult;
        this.stuntTips += tip;
        this.callbacks.onEventPopup(`🔥 ¡CABALLITO! +$${tip.toFixed(2)}`, '#fbbf24');
      }
    } else {
      this.wheelieTickAccum = 0;
    }

    // Longitudinal acceleration / cruise / braking (STRICT cap <= 100 km/h on all <= 200cc bikes!)
    const hardCapMs = bike.maxSpeedCapKmh / 3.6;
    const effectiveMaxMs = Math.min(hardCapMs, topSpeedMs + (this.turboActive ? turboBoostMs : 0));
    if (this.turboActive) {
      this.speedMs += (accelRate * 2.2) * dt;
    } else if (accel) {
      this.speedMs += accelRate * dt;
    } else if (brake) {
      this.speedMs -= brakeRate * dt;
      // Harsh braking on fragile cargo (Torta) causes minor shake warning
      if (job.fragile && this.speedMs > 20 && Math.random() < dt * 2.2) {
        const dmg = Math.max(1.5, 4 - this.upgrades.rack * 0.6);
        this.integrity = Math.max(0, this.integrity - dmg);
      }
    } else {
      // Natural engine rolling speed (arcade forward flow)
      const minCruise = 11.5;
      if (this.speedMs > minCruise) {
        this.speedMs -= 6.5 * dt;
      } else {
        this.speedMs += 7.5 * dt;
      }
    }
    this.speedMs = THREE.MathUtils.clamp(this.speedMs, 8, effectiveMaxMs);

    // Steering / Leaning (digital keys override analog gyroscope; gasoil skid reduces grip & fishtails!)
    const isSkidding = this.skidTimer > 0;
    const digitalSteer = (steerRight ? 1 : 0) - (steerLeft ? 1 : 0);
    const rawSteer = digitalSteer !== 0 ? digitalSteer : this.analogSteer;
    const wheelieSteerPenalty = this.wheelieActive ? 0.56 : 1.0;
    const skidGripFactor = isSkidding ? 0.28 : 1.0;
    const handlingFactor = bike.handlingMult + this.upgrades.handling * 0.14;
    const maxLatSpeed = 10.6 * handlingFactor * cargoSteerFactor * wheelieSteerPenalty;
    const steerAccel = 45 * handlingFactor * cargoSteerFactor * rainGripPenalty * skidGripFactor;

    const targetLatVel = rawSteer * maxLatSpeed;
    this.lateralVel += (targetLatVel - this.lateralVel) * Math.min(1, dt * (steerAccel / 4.2));
    if (isSkidding) {
      // Uncontrollable lateral oil drift + oscillation forcing counter-steering!
      const slipPush = (this.skidDir * 2.6 + Math.sin(this.clockSec * 15) * 3.4) * Math.min(1, this.skidTimer);
      this.lateralVel += slipPush * dt * 4.2;
      this.lateralVel = THREE.MathUtils.clamp(this.lateralVel, -maxLatSpeed * 1.15, maxLatSpeed * 1.15);
    }
    this.playerX += this.lateralVel * dt;

    // Concrete barrier scrape clamping (scraping the defense wall slows you down & throws sparks!)
    if (this.playerX <= ROAD_MIN_X) {
      this.playerX = ROAD_MIN_X;
      this.lateralVel = Math.max(0, this.lateralVel);
      this.speedMs = Math.max(12, this.speedMs - 22 * dt);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.18);
      if (Math.random() < dt * 18) this.particles.emitSparks(this.playerX - 0.45, 0.45, 0, 2);
    } else if (this.playerX >= ROAD_MAX_X) {
      this.playerX = ROAD_MAX_X;
      this.lateralVel = Math.min(0, this.lateralVel);
      this.speedMs = Math.max(12, this.speedMs - 22 * dt);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.18);
      if (Math.random() < dt * 18) this.particles.emitSparks(this.playerX + 0.45, 0.45, 0, 2);
    }

    // Dynamic wheel water spray in rain & nitro exhaust sparks during turbo!
    if (isRain && Math.random() < dt * 28) {
      this.particles.emitWaterSpray(this.playerX, 0, this.speedMs);
    }
    if (this.turboActive && Math.random() < dt * 36) {
      this.particles.emitTurboTrail(this.playerX, 0, bike.accentColor);
    }
    this.particles.update(dt);

    // Timers
    if (this.hornCooldown > 0) this.hornCooldown = Math.max(0, this.hornCooldown - dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.skidTimer > 0) this.skidTimer = Math.max(0, this.skidTimer - dt);
    if (this.shakeIntensity > 0) this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 2.4);

    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = 1.0;
      }
    }

    // Advance world, 3D finish gate & surprise highway events!
    const distDelta = this.speedMs * dt;
    this.distanceCovered += distDelta;
    if (!job.isEndless) {
      this.timeRemaining -= dt;
    }
    this.wasBrakingAtFinish = brake;
    this.world.update(distDelta, dt);

    const remainingNow = job.isEndless ? 9999 : Math.max(0, job.distanceMeters - this.distanceCovered);
    if (!job.isEndless) {
      this.finishZone.update(remainingNow, dt);
    }

    const endlessLevel = Math.floor(this.distanceCovered / 1000) + 1;
    const effectiveDifficulty = job.isEndless
      ? Math.min(4.0, 1 + this.distanceCovered / 950)
      : job.difficulty;

    if (job.isEndless) {
      // Award milestone cash every 500m in Infinite Mode!
      if (this.distanceCovered >= this.nextEndlessMilestone) {
        const reward = 3.5 + (endlessLevel - 1) * 0.75;
        this.endlessMilestoneEarned += reward;
        this.audio.playStuntBonus();
        this.callbacks.onEventPopup(
          `♾️ ¡${this.nextEndlessMilestone}m! +$${reward.toFixed(2)}`,
          '#4ade80'
        );
        this.nextEndlessMilestone += 500;
      }

      // Recurring surprise events every ~750m in Infinite Mode!
      if (this.distanceCovered >= this.nextEndlessEventMeters && !this.piqueActive) {
        this.nextEndlessEventMeters += 720 + Math.random() * 240;
        if (Math.random() < 0.5) {
          this.traffic.spawnTrancaJam();
          this.audio.playRadioChirp();
          this.sayChatter('📻 LÍNEA MOTOTAXI', '¡Mosca que se armó tremenda tranca adelante!');
          this.callbacks.onEventPopup('🚗 ¡TRANCA ADELANTE! USA CORNETA O CONTRAVÍA', '#fb923c');
        } else {
          this.startPiqueDuel(topSpeedMs);
        }
      }
    } else {
      // Surprise Event 1: Sudden Caracas Tranca Jam around ~30% progress
      if (!this.trancaTriggered && this.distanceCovered > job.distanceMeters * 0.28 && remainingNow > 320) {
        this.trancaTriggered = true;
        if (Math.random() < 0.72) {
          this.traffic.spawnTrancaJam();
          this.audio.playRadioChirp();
          this.sayChatter('📻 LÍNEA MOTOTAXI', '¡Mosca muchachos, se armó una tranca adelante!');
          this.callbacks.onEventPopup('🚗 ¡TRANCA ADELANTE! USA CORNETA O CONTRAVÍA', '#fb923c');
        }
      }

      // Surprise Event 2: Street Race PIQUE Duel around ~48% progress!
      if (!this.piqueTriggered && this.distanceCovered > job.distanceMeters * 0.45 && remainingNow > 380) {
        this.piqueTriggered = true;
        if (Math.random() < 0.78) {
          this.startPiqueDuel(topSpeedMs);
        }
      }
    }

    if (this.piqueActive && this.piqueRivalMesh) {
      this.updatePiqueDuel(dt, distDelta);
    }

    // Update traffic & process arcade events
    const events = this.traffic.update(
      dt,
      this.speedMs,
      this.playerX,
      this.wheelieAmount > 0.45,
      effectiveDifficulty
    );

    // Contravía risk-reward! Driving in the oncoming left lane charges turbo faster!
    const inContravia = this.playerX < CONTRAVIA_DIVIDER_X;
    if (inContravia && this.speedMs > 18) {
      this.turboEnergy = Math.min(1, this.turboEnergy + 0.08 * dt);
    }

    // Handle Near-Misses ("Chupar Espejo" & "Contravía de Infarto")
    for (const nm of events.nearMisses) {
      this.nearMisses++;
      const comboStep = nm.vehicle.oncoming ? 1.0 : 0.5;
      this.combo = Math.min(6.0, Number((this.combo + comboStep).toFixed(1)));
      this.comboTimer = 4.5;
      this.maxCombo = Math.max(this.maxCombo, this.combo);

      const oncomingBonus = nm.vehicle.oncoming ? 1.85 : 1.0;
      const turboGain = (0.17 + nm.tightness * 0.1) * (1 + this.upgrades.turbo * 0.22) * oncomingBonus;
      this.turboEnergy = Math.min(1, this.turboEnergy + turboGain);

      const tip = (0.45 + nm.tightness * 0.35) * this.combo * job.nearMissBonusMult * oncomingBonus;
      this.stuntTips += tip;
      this.shakeIntensity = Math.max(this.shakeIntensity, nm.vehicle.oncoming ? 0.16 : 0.09);

      this.audio.playNearMiss(this.combo + (nm.vehicle.oncoming ? 2 : 0));
      this.passengerHype = Math.min(100, this.passengerHype + (nm.vehicle.oncoming ? 34 : 22));
      this.passengerStress = Math.min(100, this.passengerStress + (job.nervous ? 34 : 10));
      if (job.dogJoy) this.dogJoy = Math.min(100, this.dogJoy + 16);
      const label = nm.vehicle.oncoming
        ? '⚡ ¡CONTRAVÍA DE INFARTO'
        : nm.vehicle.kind === 'moto'
          ? '🏍️ ¡PIQUE DE MOTORIZADO'
          : nm.vehicle.kind === 'buseta'
            ? '¡CHUPASTE BUSETA'
            : '¡CHUPASTE ESPEJO';
      const color = nm.vehicle.oncoming
        ? '#facc15'
        : nm.vehicle.kind === 'moto'
          ? '#fb923c'
          : '#00f5d4';
      this.callbacks.onEventPopup(`${label} x${this.combo.toFixed(1)}! +$${tip.toFixed(2)}`, color);

      if (!job.isEndless && (Math.random() < 0.45 || job.nervous || nm.vehicle.oncoming)) {
        this.sayChatter(job.cargoLabel.toUpperCase(), pickRandom(PASSENGER_QUOTES[job.cargo].nearMiss));
      }
    }

    // Handle Pothole Wheelie Clearance!
    if (events.potholeWheelies > 0) {
      this.wheelieDodges += events.potholeWheelies;
      this.combo = Math.min(6.0, Number((this.combo + 0.5).toFixed(1)));
      this.comboTimer = 5.0;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.turboEnergy = Math.min(1, this.turboEnergy + 0.26);
      const tip = 1.0 * this.combo;
      this.stuntTips += tip;
      this.audio.playStuntBonus();
      if (job.dogJoy) this.dogJoy = Math.min(100, this.dogJoy + 18);
      this.callbacks.onEventPopup(`🏍️ ¡CABALLITO SOBRE HUECO! +$${tip.toFixed(2)}`, '#fbbf24');
      if (!job.isEndless) {
        this.sayChatter(job.cargoLabel.toUpperCase(), pickRandom(PASSENGER_QUOTES[job.cargo].wheelie));
      }
    }

    // Handle Alcabala Clean Dodge ("Fuga Limpia")
    if (events.alcabalasDodged > 0) {
      this.alcabalasDodged += events.alcabalasDodged;
      this.combo = Math.min(6.0, Number((this.combo + 1.0).toFixed(1)));
      this.comboTimer = 5.0;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.turboEnergy = Math.min(1, this.turboEnergy + 0.32);
      const tip = 1.6 * this.combo;
      this.stuntTips += tip;
      this.audio.playStuntBonus();
      this.callbacks.onEventPopup(`🚨 ¡ALCABALA BURLADA! +$${tip.toFixed(2)}`, '#a78bfa');
    }

    // Handle Gasoil / Oil Slick Hit — triggers slippery fishtail skid!
    if (events.oilHits > 0) {
      this.skidTimer = Math.max(0.85, 1.5 - this.upgrades.handling * 0.14);
      this.skidDir = Math.random() < 0.5 ? -1 : 1;
      this.wheelieActive = false;
      this.speedMs = Math.max(11, this.speedMs * 0.86);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.24);
      this.passengerStress = Math.min(100, this.passengerStress + 35);
      this.audio.playSkid();
      this.particles.emitWaterSpray(this.playerX, 0, this.speedMs);
      this.callbacks.onEventPopup('🛢️ ¡GASOIL EN LA VÍA! ¡DERRAPANDO!', '#c084fc');

      if (job.fragile) {
        const dmg = Math.max(5, 11 - this.upgrades.rack * 1.5);
        this.integrity = Math.max(0, this.integrity - dmg);
      }
    }

    // Handle Pothole Hit (without Wheelie)
    if (events.potholeHits > 0 && this.invulnTimer <= 0) {
      this.speedMs = Math.max(12, this.speedMs * 0.62);
      this.combo = 1.0;
      this.comboTimer = 0;
      this.shakeIntensity = 0.35;
      this.passengerStress = Math.min(100, this.passengerStress + 28);
      this.passengerHype = Math.max(0, this.passengerHype - 22);
      this.audio.playCrash(false);
      this.callbacks.onDamageFlash();
      this.callbacks.onEventPopup('🕳️ ¡CAÍSTE EN UN HUECO! (Usa ESPACIO)', '#fb923c');

      if (job.fragile) {
        const dmg = Math.max(10, 22 - this.upgrades.rack * 3);
        this.integrity = Math.max(0, this.integrity - dmg);
      }
    }

    // Handle Crashes (Vehicles or Alcabala) — costs 1 life!
    if (events.crashes.length > 0 && this.invulnTimer <= 0) {
      const crash = events.crashes[0];
      this.crashes++;
      this.lives = Math.max(0, this.lives - 1);
      this.invulnTimer = 1.15;
      this.speedMs = 12;
      this.combo = 1.0;
      this.comboTimer = 0;
      this.turboActive = false;
      this.shakeIntensity = 0.55;
      this.passengerStress = 100;
      this.passengerHype = Math.max(0, this.passengerHype - 45);
      if (job.dogJoy) this.dogJoy = Math.max(10, this.dogJoy - 26);

      // Bounce slightly away from obstacle
      const bounceDir = this.playerX >= crash.x ? 1 : -1;
      this.lateralVel = bounceDir * 8.5;

      this.audio.playCrash(true);
      this.particles.emitSparks(this.playerX, 0.65, -0.5, 18);
      this.callbacks.onDamageFlash();
      const livesText = this.lives > 0
        ? `(${this.lives} ${this.lives === 1 ? 'vida' : 'vidas'})`
        : '(SIN VIDAS)';
      const msg = crash.source === 'alcabala'
        ? `🚨 ¡TE PARÓ LA ALCABALA! -1 VIDA ${livesText}`
        : `💥 ¡PORRAZO! -1 VIDA ${livesText}`;
      if (crash.source === 'alcabala') {
        this.timeRemaining = Math.max(0, this.timeRemaining - 3.0);
      }
      this.callbacks.onEventPopup(msg, '#ff4d6d');
      this.sayChatter(job.cargoLabel.toUpperCase(), pickRandom(PASSENGER_QUOTES[job.cargo].crash));

      if (job.fragile) {
        const dmg = Math.max(14, 30 - this.upgrades.rack * 4);
        this.integrity = Math.max(0, this.integrity - dmg);
      }
    }

    // Camera physics: wider FOV + smooth 3rd-person chase cam (default) OR 1st-person cockpit (press C!)
    const speedKmh = this.speedMs * 3.6;
    const speedRatio = THREE.MathUtils.clamp((this.speedMs - 8) / Math.max(8, topSpeedMs - 8), 0, 1.35);
    const steerRatio = this.lateralVel / maxLatSpeed;

    const baseFov = this.cameraMode === 'third' ? 78 : 74;
    const targetFov = baseFov + speedRatio * 14 + (this.turboActive ? 9 : 0);
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 8);
    this.camera.updateProjectionMatrix();

    const shakeX = (Math.random() - 0.5) * this.shakeIntensity * 0.45;
    const shakeY = (Math.random() - 0.5) * this.shakeIntensity * 0.45;

    // Update 3D third-person bike, rider & animated back-seat cargo/passenger!
    this.playerBike.update(
      dt,
      this.playerX,
      steerRatio,
      this.speedMs,
      this.wheelieAmount,
      this.turboActive,
      brake,
      this.integrity,
      this.passengerStress,
      this.passengerHype,
      this.clockSec,
      this.skidTimer > 0 ? Math.min(1, this.skidTimer) : 0
    );

    if (this.cameraMode === 'third') {
      // Wide, dynamic chase camera showing rider, bike & passenger/cargo clearly + wide road ahead!
      const camTargetX = this.playerX * 0.92 + steerRatio * 0.35 + shakeX;
      const camTargetY = 2.48 + this.wheelieAmount * 0.22 + shakeY;
      const camTargetZ = 4.35 + speedRatio * 0.35 + (this.turboActive ? 0.3 : 0);

      this.camera.position.x += (camTargetX - this.camera.position.x) * Math.min(1, dt * 11);
      this.camera.position.y += (camTargetY - this.camera.position.y) * Math.min(1, dt * 10);
      this.camera.position.z += (camTargetZ - this.camera.position.z) * Math.min(1, dt * 8);

      this.camera.lookAt(this.playerX + steerRatio * 0.85, 1.15 + this.wheelieAmount * 0.25, -14);
      this.camera.rotation.z = -steerRatio * 0.055;
    } else {
      // First-person handlebar cockpit view
      this.camera.position.set(
        this.playerX + shakeX,
        1.38 + this.wheelieAmount * 0.24 + shakeY,
        0
      );
      this.camera.rotation.y = 0;
      const leanRoll = -steerRatio * 0.14;
      this.camera.rotation.z += (leanRoll - this.camera.rotation.z) * Math.min(1, dt * 11);
      const camPitch = this.wheelieAmount * 0.13 + (brake ? -0.035 : 0);
      this.camera.rotation.x += (camPitch - this.camera.rotation.x) * Math.min(1, dt * 10);

      this.cockpit.update(
        dt,
        steerRatio,
        speedKmh,
        topSpeedKmh,
        this.wheelieAmount,
        this.turboActive,
        this.clockSec
      );
    }

    const timeMeta = getTimeBadge(job.timeOfDay);
    const remainingMeters = Math.max(0, job.distanceMeters - this.distanceCovered);
    this.cockpit.drawPhoneScreen(
      {
        destination: job.destination,
        cargoEmoji: job.emoji,
        remainingMeters,
        timeRemaining: Math.max(0, this.timeRemaining),
        speedKmh,
        chatLine: this.lastChatLine,
        clockText: timeMeta.clock,
        weatherIcon: job.weather === 'rain' ? '🌧️' : timeMeta.icon,
        alertColor: this.timeRemaining < 10 ? '#dc2626' : '#128c7e',
      },
      now
    );

    // Update procedural audio engine
    this.audio.updateEngine(
      speedRatio,
      accel,
      this.turboActive,
      this.upgrades.exhaust,
      true,
      bike.enginePitchFactor
    );

    // Draw arcade speedlines + rain visor streaks on 2D FX canvas
    this.drawSpeedlines(speedKmh, this.turboActive, isRain);

    // Passive meters for VIP cargos (Empanadas heat & Firulais joy) + passenger emotions
    if (job.hotFood) {
      const speedNorm = this.speedMs / Math.max(15, topSpeedMs);
      if (this.turboActive || speedNorm > 0.82) {
        this.foodTemp = Math.min(100, this.foodTemp + 1.5 * dt);
      } else {
        const coolRate = speedNorm < 0.5 ? 5.2 : 2.1;
        this.foodTemp = Math.max(0, this.foodTemp - coolRate * dt);
      }
    }
    if (job.dogJoy) {
      if (this.wheelieActive || this.turboActive) {
        this.dogJoy = Math.min(100, this.dogJoy + 10 * dt);
      } else {
        this.dogJoy = Math.max(30, this.dogJoy - 2.2 * dt);
      }
    }

    if (this.turboActive || this.wheelieActive || inContravia) {
      this.passengerHype = Math.min(100, this.passengerHype + 16 * dt);
      if (job.nervous) this.passengerStress = Math.min(100, this.passengerStress + 18 * dt);
    } else {
      const targetHype = speedKmh > 68 ? 60 : 28;
      this.passengerHype += (targetHype - this.passengerHype) * Math.min(1, dt * 0.65);
      this.passengerStress = Math.max(8, this.passengerStress - 11 * dt);
    }

    // Push HUD update
    const weatherBadge = isRain ? `${timeMeta.icon}🌧️` : timeMeta.icon;
    const endlessProgress = (this.distanceCovered % 500) / 500;
    this.callbacks.onHudUpdate({
      speedKmh: Math.round(speedKmh),
      distanceCovered: Math.round(this.distanceCovered),
      remainingMeters: job.isEndless ? Math.round(500 - (this.distanceCovered % 500)) : Math.round(remainingMeters),
      progressRatio: job.isEndless ? endlessProgress : Math.min(1, this.distanceCovered / job.distanceMeters),
      timeRemaining: Math.max(0, this.timeRemaining),
      isEndless: Boolean(job.isEndless),
      endlessLevel,
      turboRatio: this.turboEnergy,
      hornReadyRatio: 1 - this.hornCooldown / this.hornMaxCooldown,
      combo: this.combo,
      earnedSoFar: job.basePay + this.endlessMilestoneEarned + this.stuntTips + this.piqueBonusEarned,
      isWheelie: this.wheelieActive,
      isTurbo: this.turboActive,
      isSkidding: this.skidTimer > 0,
      inContravia,
      lives: this.lives,
      maxLives: this.maxLives,
      integrity: Math.round(this.integrity),
      showIntegrity: job.fragile,
      destination: job.destination,
      cargoBadge: `${job.emoji} ${job.cargoLabel.toUpperCase()} · ${weatherBadge}`,
      radioLabel: RADIO_LABELS[this.audio.getStation()],
      cargoStatus: this.buildCargoLiveStatus(job, speedKmh, endlessLevel),
      pique: {
        active: this.piqueActive,
        remainingMeters: Math.max(0, Math.round(this.piqueRemainingMeters)),
        winning: this.piqueRivalZ >= 0,
        reward: this.piqueReward,
      },
    });

    // Check Finish Conditions
    if (this.lives <= 0) {
      this.enterWreckSequence();
    } else if (!job.isEndless && this.distanceCovered >= job.distanceMeters) {
      this.finishRun(true, '¡CARRERITA COMPLETADA!');
    } else if (job.fragile && this.integrity <= 0) {
      this.finishRun(false, '¡LA TORTA QUEDÓ HECHA PURÉ!');
    } else if (!job.isEndless && this.timeRemaining <= 0) {
      this.finishRun(false, '¡SE ACABÓ EL TIEMPO!');
    }
  }

  private buildCargoLiveStatus(job: CarreritaJob, speedKmh: number, endlessLevel = 1): CargoLiveStatus {
    if (job.isEndless) {
      const pct = Math.round(((this.distanceCovered % 500) / 500) * 100);
      if (this.skidTimer > 0) {
        return { avatar: '🛢️', name: `MODO INFINITO · NIVEL ${endlessLevel}`, stateText: '¡PISASTE GASOIL, CONTROLA!', meterLabel: 'HITO 500M', meterPct: pct, mood: 'danger' };
      }
      return {
        avatar: '♾️',
        name: `MODO INFINITO · NIVEL ${endlessLevel}`,
        stateText: `RECORRIDO: ${Math.round(this.distanceCovered).toLocaleString()} m`,
        meterLabel: 'HITO +$',
        meterPct: pct,
        mood: endlessLevel >= 3 ? 'hype' : 'good',
      };
    }
    if (job.cargo === 'torta') {
      const pct = Math.round(this.integrity);
      if (pct >= 80) {
        return { avatar: '🎂', name: 'TORTA DE CUMPLEAÑOS', stateText: 'INTACTA · AL PELO', meterLabel: 'INTEGRIDAD', meterPct: pct, mood: 'good' };
      }
      if (pct >= 45) {
        return { avatar: '🍰', name: 'TORTA DE CUMPLEAÑOS', stateText: 'MERENGUE MOVIDO', meterLabel: 'INTEGRIDAD', meterPct: pct, mood: 'warn' };
      }
      return { avatar: '🫠', name: 'TORTA DE CUMPLEAÑOS', stateText: '¡CASI APLASTADA!', meterLabel: 'INTEGRIDAD', meterPct: pct, mood: 'danger' };
    }

    if (job.cargo === 'senora') {
      const calmPct = Math.round(Math.max(0, 100 - this.passengerStress));
      if (this.passengerStress >= 72) {
        return { avatar: '😱', name: 'SEÑORA NERVIOSA', stateText: '¡AY SANTO CRISTO!', meterLabel: 'CALMA', meterPct: calmPct, mood: 'danger' };
      }
      if (this.passengerStress >= 40) {
        return { avatar: '😟', name: 'SEÑORA NERVIOSA', stateText: 'PERSIGNÁNDOSE...', meterLabel: 'CALMA', meterPct: calmPct, mood: 'warn' };
      }
      return { avatar: '👵', name: 'SEÑORA NERVIOSA', stateText: 'TRANQUILA · BENDECIDA', meterLabel: 'CALMA', meterPct: calmPct, mood: 'good' };
    }

    if (job.cargo === 'bombona') {
      const stabPct = Math.round(Math.max(15, 100 - this.passengerStress * 0.85));
      if (this.passengerStress >= 68) {
        return { avatar: '⚠️', name: 'BOMBONA DE GAS', stateText: '¡REBOTANDO ATRÁS!', meterLabel: 'ESTABILIDAD', meterPct: stabPct, mood: 'danger' };
      }
      if (this.passengerStress >= 36) {
        return { avatar: '🧯', name: 'BOMBONA DE GAS', stateText: 'VIBRANDO EN PARRILLA', meterLabel: 'ESTABILIDAD', meterPct: stabPct, mood: 'warn' };
      }
      return { avatar: '🧯', name: 'BOMBONA DE GAS', stateText: 'BIEN AMARRADA', meterLabel: 'ESTABILIDAD', meterPct: stabPct, mood: 'good' };
    }

    if (job.cargo === 'empanadas') {
      const pct = Math.round(this.foodTemp);
      if (pct >= 72) {
        return { avatar: '🥟', name: 'EMPANADAS CALIENTES', stateText: '🔥 CRUJIENDO · CALIENTICAS', meterLabel: 'CALOR', meterPct: pct, mood: 'hype' };
      }
      if (pct >= 42) {
        return { avatar: '🥟', name: 'EMPANADAS CALIENTES', stateText: 'TIBIAS · ¡DALE GAS!', meterLabel: 'CALOR', meterPct: pct, mood: 'warn' };
      }
      return { avatar: '🥶', name: 'EMPANADAS CALIENTES', stateText: '¡SE ESTÁN ENFRIANDO!', meterLabel: 'CALOR', meterPct: pct, mood: 'danger' };
    }

    if (job.cargo === 'perro') {
      const pct = Math.round(this.dogJoy);
      if (pct >= 75) {
        return { avatar: '🐶', name: 'FIRULAIS EN MORRAL', stateText: '¡OREJAS AL VIENTO · FELIZ!', meterLabel: 'ALEGRÍA', meterPct: pct, mood: 'hype' };
      }
      if (pct >= 45) {
        return { avatar: '🐕', name: 'FIRULAIS EN MORRAL', stateText: 'DISFRUTANDO EL PASEO', meterLabel: 'ALEGRÍA', meterPct: pct, mood: 'good' };
      }
      return { avatar: '🥺', name: 'FIRULAIS EN MORRAL', stateText: 'ASUSTADO · TIRA CABALLITO', meterLabel: 'ALEGRÍA', meterPct: pct, mood: 'warn' };
    }

    // Chamo Apurado
    const hypePct = Math.round(this.passengerHype);
    if (this.timeRemaining < 10) {
      return { avatar: '😰', name: 'CHAMO APURADO', stateText: '¡APURA QUE CIERRAN!', meterLabel: 'ADRENALINA', meterPct: hypePct, mood: 'danger' };
    }
    if (hypePct >= 70 || this.turboActive) {
      return { avatar: '🤩', name: 'CHAMO APURADO', stateText: '¡DALE ROSCA MANO!', meterLabel: 'ADRENALINA', meterPct: hypePct, mood: 'hype' };
    }
    if (speedKmh < 55) {
      return { avatar: '😤', name: 'CHAMO APURADO', stateText: '¡MÉTELE GAS PUES!', meterLabel: 'ADRENALINA', meterPct: hypePct, mood: 'warn' };
    }
    return { avatar: '🏃‍♂️', name: 'CHAMO APURADO', stateText: 'ACTIVO · BUEN RITMO', meterLabel: 'ADRENALINA', meterPct: hypePct, mood: 'good' };
  }

  private startPiqueDuel(playerTopSpeedMs: number): void {
    this.clearPiqueRival();
    this.piqueActive = true;
    this.piqueRemainingMeters = 280;
    this.piqueRivalX = this.playerX > 1.7 ? -1.2 : 3.4;
    this.piqueRivalZ = -12; // starts slightly ahead so you have to pass him!
    this.piqueRivalSpeedMs = playerTopSpeedMs * 0.87;
    this.piqueRivalMesh = this.traffic.createPiqueRivalMesh();
    this.piqueRivalMesh.position.set(this.piqueRivalX, 0, this.piqueRivalZ);

    this.audio.playRadioChirp();
    this.sayChatter('📻 LÍNEA MOTOTAXI', `¡Un loco en moto te reta a un PIQUE por $${this.piqueReward}!`);
    this.callbacks.onEventPopup(`🔥 ¡PIQUE CALLEJERO! PÁSALO POR +$${this.piqueReward}`, '#facc15');
  }

  private updatePiqueDuel(dt: number, distDelta: number): void {
    if (!this.piqueRivalMesh) return;
    this.piqueRemainingMeters -= distDelta;
    // Rival cruises near player's top speed and weaves subtly
    const rel = this.speedMs - this.piqueRivalSpeedMs;
    this.piqueRivalZ = THREE.MathUtils.clamp(this.piqueRivalZ + rel * dt, -48, 28);
    const weaveX = this.piqueRivalX + Math.sin(this.clockSec * 1.4) * 1.2;
    this.piqueRivalMesh.position.set(weaveX, 0, this.piqueRivalZ);

    const beacon = this.piqueRivalMesh.getObjectByName('rivalBeacon');
    if (beacon) beacon.rotation.y += dt * 4;

    if (this.piqueRemainingMeters <= 0) {
      const won = this.piqueRivalZ >= -1.0; // player is ahead of rival!
      this.clearPiqueRival();
      if (won) {
        this.piqueBonusEarned += this.piqueReward;
        this.audio.playStuntBonus();
        this.callbacks.onEventPopup(`🏆 ¡GANASTE EL PIQUE! +$${this.piqueReward}`, '#4ade80');
      } else {
        this.callbacks.onEventPopup('💨 TE DEJÓ BOTADO EN EL PIQUE', '#fb923c');
      }
    }
  }

  private enterWreckSequence(): void {
    this.mode = 'wrecked';
    this.wreckActive = true;
    this.wreckTimer = 3.5;
    this.keys.clear();

    // Hide rider bike & cockpit so the fallen character + ambulance crash scene are crystal clear!
    this.cockpit.root.visible = false;
    this.playerBike.setVisible(false);
    this.finishZone.hide();
    this.clearPiqueRival();
    this.traffic.clear();

    this.audio.updateEngine(0, false, false, this.upgrades.exhaust, false);
    this.audio.setRainAmbience(false);
    this.audio.setMusicActive(false);
    this.audio.playCrash(true);
    this.audio.setSiren(true);

    this.wreck.start(this.playerX, this.activeBike);
    this.callbacks.onWreckStart();
  }

  private drawSpeedlines(speedKmh: number, turbo: boolean, isRain: boolean): void {
    const ctx = this.fxCtx;
    const w = this.fxCanvas.width;
    const h = this.fxCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Visor raindrops / slanted storm streaks on screen edges during rain
    if (isRain) {
      ctx.save();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.28)';
      ctx.lineWidth = 1.4;
      const drops = 34;
      for (let i = 0; i < drops; i++) {
        const seed = i * 97.3;
        const x = ((seed * 17 + this.clockSec * 120) % (w + 120)) - 60;
        const y = ((seed * 31 + this.clockSec * (780 + speedKmh * 3.5)) % (h + 120)) - 60;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 6, y + 26 + speedKmh * 0.12);
        ctx.stroke();
      }
      ctx.restore();
    }

    const intensity = turbo ? 1.0 : Math.max(0, (speedKmh - 115) / 75);
    if (intensity <= 0.05) return;

    const cx = w / 2;
    const cy = h * 0.45;
    const lines = Math.floor(14 + intensity * 26);

    ctx.save();
    ctx.strokeStyle = turbo ? 'rgba(0, 245, 212, 0.38)' : 'rgba(255, 224, 150, 0.22)';
    ctx.lineWidth = turbo ? 2.4 : 1.5;

    for (let i = 0; i < lines; i++) {
      const angle = (i / lines) * Math.PI * 2 + Math.sin(this.clockSec * 25 + i) * 0.06;
      const rInner = Math.min(w, h) * (0.34 + ((i * 37) % 10) * 0.015);
      const rOuter = Math.max(w, h) * 0.78;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
      ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
      ctx.stroke();
    }
    ctx.restore();
  }

  private finishRun(success: boolean, reason: string): void {
    const job = this.activeJob!;
    this.mode = 'result';
    this.keys.clear();
    this.clearPiqueRival();
    this.audio.updateEngine(0, false, false, this.upgrades.exhaust, false);
    this.audio.setRainAmbience(false);
    this.audio.setMusicActive(false);
    this.audio.playResult(success);

    const isEndless = Boolean(job.isEndless);
    const basePay = isEndless
      ? Math.round(this.endlessMilestoneEarned * 100) / 100
      : success
        ? job.basePay
        : this.lives <= 0
          ? 0
          : Math.round(job.basePay * 0.12);
    const speedBonus = !isEndless && success ? Math.round(this.timeRemaining * 0.35 * 100) / 100 : 0;
    const stuntBonus = Math.round(this.stuntTips * (isEndless || success ? 1 : 0.25) * 100) / 100;

    let integrityBonus = 0;
    if (!isEndless && success && job.fragile) {
      integrityBonus = Math.round((this.integrity / 100) * job.basePay * 0.6 * 100) / 100;
    } else if (!isEndless && success && job.hotFood && this.foodTemp >= 68) {
      integrityBonus = Math.round(job.basePay * 0.5 * 100) / 100;
    } else if (!isEndless && success && job.dogJoy && this.dogJoy >= 72) {
      integrityBonus = Math.round(job.basePay * 0.5 * 100) / 100;
    } else if (!isEndless && success && job.nervous && this.crashes === 0) {
      integrityBonus = Math.round(job.basePay * 0.35 * 100) / 100;
    }

    // Physical 3D finish delivery-zone bonus (arrived on the right green zone or braking!)
    const hitRightZone = this.playerX >= this.finishZone.deliveryZoneMinX;
    const finishZoneBonus = !isEndless && success && (hitRightZone || this.wasBrakingAtFinish) ? 4.0 : 0;
    const piqueBonus = this.piqueBonusEarned;

    const totalEarned =
      Math.round((basePay + speedBonus + stuntBonus + integrityBonus + finishZoneBonus + piqueBonus) * 100) / 100;

    const reputationDelta = isEndless
      ? this.distanceCovered >= 1500
        ? 0.08
        : 0
      : success
        ? this.crashes === 0
          ? 0.14
          : 0.06
        : -0.14;

    this.callbacks.onRunFinished({
      success: isEndless ? this.distanceCovered >= 1000 : success,
      reason: isEndless ? `♾️ RECORRISTE ${Math.round(this.distanceCovered).toLocaleString()} METROS` : reason,
      job,
      basePay,
      speedBonus,
      stuntBonus,
      integrityBonus,
      finishZoneBonus,
      piqueBonus,
      totalEarned,
      reputationDelta,
      distanceMeters: Math.round(this.distanceCovered),
      nearMisses: this.nearMisses,
      wheelieDodges: this.wheelieDodges,
      alcabalasDodged: this.alcabalasDodged,
      crashes: this.crashes,
      maxCombo: this.maxCombo,
      timeRemaining: Math.max(0, this.timeRemaining),
      integrity: Math.round(this.integrity),
    });
  }
}
