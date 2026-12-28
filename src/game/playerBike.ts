import * as THREE from 'three';
import {
  BikeDef,
  CargoType,
  CosmeticsState,
  GEAR_CATALOG,
  NEON_CATALOG,
  PAINT_CATALOG,
  TimeOfDay,
  WeatherType,
} from './types';
import { getContactShadowTexture, getRandomVenezuelanPlate } from './plates';
import { createGlowSprite } from './visuals';

/**
 * Full 3D third-person player motorcycle, animated mototaxista rider,
 * and visible 3D passenger or cargo strapped on the back (Señora, Chamo, Torta, Bombona)!
 */
export class PlayerBikeRig {
  public readonly root: THREE.Group;
  private tiltPivot: THREE.Group;     // leans left/right (roll)
  private wheeliePivot: THREE.Group;  // pitches up around rear axle on wheelie!

  // Dynamic model groups
  private bikeBodyGroup: THREE.Group;
  private frontWheel!: THREE.Group;
  private rearWheel!: THREE.Group;
  private brakeLightMat: THREE.MeshBasicMaterial;
  private brakeGlow!: THREE.Sprite;
  private turboFlameMesh: THREE.Mesh;
  private headlightBeam: THREE.SpotLight;
  private headlightTarget: THREE.Object3D;

  // Cosmetic neon underglow & customizable rider gear
  private neonLight: THREE.PointLight;
  private neonStripMesh: THREE.Mesh;
  private riderHelmetMat!: THREE.MeshStandardMaterial;
  private riderVestMat!: THREE.MeshStandardMaterial;

  // Rider & animated cargo/passenger on the back!
  private riderGroup: THREE.Group;
  private cargoMount: THREE.Group;
  private cargoModels: Record<CargoType, THREE.Group>;
  private activeCargo: CargoType | null = null;
  private chamoRightArm!: THREE.Mesh;
  private senoraUpperBody!: THREE.Group;
  private tortaStack!: THREE.Group;
  private bombonaCylinder!: THREE.Group;
  private empanadasBox!: THREE.Group;
  private dogHead!: THREE.Group;
  private dogLeftEar!: THREE.Mesh;
  private dogRightEar!: THREE.Mesh;

  private wheelSpin = 0;

  constructor(scene: THREE.Scene) {
    this.root = new THREE.Group();
    this.tiltPivot = new THREE.Group();
    // Rear-axle wheelie pivot sits at z = +0.72, y = 0.34 so lifting front wheel looks authentic!
    this.wheeliePivot = new THREE.Group();
    this.wheeliePivot.position.set(0, 0.34, 0.72);

    this.tiltPivot.add(this.wheeliePivot);
    this.root.add(this.tiltPivot);

    // Contact shadow on asphalt under the bike
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 2.7),
      new THREE.MeshBasicMaterial({
        map: getContactShadowTexture(),
        transparent: true,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.025, 0);
    this.root.add(shadow);

    this.brakeLightMat = new THREE.MeshBasicMaterial({ color: 0xcc1820 });
    this.bikeBodyGroup = new THREE.Group();
    this.bikeBodyGroup.position.set(0, -0.34, -0.72); // offset back to bike center
    this.wheeliePivot.add(this.bikeBodyGroup);

    // Turbo exhaust flame cone (visible when turboActive!)
    const flameGeo = new THREE.ConeGeometry(0.11, 0.85, 7);
    flameGeo.rotateX(Math.PI / 2);
    this.turboFlameMesh = new THREE.Mesh(
      flameGeo,
      new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.9 })
    );
    this.turboFlameMesh.position.set(0.28, 0.08, 0.65);
    this.turboFlameMesh.visible = false;
    this.wheeliePivot.add(this.turboFlameMesh);

    // Front headlight SpotLight for Night / Rain visibility in 3rd-person!
    this.headlightTarget = new THREE.Object3D();
    this.headlightTarget.position.set(0, -1.2, -28);
    this.wheeliePivot.add(this.headlightTarget);

    this.headlightBeam = new THREE.SpotLight(0xfff4d4, 0, 105, Math.PI / 4.8, 0.55, 1.05);
    this.headlightBeam.position.set(0, 0.62, -1.65);
    this.headlightBeam.target = this.headlightTarget;
    this.wheeliePivot.add(this.headlightBeam);

    // Underglow Neon Light + Ground Glow Strip!
    this.neonLight = new THREE.PointLight(0x00f5d4, 0, 9);
    this.neonLight.position.set(0, 0.25, 0);
    this.root.add(this.neonLight);

    this.neonStripMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 2.2),
      new THREE.MeshBasicMaterial({
        color: 0x00f5d4,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      })
    );
    this.neonStripMesh.rotation.x = -Math.PI / 2;
    this.neonStripMesh.position.set(0, 0.035, 0);
    this.neonStripMesh.visible = false;
    this.root.add(this.neonStripMesh);

    // Build rider & all 6 back-seat cargo/passenger 3D models!
    this.riderGroup = this.buildRider();
    this.riderGroup.position.set(0, -0.34, -0.72);
    this.wheeliePivot.add(this.riderGroup);

    this.cargoMount = new THREE.Group();
    this.cargoMount.position.set(0, 0.58, -0.2); // right behind the rider on seat/rack!
    this.wheeliePivot.add(this.cargoMount);

    this.cargoModels = {
      chamo: this.buildChamoPassenger(),
      senora: this.buildSenoraPassenger(),
      torta: this.buildTortaCargo(),
      bombona: this.buildBombonaCargo(),
      empanadas: this.buildEmpanadasCargo(),
      perro: this.buildPerroCargo(),
    };
    for (const k of Object.keys(this.cargoModels) as CargoType[]) {
      this.cargoModels[k].visible = false;
      this.cargoMount.add(this.cargoModels[k]);
    }

    scene.add(this.root);
  }

  private buildWheel(radius: number, width: number): THREE.Group {
    const g = new THREE.Group();
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x15161c, roughness: 0.88 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.28, metalness: 0.78 });

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 12), tireMat);
    tire.rotation.z = Math.PI / 2;
    g.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.02, 8), rimMat);
    rim.rotation.z = Math.PI / 2;
    g.add(rim);

    // Visible spoke bar so you can see the wheels spinning!
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(width + 0.03, radius * 1.1, 0.05), rimMat);
    g.add(spoke);
    return g;
  }

  public setBikeModel(bike: BikeDef, cosmetics?: CosmeticsState): void {
    // Clear previous bike chassis meshes
    while (this.bikeBodyGroup.children.length > 0) {
      this.bikeBodyGroup.remove(this.bikeBodyGroup.children[0]);
    }

    const paintDef = PAINT_CATALOG.find((p) => p.id === cosmetics?.paint);
    const primaryHex = paintDef?.primaryHex ?? bike.primaryColor;
    const accentHex = paintDef?.accentHex ?? bike.accentColor;

    // Apply Neon Underglow
    const neonDef = NEON_CATALOG.find((n) => n.id === cosmetics?.neon);
    if (neonDef?.neonHex) {
      this.neonLight.color.setHex(neonDef.neonHex);
      this.neonLight.intensity = 5.5;
      (this.neonStripMesh.material as THREE.MeshBasicMaterial).color.setHex(neonDef.neonHex);
      this.neonStripMesh.visible = true;
    } else {
      this.neonLight.intensity = 0;
      this.neonStripMesh.visible = false;
    }

    // Apply Rider Helmet & Vest Gear
    const gearDef = GEAR_CATALOG.find((g) => g.id === cosmetics?.gear);
    if (gearDef?.helmetHex !== undefined) this.riderHelmetMat.color.setHex(gearDef.helmetHex);
    if (gearDef?.vestHex !== undefined) this.riderVestMat.color.setHex(gearDef.vestHex);

    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: primaryHex,
      roughness: 0.24,
      metalness: 0.34,
      clearcoat: 0.92,
      clearcoatRoughness: 0.12,
    });
    const accentMat = new THREE.MeshPhysicalMaterial({
      color: accentHex,
      roughness: 0.26,
      metalness: 0.3,
      clearcoat: 0.85,
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e2028, roughness: 0.52, metalness: 0.42 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
    const seatMat = new THREE.MeshStandardMaterial({ color: 0x16161d, roughness: 0.84 });

    const isScooter = bike.style === 'scooter';
    const isEnduro = bike.style === 'enduro';
    const isSuper = bike.style === 'superbike';

    const wheelR = isScooter ? 0.24 : isEnduro ? 0.36 : 0.32;
    const rearW = isSuper ? 0.24 : 0.16;

    this.frontWheel = this.buildWheel(wheelR, 0.15);
    this.frontWheel.position.set(0, wheelR, -0.78);
    this.bikeBodyGroup.add(this.frontWheel);

    this.rearWheel = this.buildWheel(wheelR, rearW);
    this.rearWheel.position.set(0, wheelR, 0.72);
    this.bikeBodyGroup.add(this.rearWheel);

    // Curved front fender arch + twin chrome front forks!
    const fender = new THREE.Mesh(new THREE.TorusGeometry(wheelR + 0.05, 0.065, 8, 14, Math.PI * 0.75), primaryMat);
    fender.rotation.y = Math.PI / 2;
    fender.rotation.z = 0.35;
    fender.position.set(0, wheelR, -0.78);
    this.bikeBodyGroup.add(fender);

    for (const s of [-0.11, 0.11]) {
      const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.78, 8), chromeMat);
      fork.position.set(s, wheelR + 0.38, -0.64);
      fork.rotation.x = -0.32;
      this.bikeBodyGroup.add(fork);
    }

    if (isScooter) {
      // === BERA MILAN SCOOTER (smooth rounded retro Italian-style bodywork!) ===
      const floor = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.88), darkMat);
      floor.position.set(0, 0.32, -0.1);
      this.bikeBodyGroup.add(floor);

      const frontShield = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.44, 8, 14), primaryMat);
      frontShield.scale.set(1.05, 1.0, 0.55);
      frontShield.position.set(0, 0.68, -0.58);
      frontShield.rotation.x = -0.22;
      this.bikeBodyGroup.add(frontShield);

      const rearBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.62, 8, 14), primaryMat);
      rearBody.rotation.x = Math.PI / 2;
      rearBody.scale.set(1.05, 1.0, 0.85);
      rearBody.position.set(0, 0.58, 0.42);
      this.bikeBodyGroup.add(rearBody);

      const stripe = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.52, 6, 12), accentMat);
      stripe.rotation.x = Math.PI / 2;
      stripe.scale.set(1.04, 1.0, 0.25);
      stripe.position.set(0, 0.62, 0.42);
      this.bikeBodyGroup.add(stripe);

      const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.62, 6, 12), seatMat);
      seat.rotation.x = Math.PI / 2;
      seat.scale.set(1.05, 1.0, 0.42);
      seat.position.set(0, 0.84, 0.35);
      this.bikeBodyGroup.add(seat);
    } else {
      // === SCULPTED MOTORCYCLE CHASSIS (Horse / SBR / KLR / R1) ===
      const bodyW = isSuper ? 0.54 : 0.4;
      const engineBlock = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.52, 6, 12), darkMat);
      engineBlock.rotation.x = Math.PI / 2;
      engineBlock.position.set(0, 0.54, -0.02);
      this.bikeBodyGroup.add(engineBlock);

      // Sculpted aerodynamic side fairing / frame
      const bodyCore = new THREE.Mesh(new THREE.CapsuleGeometry(bodyW * 0.52, 0.92, 8, 14), primaryMat);
      bodyCore.rotation.x = Math.PI / 2;
      bodyCore.scale.set(1.0, 1.0, 0.82);
      bodyCore.position.set(0, isEnduro ? 0.78 : 0.68, -0.04);
      this.bikeBodyGroup.add(bodyCore);

      // Sculpted curved fuel tank!
      const tank = new THREE.Mesh(new THREE.CapsuleGeometry(bodyW * 0.52, 0.34, 8, 14), accentMat);
      tank.rotation.x = Math.PI / 2;
      tank.scale.set(1.02, 1.0, 0.68);
      tank.position.set(0, isEnduro ? 0.99 : 0.89, -0.25);
      this.bikeBodyGroup.add(tank);

      // Contoured rider/passenger seat
      const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.62, 6, 12), seatMat);
      seat.rotation.x = Math.PI / 2;
      seat.scale.set(1.05, 1.0, 0.42);
      seat.position.set(0, isEnduro ? 0.96 : 0.86, 0.34);
      this.bikeBodyGroup.add(seat);

      // Aerodynamic nose cowl
      const nose = new THREE.Mesh(
        new THREE.CapsuleGeometry(isSuper ? 0.26 : 0.18, 0.24, 8, 12),
        primaryMat
      );
      nose.rotation.x = Math.PI / 2 + 0.35;
      nose.position.set(0, isEnduro ? 1.06 : 0.94, -0.68);
      this.bikeBodyGroup.add(nose);

      // Curved smoked windscreen on Sport / Enduro / Superbike
      if (bike.style !== 'commuter') {
        const visor = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.24, isEnduro ? 0.34 : 0.24, 12, 1, true, -Math.PI * 0.38, Math.PI * 0.76),
          new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
        );
        visor.rotation.y = Math.PI;
        visor.rotation.x = 0.42;
        visor.position.set(0, isEnduro ? 1.24 : 1.1, -0.66);
        this.bikeBodyGroup.add(visor);
      }

      // Tubular metal parrilla (cargo rack)
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.44), chromeMat);
      rack.position.set(0, isEnduro ? 0.94 : 0.84, 0.86);
      this.bikeBodyGroup.add(rack);
    }

    // Handlebars + rounded mirrors
    const barY = isEnduro ? 1.16 : isScooter ? 1.04 : 1.06;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.88, 10), isSuper ? darkMat : chromeMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, barY, -0.54);
    this.bikeBodyGroup.add(bar);

    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.08, 6, 8), darkMat);
      m.rotation.z = Math.PI / 2;
      m.position.set(s * 0.44, barY + 0.14, -0.56);
      this.bikeBodyGroup.add(m);
    }

    // Chrome exhaust pipe
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.92, 12), chromeMat);
    exhaust.rotation.x = Math.PI / 2 - 0.15;
    exhaust.position.set(0.28, 0.46, 0.46);
    this.bikeBodyGroup.add(exhaust);

    // Glowing round front headlight + rear glowing brake light + additive brake glow + Venezuelan plate!
    const hl = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xfff8cc })
    );
    hl.position.set(0, isEnduro ? 1.04 : 0.9, -0.9);
    this.bikeBodyGroup.add(hl);

    const tl = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.22, 6, 8), this.brakeLightMat);
    tl.rotation.z = Math.PI / 2;
    tl.position.set(0, isScooter ? 0.72 : 0.84, 0.95);
    this.bikeBodyGroup.add(tl);

    this.brakeGlow = createGlowSprite('rgba(255,50,65,0.95)', 'rgba(255,0,25,0.35)', 0.95, 0.95, 0.45);
    this.brakeGlow.position.set(0, isScooter ? 0.72 : 0.84, 1.04);
    this.bikeBodyGroup.add(this.brakeGlow);

    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.19),
      new THREE.MeshBasicMaterial({ map: getRandomVenezuelanPlate(false) })
    );
    plate.position.set(0, isScooter ? 0.54 : 0.64, 0.99);
    this.bikeBodyGroup.add(plate);

    (this.turboFlameMesh.material as THREE.MeshBasicMaterial).color.setHex(bike.accentColor);
  }

  private buildRider(): THREE.Group {
    const g = new THREE.Group();
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72 });
    this.riderVestMat = new THREE.MeshStandardMaterial({ color: 0xffe033, roughness: 0.48 });
    const jeansMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.82 });
    this.riderHelmetMat = new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.16, metalness: 0.25, clearcoat: 1.0 });
    const visorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Rounded CapsuleGeometry rider torso & chaleco
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.3, 6, 12), jacketMat);
    torso.position.set(0, 1.2, -0.02);
    torso.rotation.x = -0.28;
    g.add(torso);

    const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.21, 0.36, 12), this.riderVestMat);
    vest.position.set(0, 1.2, -0.01);
    vest.rotation.x = -0.28;
    g.add(vest);

    // Glossy helmet + curved visor
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), this.riderHelmetMat);
    helmet.position.set(0, 1.62, -0.14);
    g.add(helmet);

    const visor = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.18, 6, 8), visorMat);
    visor.rotation.z = Math.PI / 2;
    visor.position.set(0, 1.62, -0.3);
    g.add(visor);

    // Rounded Capsule arms & legs
    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.42, 6, 8), jacketMat);
      arm.rotation.x = Math.PI / 2 + 0.22;
      arm.rotation.z = s * 0.18;
      arm.position.set(s * 0.29, 1.24, -0.32);
      g.add(arm);

      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.36, 6, 8), jeansMat);
      leg.position.set(s * 0.24, 0.68, -0.08);
      leg.rotation.x = -0.32;
      g.add(leg);
    }

    return g;
  }

  /** Passenger 1: Chamo Apurado (smooth Capsule body + backpack & celebratory arm!) */
  private buildChamoPassenger(): THREE.Group {
    const g = new THREE.Group();
    const hoodieMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.72 });
    const bagMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.58 });
    const jeansMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.82 });
    const helmetMat = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.18, clearcoat: 1.0 });

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.28, 6, 12), hoodieMat);
    torso.position.set(0, 0.32, 0.14);
    torso.rotation.x = -0.15;
    g.add(torso);

    const backpack = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.22, 6, 10), bagMat);
    backpack.scale.set(1.1, 1.0, 0.68);
    backpack.position.set(0, 0.34, 0.34);
    backpack.rotation.x = -0.15;
    g.add(backpack);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), helmetMat);
    head.position.set(0, 0.72, 0.08);
    g.add(head);

    const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.32, 6, 8), hoodieMat);
    leftArm.rotation.x = Math.PI / 2;
    leftArm.position.set(-0.26, 0.34, -0.06);
    g.add(leftArm);

    const armGeo = new THREE.CapsuleGeometry(0.062, 0.34, 6, 8);
    armGeo.translate(0, 0.2, 0);
    this.chamoRightArm = new THREE.Mesh(armGeo, hoodieMat);
    this.chamoRightArm.position.set(0.28, 0.44, 0.12);
    this.chamoRightArm.rotation.z = -0.4;
    g.add(this.chamoRightArm);

    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.32, 6, 8), jeansMat);
      leg.position.set(s * 0.25, -0.1, 0.06);
      g.add(leg);
    }
    return g;
  }

  /** Passenger 2: Señora Nerviosa (smooth Capsule body, white bun, headscarf & purse!) */
  private buildSenoraPassenger(): THREE.Group {
    const g = new THREE.Group();
    const blouseMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.72 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.65 });
    const purseMat = new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.32, clearcoat: 0.6 });

    this.senoraUpperBody = new THREE.Group();
    this.senoraUpperBody.position.set(0, 0.06, 0.14);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.26, 6, 12), blouseMat);
    torso.position.set(0, 0.24, 0);
    this.senoraUpperBody.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), skinMat);
    head.position.set(0, 0.62, -0.02);
    this.senoraUpperBody.add(head);

    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), hairMat);
    bun.position.set(0, 0.68, 0.14);
    this.senoraUpperBody.add(bun);

    const scarf = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), purseMat);
    scarf.scale.set(1, 0.75, 1);
    scarf.position.set(0, 0.69, -0.01);
    this.senoraUpperBody.add(scarf);

    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.34, 6, 8), blouseMat);
      arm.rotation.x = Math.PI / 2;
      arm.position.set(s * 0.27, 0.28, -0.18);
      this.senoraUpperBody.add(arm);
    }

    const purse = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.14, 6, 10), purseMat);
    purse.scale.set(0.6, 1, 1.15);
    purse.position.set(0.32, 0.12, 0.08);
    this.senoraUpperBody.add(purse);

    g.add(this.senoraUpperBody);

    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.3, 6, 8), skirtMat);
      leg.position.set(s * 0.24, -0.12, 0.06);
      g.add(leg);
    }
    return g;
  }

  /** Cargo 3: Torta de Cumpleaños (3-tier frosted pink/white cake with lit candles wobbling on the rack!) */
  private buildTortaCargo(): THREE.Group {
    const g = new THREE.Group();
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const strapMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.6 });
    const cakePink = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45 });
    const frosting = new THREE.MeshStandardMaterial({ color: 0xfff1f2, roughness: 0.35 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

    // Base tray strapped to the rack
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.66), boxMat);
    tray.position.set(0, 0.02, 0.28);
    g.add(tray);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.08), strapMat);
    strap.position.set(0, 0.02, 0.28);
    g.add(strap);

    // Wobbling 3-tier birthday cake!
    this.tortaStack = new THREE.Group();
    this.tortaStack.position.set(0, 0.06, 0.28);

    const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.29, 0.22, 12), cakePink);
    tier1.position.y = 0.11;
    this.tortaStack.add(tier1);

    const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.19, 12), frosting);
    tier2.position.y = 0.31;
    this.tortaStack.add(tier2);

    const tier3 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.15, 12), cakePink);
    tier3.position.y = 0.47;
    this.tortaStack.add(tier3);

    // 3 little birthday candles on top!
    for (const cx of [-0.06, 0, 0.06]) {
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 6), frosting);
      candle.position.set(cx, 0.6, 0);
      this.tortaStack.add(candle);

      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), flameMat);
      flame.position.set(cx, 0.68, 0);
      this.tortaStack.add(flame);
    }

    g.add(this.tortaStack);
    return g;
  }

  /** Cargo 4: Bombona de Gas Venezolana (heavy 10kg steel gas cylinder strapped upright on the rack!) */
  private buildBombonaCargo(): THREE.Group {
    const g = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.65 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45, metalness: 0.4 });
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.8 });

    this.bombonaCylinder = new THREE.Group();
    this.bombonaCylinder.position.set(0, 0.04, 0.3);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.64, 12), steelMat);
    body.position.y = 0.34;
    this.bombonaCylinder.add(body);

    // Classic blue/red Venezuelan gas band & top protective collar
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.246, 0.246, 0.16, 12), collarMat);
    band.position.y = 0.48;
    this.bombonaCylinder.add(band);

    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.235, 10, 8), steelMat);
    dome.scale.set(1, 0.45, 1);
    dome.position.y = 0.66;
    this.bombonaCylinder.add(dome);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.12, 8, 1, true), collarMat);
    collar.position.y = 0.76;
    this.bombonaCylinder.add(collar);

    // Yellow bungee ropes holding it tight!
    for (const ry of [0.22, 0.44]) {
      const rope = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.02, 6, 14), ropeMat);
      rope.rotation.x = Math.PI / 2;
      rope.position.y = ry;
      this.bombonaCylinder.add(rope);
    }

    g.add(this.bombonaCylinder);
    return g;
  }

  /** VIP Cargo 5: Empanadas Calientes (orange insulated thermal delivery box + heat glow) */
  private buildEmpanadasCargo(): THREE.Group {
    const g = new THREE.Group();
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.48, flatShading: true });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.5 });
    const lidMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.45 });

    this.empanadasBox = new THREE.Group();
    this.empanadasBox.position.set(0, 0.04, 0.28);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.54), boxMat);
    body.position.y = 0.3;
    this.empanadasBox.add(body);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.12, 0.56), trimMat);
    stripe.position.y = 0.32;
    this.empanadasBox.add(stripe);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.57), lidMat);
    lid.position.y = 0.61;
    this.empanadasBox.add(lid);

    // Stylized rising steam puffs on top of the hot empanadas box!
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    for (const sx of [-0.14, 0, 0.14]) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), steamMat);
      s.position.set(sx, 0.74 + Math.abs(sx) * 0.4, 0);
      this.empanadasBox.add(s);
    }

    g.add(this.empanadasBox);
    return g;
  }

  /** VIP Cargo 6: Perro en Morral (adorable dog with sunglasses & flapping ears peeking from a backpack!) */
  private buildPerroCargo(): THREE.Group {
    const g = new THREE.Group();
    const bagMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.65, flatShading: true });
    const furMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8, flatShading: true });
    const snoutMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.8 });
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });

    // Backpack strapped behind rider
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.34), bagMat);
    bag.position.set(0, 0.28, 0.14);
    g.add(bag);

    // Dog head popping out on top!
    this.dogHead = new THREE.Group();
    this.dogHead.position.set(0, 0.66, 0.14);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.3), furMat);
    this.dogHead.add(head);

    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.14), snoutMat);
    snout.position.set(0, -0.04, 0.18);
    this.dogHead.add(snout);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.06), darkMat);
    nose.position.set(0, 0.01, 0.25);
    this.dogHead.add(nose);

    // Cool doggie sunglasses!
    const shades = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.06), darkMat);
    shades.position.set(0, 0.05, 0.15);
    this.dogHead.add(shades);

    // Floppy ears that bounce in the wind!
    const earGeoL = new THREE.BoxGeometry(0.1, 0.22, 0.12);
    earGeoL.translate(-0.04, -0.09, 0);
    this.dogLeftEar = new THREE.Mesh(earGeoL, furMat);
    this.dogLeftEar.position.set(-0.16, 0.1, 0);
    this.dogHead.add(this.dogLeftEar);

    const earGeoR = new THREE.BoxGeometry(0.1, 0.22, 0.12);
    earGeoR.translate(0.04, -0.09, 0);
    this.dogRightEar = new THREE.Mesh(earGeoR, furMat);
    this.dogRightEar.position.set(0.16, 0.1, 0);
    this.dogHead.add(this.dogRightEar);

    g.add(this.dogHead);
    return g;
  }

  public setCargo(cargo: CargoType | null): void {
    this.activeCargo = cargo;
    for (const k of Object.keys(this.cargoModels) as CargoType[]) {
      this.cargoModels[k].visible = k === cargo;
    }
  }

  public setAtmosphere(timeOfDay: TimeOfDay, weather: WeatherType): void {
    if (timeOfDay === 'night') {
      this.headlightBeam.intensity = weather === 'rain' ? 165 : 145;
      this.headlightBeam.color.setHex(0xeef6ff);
    } else if (timeOfDay === 'day') {
      this.headlightBeam.intensity = weather === 'rain' ? 32 : 0;
      this.headlightBeam.color.setHex(0xfff4d4);
    } else {
      this.headlightBeam.intensity = weather === 'rain' ? 50 : 22;
      this.headlightBeam.color.setHex(0xffe9b5);
    }
  }

  public setVisible(visible: boolean): void {
    this.root.visible = visible;
  }

  public update(
    dt: number,
    playerX: number,
    steerRatio: number,
    speedMs: number,
    wheelieAmount: number,
    turboActive: boolean,
    braking: boolean,
    integrity: number,
    stress: number,
    hype: number,
    clockSec: number,
    skidAmount = 0
  ): void {
    this.root.position.set(playerX, 0, 0);

    // Smooth motorcycle banking/leaning + dramatic rear-wheel fishtail when skidding on gasoil!
    const fishtailYaw = skidAmount > 0 ? Math.sin(clockSec * 22) * 0.32 * skidAmount : 0;
    const fishtailRoll = skidAmount > 0 ? Math.cos(clockSec * 22) * 0.18 * skidAmount : 0;
    const targetRoll = -steerRatio * 0.34 + fishtailRoll;
    this.tiltPivot.rotation.z += (targetRoll - this.tiltPivot.rotation.z) * Math.min(1, dt * 12);
    this.tiltPivot.rotation.y += (-steerRatio * 0.08 + fishtailYaw - this.tiltPivot.rotation.y) * Math.min(1, dt * 12);

    // Wheelie pitches the whole bike, rider & passenger around the rear axle!
    const targetPitch = wheelieAmount * 0.48;
    this.wheeliePivot.rotation.x += (targetPitch - this.wheeliePivot.rotation.x) * Math.min(1, dt * 10);

    // Spin both wheels realistically with speed
    this.wheelSpin -= speedMs * dt * 2.8;
    if (this.frontWheel) this.frontWheel.rotation.x = this.wheelSpin;
    if (this.rearWheel) this.rearWheel.rotation.x = this.wheelSpin;

    // Glowing bright brake light + halo pulse when braking!
    this.brakeLightMat.color.setHex(braking ? 0xff2222 : 0x99121a);
    if (this.brakeGlow) {
      const gm = this.brakeGlow.material as THREE.SpriteMaterial;
      gm.opacity = braking ? 0.95 : 0.38;
      this.brakeGlow.scale.setScalar(braking ? 1.45 : 0.85);
    }

    // Flickering nitro exhaust flame
    this.turboFlameMesh.visible = turboActive;
    if (turboActive) {
      const flicker = 0.8 + Math.sin(clockSec * 65) * 0.28;
      this.turboFlameMesh.scale.set(1, 1, flicker);
    }

    // Expressive live cargo / passenger animations on the back!
    if (this.activeCargo === 'torta') {
      // Cake wobbles laterally with steering + leans crookedly if damaged!
      const damageTilt = ((100 - integrity) / 100) * 0.36;
      const wobble = -steerRatio * 0.24 + Math.sin(clockSec * 14) * 0.04;
      this.tortaStack.rotation.z += (wobble + damageTilt - this.tortaStack.rotation.z) * Math.min(1, dt * 9);
    } else if (this.activeCargo === 'chamo') {
      // Chamo pumps his right arm up in excitement when hyped or doing wheelies!
      const excited = hype > 65 || turboActive || wheelieAmount > 0.3;
      const targetArmZ = excited ? -2.6 + Math.sin(clockSec * 18) * 0.35 : -0.45;
      this.chamoRightArm.rotation.z += (targetArmZ - this.chamoRightArm.rotation.z) * Math.min(1, dt * 10);
    } else if (this.activeCargo === 'senora') {
      // Señora ducks forward & shivers when scared!
      const fear = stress / 100;
      const targetDuck = -0.15 - fear * 0.45;
      this.senoraUpperBody.rotation.x += (targetDuck - this.senoraUpperBody.rotation.x) * Math.min(1, dt * 8);
      this.senoraUpperBody.rotation.z = fear > 0.4 ? Math.sin(clockSec * 36) * 0.08 * fear : 0;
    } else if (this.activeCargo === 'bombona') {
      // Heavy gas cylinder vibrates & shifts slightly under load
      const vib = (stress / 100) * 0.08;
      this.bombonaCylinder.rotation.z = -steerRatio * 0.1 + Math.sin(clockSec * 28) * vib;
    } else if (this.activeCargo === 'empanadas') {
      this.empanadasBox.rotation.z = -steerRatio * 0.14;
      this.empanadasBox.position.y = 0.04 + Math.sin(clockSec * 16) * 0.015;
    } else if (this.activeCargo === 'perro') {
      // Dog's ears flap happily in the Caracas wind & head turns into curves!
      const flap = 0.35 + Math.sin(clockSec * (14 + speedMs * 0.4)) * 0.45;
      this.dogLeftEar.rotation.z = -flap;
      this.dogRightEar.rotation.z = flap;
      this.dogHead.rotation.y = -steerRatio * 0.45 + Math.sin(clockSec * 4) * 0.12;
      this.dogHead.position.y = 0.66 + (hype > 60 ? Math.abs(Math.sin(clockSec * 12)) * 0.06 : 0);
    }
  }
}
