import * as THREE from 'three';
import { BikeDef, BikeId, CosmeticsState, PAINT_CATALOG, TimeOfDay, WeatherType } from './types';

export interface PhoneScreenState {
  destination: string;
  cargoEmoji: string;
  remainingMeters: number;
  timeRemaining: number;
  speedKmh: number;
  chatLine: string;
  clockText?: string;
  weatherIcon?: string;
  alertColor?: string;
}

export class MotoCockpit {
  public readonly root: THREE.Group;
  private barPivot: THREE.Group;
  private headlightGlow: THREE.PointLight;
  private headlightBeam: THREE.SpotLight;
  private headlightTarget: THREE.Object3D;
  private mirrorGlassMat: THREE.MeshBasicMaterial;
  private phoneCanvas: HTMLCanvasElement;
  private phoneCtx: CanvasRenderingContext2D;
  private phoneTex: THREE.CanvasTexture;
  private lastPhoneDraw = 0;

  private fairingMat: THREE.MeshLambertMaterial;
  private accentMat: THREE.MeshLambertMaterial;
  private barMat: THREE.MeshLambertMaterial;
  private windscreen: THREE.Mesh;
  private handguardsGroup: THREE.Group;
  private crossbarMesh: THREE.Mesh;
  private turboGlowLeft: THREE.Mesh;
  private turboGlowRight: THREE.Mesh;

  // Per-bike unique dashboards
  private activeBikeId: BikeId = 'milan150';
  private dashboards: Record<BikeId, THREE.Group>;
  private milanNeedle!: THREE.Mesh;
  private horseSpeedNeedle!: THREE.Mesh;
  private horseRpmNeedle!: THREE.Mesh;
  private sbrTachNeedle!: THREE.Mesh;
  private dashCanvas: HTMLCanvasElement;
  private dashCtx: CanvasRenderingContext2D;
  private dashTex: THREE.CanvasTexture;
  private lastDashDraw = 0;
  private shiftLightMesh!: THREE.Mesh;

  constructor(camera: THREE.PerspectiveCamera) {
    this.root = new THREE.Group();
    this.barPivot = new THREE.Group();
    this.root.add(this.barPivot);

    const metalDark = new THREE.MeshLambertMaterial({ color: 0x1e2028, flatShading: true });
    this.barMat = new THREE.MeshLambertMaterial({ color: 0xc9ced9, flatShading: true });
    const gripMat = new THREE.MeshLambertMaterial({ color: 0x141418, flatShading: true });
    this.fairingMat = new THREE.MeshLambertMaterial({ color: 0xc92a2a, flatShading: true });
    this.accentMat = new THREE.MeshLambertMaterial({ color: 0xf7b731, flatShading: true });
    this.mirrorGlassMat = new THREE.MeshBasicMaterial({ color: 0x996987 });

    // Front fairing / headlight cowl visible below handlebars
    const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.36), this.fairingMat);
    cowl.position.set(0, -0.24, -0.58);
    cowl.rotation.x = 0.22;
    this.barPivot.add(cowl);

    // Racing accent stripe across the front fairing
    const cowlStripe = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.045, 0.37), this.accentMat);
    cowlStripe.position.set(0, -0.19, -0.58);
    cowlStripe.rotation.x = 0.22;
    this.barPivot.add(cowlStripe);

    // Smoked tinted windscreen (resized/hidden per bike model!)
    const screenMat = new THREE.MeshBasicMaterial({
      color: 0x1b1530,
      transparent: true,
      opacity: 0.55,
    });
    this.windscreen = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.03), screenMat);
    this.windscreen.position.set(0, -0.1, -0.68);
    this.windscreen.rotation.x = -0.45;
    this.barPivot.add(this.windscreen);

    // Handguards (cubrepuños) for enduro KLR 650 & sport SBR 200
    this.handguardsGroup = new THREE.Group();
    for (const side of [-1, 1]) {
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.075, 0.04), this.fairingMat);
      guard.position.set(side * 0.44, -0.115, -0.35);
      guard.rotation.y = side * 0.24;
      this.handguardsGroup.add(guard);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.02, 0.045), this.accentMat);
      trim.position.set(side * 0.44, -0.095, -0.352);
      trim.rotation.y = side * 0.24;
      this.handguardsGroup.add(trim);
    }
    this.handguardsGroup.visible = false;
    this.barPivot.add(this.handguardsGroup);

    // Main handlebar tube
    const centerBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.38, 8), this.barMat);
    centerBar.rotation.z = Math.PI / 2;
    centerBar.position.set(0, -0.165, -0.34);
    this.barPivot.add(centerBar);

    // Enduro crossbar pad (visible on KLR 650!)
    this.crossbarMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.26, 8), this.accentMat);
    this.crossbarMesh.rotation.z = Math.PI / 2;
    this.crossbarMesh.position.set(0, -0.145, -0.33);
    this.crossbarMesh.visible = false;
    this.barPivot.add(this.crossbarMesh);

    // Angled left & right bars + grips + brake/clutch levers
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.34, 8), this.barMat);
      arm.rotation.z = Math.PI / 2 - side * 0.14;
      arm.rotation.y = side * 0.22;
      arm.position.set(side * 0.31, -0.14, -0.3);
      this.barPivot.add(arm);

      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.18, 8), gripMat);
      grip.rotation.z = Math.PI / 2 - side * 0.14;
      grip.rotation.y = side * 0.22;
      grip.position.set(side * 0.45, -0.125, -0.265);
      this.barPivot.add(grip);

      // Lever
      const lever = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.02), this.barMat);
      lever.position.set(side * 0.42, -0.135, -0.33);
      lever.rotation.y = side * 0.25;
      this.barPivot.add(lever);

      // Side mirror stalk + housing
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6), metalDark);
      stalk.position.set(side * 0.37, -0.04, -0.34);
      stalk.rotation.z = side * -0.42;
      this.barPivot.add(stalk);

      const mirrorBack = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.085, 0.025), metalDark);
      mirrorBack.position.set(side * 0.45, 0.04, -0.35);
      mirrorBack.rotation.y = side * -0.25;
      this.barPivot.add(mirrorBack);

      const mirrorGlass = new THREE.Mesh(
        new THREE.PlaneGeometry(0.13, 0.068),
        this.mirrorGlassMat
      );
      mirrorGlass.position.set(side * 0.45, 0.04, -0.336);
      mirrorGlass.rotation.y = side * -0.25;
      this.barPivot.add(mirrorGlass);
    }

    // Shared live digital dashboard canvas (used by SBR 200 LCD, KLR 650 Rally Tower, and R1 TFT!)
    this.dashCanvas = document.createElement('canvas');
    this.dashCanvas.width = 256;
    this.dashCanvas.height = 144;
    this.dashCtx = this.dashCanvas.getContext('2d')!;
    this.dashTex = new THREE.CanvasTexture(this.dashCanvas);
    this.dashTex.colorSpace = THREE.SRGBColorSpace;

    // Build all 5 distinct motorcycle dashboards!
    this.dashboards = {
      milan150: this.buildMilanDash(metalDark),
      horse150: this.buildHorseDash(metalDark),
      sbr200: this.buildSbrDash(metalDark),
      klr650: this.buildKlrDash(metalDark),
      r1fajardo: this.buildR1Dash(metalDark),
    };
    for (const key of Object.keys(this.dashboards) as BikeId[]) {
      this.dashboards[key].visible = key === 'milan150';
      this.barPivot.add(this.dashboards[key]);
    }

    // === EL TELÉFONO AMARRADO CON LIGAS AL MANUBRIO ===
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(0.165, -0.098, -0.405);
    phoneGroup.rotation.x = -0.42;
    phoneGroup.rotation.y = -0.18;
    phoneGroup.rotation.z = -0.05;

    const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.225, 0.02), metalDark);
    phoneGroup.add(phoneBody);

    this.phoneCanvas = document.createElement('canvas');
    this.phoneCanvas.width = 256;
    this.phoneCanvas.height = 400;
    this.phoneCtx = this.phoneCanvas.getContext('2d')!;
    this.phoneTex = new THREE.CanvasTexture(this.phoneCanvas);
    this.phoneTex.colorSpace = THREE.SRGBColorSpace;

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.125, 0.2),
      new THREE.MeshBasicMaterial({ map: this.phoneTex })
    );
    screenMesh.position.z = 0.011;
    phoneGroup.add(screenMesh);

    // Rubber bands ("ligas") holding the phone to the handlebar!
    const bandMat = new THREE.MeshLambertMaterial({ color: 0xf7b731, flatShading: true });
    for (const ry of [-0.084, 0.084]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.012, 0.025), bandMat);
      band.position.set(0, ry, 0.002);
      phoneGroup.add(band);
    }

    this.barPivot.add(phoneGroup);

    // Subtle LED turbo accent strips on fairing
    const turboMat = new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.0 });
    this.turboGlowLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.16), turboMat);
    this.turboGlowLeft.position.set(-0.23, -0.19, -0.56);
    this.barPivot.add(this.turboGlowLeft);

    this.turboGlowRight = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.16), turboMat);
    this.turboGlowRight.position.set(0.23, -0.19, -0.56);
    this.barPivot.add(this.turboGlowRight);

    // Warm moto headlight + real SpotLight beam for Night/Rain!
    this.headlightGlow = new THREE.PointLight(0xfff0c8, 1.2, 24);
    this.headlightGlow.position.set(0, -0.15, -1.2);
    this.barPivot.add(this.headlightGlow);

    this.headlightTarget = new THREE.Object3D();
    this.headlightTarget.position.set(0, -1.6, -24);
    this.barPivot.add(this.headlightTarget);

    this.headlightBeam = new THREE.SpotLight(0xfff4d4, 0.0, 95, Math.PI / 5.2, 0.55, 1.1);
    this.headlightBeam.position.set(0, -0.18, -0.8);
    this.headlightBeam.target = this.headlightTarget;
    this.barPivot.add(this.headlightBeam);

    // Position cockpit inside camera local space
    this.root.position.set(0, -0.22, -0.22);
    camera.add(this.root);

    this.drawPhoneScreen({
      destination: 'LISTO',
      cargoEmoji: '🏍️',
      remainingMeters: 0,
      timeRemaining: 0,
      speedKmh: 0,
      chatLine: 'Elige una carrerita...',
    }, 999);
  }

  /** Helper: draws an analog dial texture with retro tick marks */
  private createAnalogDialTexture(label: string, redlineColor: string, bgHex: string): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 160;
    const ctx = c.getContext('2d')!;

    ctx.fillStyle = bgHex;
    ctx.beginPath();
    ctx.arc(80, 80, 78, 0, Math.PI * 2);
    ctx.fill();

    // Outer chrome ring
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Tick marks from -215 deg to +35 deg
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      const isRed = i >= 8;
      ctx.strokeStyle = isRed ? redlineColor : '#f8fafc';
      ctx.lineWidth = i % 2 === 0 ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(80 + Math.cos(a) * 52, 80 + Math.sin(a) * 52);
      ctx.lineTo(80 + Math.cos(a) * 68, 80 + Math.sin(a) * 68);
      ctx.stroke();
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, 80, 126);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createNeedle(length: number, colorHex: number): THREE.Mesh {
    const geo = new THREE.BoxGeometry(0.007, length, 0.006);
    geo.translate(0, length * 0.42, 0);
    return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colorHex }));
  }

  /** 1. Bera Milan 150 Scooter: Classic rounded retro scooter bezel with cream dial & fuel lamp */
  private buildMilanDash(metalDark: THREE.Material): THREE.Group {
    const g = new THREE.Group();
    g.position.set(-0.065, -0.115, -0.44);
    g.rotation.x = -0.52;

    // Rounded scooter fairing bezel
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.036, 16), this.fairingMat);
    rim.rotation.x = Math.PI / 2;
    g.add(rim);

    const face = new THREE.Mesh(
      new THREE.CircleGeometry(0.075, 16),
      new THREE.MeshBasicMaterial({ map: this.createAnalogDialTexture('MILAN', '#ef4444', '#1b202e') })
    );
    face.position.z = 0.021;
    g.add(face);

    this.milanNeedle = this.createNeedle(0.058, 0xfef08a);
    this.milanNeedle.position.z = 0.026;
    g.add(this.milanNeedle);

    // Simple retro scooter fuel & turn indicator lamps
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.026, 0.02), metalDark);
    box.position.set(0, -0.09, 0.005);
    g.add(box);
    const ledFuel = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.006), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    ledFuel.position.set(-0.022, -0.09, 0.016);
    g.add(ledFuel);
    const ledHi = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.006), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
    ledHi.position.set(0.022, -0.09, 0.016);
    g.add(ledHi);

    return g;
  }

  /** 2. Empire Horse 150: Twin classic analog gauges (Speedo + RPM Tach) with chrome pods */
  private buildHorseDash(metalDark: THREE.Material): THREE.Group {
    const g = new THREE.Group();
    g.position.set(-0.065, -0.115, -0.45);
    g.rotation.x = -0.52;

    const chromeTrim = new THREE.MeshLambertMaterial({ color: 0xdbe2ef, flatShading: true });

    // Bridge plate
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.022), metalDark);
    g.add(plate);

    // Left pod: Speedometer
    const leftPod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.068, 0.036, 16), chromeTrim);
    leftPod.rotation.x = Math.PI / 2;
    leftPod.position.set(-0.072, 0.01, 0.004);
    g.add(leftPod);

    const leftFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.058, 16),
      new THREE.MeshBasicMaterial({ map: this.createAnalogDialTexture('KM/H', '#f59e0b', '#0d1b2a') })
    );
    leftFace.position.set(-0.072, 0.01, 0.024);
    g.add(leftFace);

    this.horseSpeedNeedle = this.createNeedle(0.048, 0x38bdf8);
    this.horseSpeedNeedle.position.set(-0.072, 0.01, 0.029);
    g.add(this.horseSpeedNeedle);

    // Right pod: RPM Tachometer
    const rightPod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.068, 0.036, 16), chromeTrim);
    rightPod.rotation.x = Math.PI / 2;
    rightPod.position.set(0.072, 0.01, 0.004);
    g.add(rightPod);

    const rightFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.058, 16),
      new THREE.MeshBasicMaterial({ map: this.createAnalogDialTexture('RPM', '#ef4444', '#0d1b2a') })
    );
    rightFace.position.set(0.072, 0.01, 0.024);
    g.add(rightFace);

    this.horseRpmNeedle = this.createNeedle(0.048, 0xff453a);
    this.horseRpmNeedle.position.set(0.072, 0.01, 0.029);
    g.add(this.horseRpmNeedle);

    // Center glowing indicator diamond
    const centerLed = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 0.01), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    centerLed.position.set(0, -0.02, 0.014);
    g.add(centerLed);

    return g;
  }

  /** 3. Bera SBR 200: Hybrid sporty tachometer + glowing cyan digital LCD speed panel */
  private buildSbrDash(metalDark: THREE.Material): THREE.Group {
    const g = new THREE.Group();
    g.position.set(-0.065, -0.112, -0.45);
    g.rotation.x = -0.5;

    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.125, 0.03), metalDark);
    g.add(housing);

    // Left analog sport RPM dial
    const dialFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.052, 16),
      new THREE.MeshBasicMaterial({ map: this.createAnalogDialTexture('RPM', '#f43f5e', '#18181b') })
    );
    dialFace.position.set(-0.062, 0, 0.018);
    g.add(dialFace);

    this.sbrTachNeedle = this.createNeedle(0.044, 0xfbbf24);
    this.sbrTachNeedle.position.set(-0.062, 0, 0.023);
    g.add(this.sbrTachNeedle);

    // Right cyan digital LCD panel (shares live dashTex!)
    const lcd = new THREE.Mesh(
      new THREE.PlaneGeometry(0.115, 0.088),
      new THREE.MeshBasicMaterial({ map: this.dashTex })
    );
    lcd.position.set(0.055, 0, 0.018);
    g.add(lcd);

    return g;
  }

  /** 4. KLR 650 Criolla: Tall rugged vertical Rally/Enduro instrument tower with amber LCD */
  private buildKlrDash(metalDark: THREE.Material): THREE.Group {
    const g = new THREE.Group();
    g.position.set(-0.065, -0.085, -0.47);
    g.rotation.x = -0.35;

    // Rugged roll-cage bracket frame
    const cage = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.185, 0.034), metalDark);
    g.add(cage);

    const topVisor = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.02, 0.07), this.fairingMat);
    topVisor.position.set(0, 0.095, 0.02);
    g.add(topVisor);

    // Tall amber backlit Rally LCD
    const rallyLcd = new THREE.Mesh(
      new THREE.PlaneGeometry(0.172, 0.145),
      new THREE.MeshBasicMaterial({ map: this.dashTex })
    );
    rallyLcd.position.set(0, -0.004, 0.02);
    g.add(rallyLcd);

    return g;
  }

  /** 5. Yamaha R1 Fajardo: Wide carbon-bezel TFT MotoGP Superbike display + top shift-light bar */
  private buildR1Dash(metalDark: THREE.Material): THREE.Group {
    const g = new THREE.Group();
    g.position.set(-0.065, -0.105, -0.46);
    g.rotation.x = -0.44;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.145, 0.026), metalDark);
    g.add(bezel);

    // Glowing top RPM shift-light bar
    this.shiftLightMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.014, 0.012),
      new THREE.MeshBasicMaterial({ color: 0x00f5d4 })
    );
    this.shiftLightMesh.position.set(0, 0.062, 0.015);
    g.add(this.shiftLightMesh);

    // Panoramic full-color TFT race display
    const tft = new THREE.Mesh(
      new THREE.PlaneGeometry(0.242, 0.112),
      new THREE.MeshBasicMaterial({ map: this.dashTex })
    );
    tft.position.set(0, -0.008, 0.016);
    g.add(tft);

    return g;
  }

  public setAtmosphere(timeOfDay: TimeOfDay, weather: WeatherType): void {
    if (timeOfDay === 'night') {
      this.headlightGlow.intensity = 2.6;
      this.headlightBeam.intensity = weather === 'rain' ? 140 : 120;
      this.headlightBeam.color.setHex(0xeef6ff);
      this.mirrorGlassMat.color.setHex(0x1b2845);
    } else if (timeOfDay === 'day') {
      this.headlightGlow.intensity = weather === 'rain' ? 1.4 : 0.4;
      this.headlightBeam.intensity = weather === 'rain' ? 28 : 0;
      this.headlightBeam.color.setHex(0xfff4d4);
      this.mirrorGlassMat.color.setHex(weather === 'rain' ? 0x5c7080 : 0x7cc4f5);
    } else {
      this.headlightGlow.intensity = 1.4;
      this.headlightBeam.intensity = weather === 'rain' ? 45 : 18;
      this.headlightBeam.color.setHex(0xffe9b5);
      this.mirrorGlassMat.color.setHex(weather === 'rain' ? 0x62506b : 0x996987);
    }
  }

  public setBikeModel(bike: BikeDef, cosmetics?: CosmeticsState): void {
    this.activeBikeId = bike.id;
    const paintDef = PAINT_CATALOG.find((p) => p.id === cosmetics?.paint);
    this.fairingMat.color.setHex(paintDef?.primaryHex ?? bike.primaryColor);
    this.accentMat.color.setHex(paintDef?.accentHex ?? bike.accentColor);

    // Dark matte bars for sport/superbike, classic chrome for commuters
    this.barMat.color.setHex(
      bike.style === 'superbike' || bike.style === 'enduro' ? 0x2b2f3a : 0xc9ced9
    );

    const turboMat = this.turboGlowLeft.material as THREE.MeshBasicMaterial;
    turboMat.color.setHex(bike.accentColor);

    // Switch visible dashboard cluster!
    for (const key of Object.keys(this.dashboards) as BikeId[]) {
      this.dashboards[key].visible = key === bike.id;
    }

    // Distinct cockpit silhouette per bike model!
    this.crossbarMesh.visible = bike.style === 'enduro';
    if (bike.style === 'scooter') {
      this.windscreen.visible = false;
      this.handguardsGroup.visible = false;
    } else if (bike.style === 'commuter') {
      this.windscreen.visible = true;
      this.windscreen.scale.set(0.85, 0.72, 1);
      this.windscreen.position.set(0, -0.12, -0.67);
      this.handguardsGroup.visible = false;
    } else if (bike.style === 'sport') {
      this.windscreen.visible = true;
      this.windscreen.scale.set(1.0, 1.0, 1);
      this.windscreen.position.set(0, -0.1, -0.68);
      this.handguardsGroup.visible = true;
    } else if (bike.style === 'enduro') {
      this.windscreen.visible = true;
      this.windscreen.scale.set(1.05, 1.38, 1);
      this.windscreen.position.set(0, -0.06, -0.68);
      this.handguardsGroup.visible = true;
    } else {
      // superbike R1
      this.windscreen.visible = true;
      this.windscreen.scale.set(1.25, 1.15, 1);
      this.windscreen.position.set(0, -0.08, -0.7);
      this.handguardsGroup.visible = false;
    }

    // Force immediate digital dashboard redraw for the new bike
    this.lastDashDraw = 0;
    this.drawDigitalDashboard(86, bike.baseTopSpeedKmh, false, performance.now());
  }

  public update(
    dt: number,
    steerInput: number,
    speedKmh: number,
    maxSpeedKmh: number,
    wheelieAmount: number,
    turboActive: boolean,
    shakeTime: number
  ): void {
    const vibration =
      (Math.sin(shakeTime * 55) * 0.002 + Math.cos(shakeTime * 87) * 0.0015) *
      (0.4 + speedKmh / 140);
    const targetSteerY = -steerInput * 0.14;
    const targetRollZ = -steerInput * 0.22;

    this.barPivot.rotation.y += (targetSteerY - this.barPivot.rotation.y) * Math.min(1, dt * 12);
    this.barPivot.rotation.z += (targetRollZ - this.barPivot.rotation.z) * Math.min(1, dt * 11);

    // Caballito (Wheelie) lifts the whole front end up!
    const targetPitch = wheelieAmount * 0.42;
    this.barPivot.rotation.x += (targetPitch - this.barPivot.rotation.x) * Math.min(1, dt * 10);
    this.barPivot.position.y = vibration + wheelieAmount * 0.11;
    this.barPivot.position.z = wheelieAmount * 0.08;

    // Live analog needle calculations
    const speedRatio = Math.min(1.12, speedKmh / Math.max(120, maxSpeedKmh));
    const rpmSaw = ((speedRatio * 4.8) % 1) * 0.65 + speedRatio * 0.35;
    const speedAngle = 2.15 - speedRatio * 4.3;
    const rpmAngle = 2.15 - Math.min(1.08, rpmSaw) * 4.3;

    this.milanNeedle.rotation.z = speedAngle;
    this.horseSpeedNeedle.rotation.z = speedAngle;
    this.horseRpmNeedle.rotation.z = rpmAngle;
    this.sbrTachNeedle.rotation.z = rpmAngle;

    // Update R1 shift light bar color (flashes red near redline or turbo!)
    if (this.activeBikeId === 'r1fajardo') {
      const shiftMat = this.shiftLightMesh.material as THREE.MeshBasicMaterial;
      if (turboActive || speedRatio > 0.92) {
        const flash = Math.floor(shakeTime * 16) % 2 === 0;
        shiftMat.color.setHex(flash ? 0xff1e42 : 0x00f5d4);
      } else if (speedRatio > 0.7) {
        shiftMat.color.setHex(0xfacc15);
      } else {
        shiftMat.color.setHex(0x00f5d4);
      }
    }

    // Update digital dashboard screen for SBR 200, KLR 650, or R1
    if (this.activeBikeId === 'sbr200' || this.activeBikeId === 'klr650' || this.activeBikeId === 'r1fajardo') {
      this.drawDigitalDashboard(speedKmh, maxSpeedKmh, turboActive, performance.now());
    }

    // Turbo LED glow
    const glowMat = this.turboGlowLeft.material as THREE.MeshBasicMaterial;
    const targetOpacity = turboActive ? 0.95 : 0.0;
    glowMat.opacity += (targetOpacity - glowMat.opacity) * Math.min(1, dt * 14);
  }

  private drawDigitalDashboard(
    speedKmh: number,
    maxSpeedKmh: number,
    turboActive: boolean,
    nowMs: number
  ): void {
    if (nowMs - this.lastDashDraw < 70) return;
    this.lastDashDraw = nowMs;

    const ctx = this.dashCtx;
    const w = this.dashCanvas.width;
    const h = this.dashCanvas.height;
    const ratio = Math.min(1, speedKmh / Math.max(120, maxSpeedKmh));
    const gear = Math.min(6, Math.max(1, Math.floor(ratio * 5.6) + 1));

    if (this.activeBikeId === 'sbr200') {
      // Backlit electric cyan sport LCD
      ctx.fillStyle = '#072a3b';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 5;
      ctx.strokeRect(4, 4, w - 8, h - 8);

      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`SBR 200`, 16, 30);
      ctx.textAlign = 'right';
      ctx.fillText(`M:${gear}`, w - 16, 30);

      ctx.fillStyle = turboActive ? '#fde047' : '#e0f2fe';
      ctx.font = '900 66px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(Math.round(speedKmh)), w / 2, 102);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('KM/H', w / 2, 130);
    } else if (this.activeBikeId === 'klr650') {
      // Rugged Amber Enduro / Rally Tower LCD
      ctx.fillStyle = '#291b06';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, w - 8, h - 8);

      // Top compass bar
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(12, 12, w - 24, 24);
      ctx.fillStyle = '#1c1103';
      ctx.font = '900 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('N · EL ÁVILA · KLR650', w / 2, 30);

      // Speed + Gear
      ctx.fillStyle = '#fde68a';
      ctx.font = '900 58px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(String(Math.round(speedKmh)).padStart(3, '0'), 18, 100);

      ctx.fillStyle = '#fb923c';
      ctx.font = '900 36px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`G${gear}`, w - 18, 96);

      // Segmented RPM bar at bottom
      const segs = 12;
      const lit = Math.round(ratio * segs);
      for (let i = 0; i < segs; i++) {
        ctx.fillStyle = i < lit ? (i > 9 ? '#ef4444' : '#f59e0b') : '#4a3210';
        ctx.fillRect(14 + i * 19, 114, 14, 18);
      }
    } else {
      // Yamaha R1 Fajardo: Full-color MotoGP TFT Race Display!
      ctx.fillStyle = '#090912';
      ctx.fillRect(0, 0, w, h);

      // Sweeping RGB RPM bar across the top
      const segs = 16;
      const lit = Math.round(ratio * segs);
      for (let i = 0; i < segs; i++) {
        const col = i < 9 ? '#00f5d4' : i < 13 ? '#facc15' : '#ff1e42';
        ctx.fillStyle = i < lit ? col : '#1e2030';
        const barH = 14 + i * 1.2;
        ctx.fillRect(10 + i * 15, 36 - barH, 11, barH);
      }

      // Giant center speed + Gear box on right
      ctx.fillStyle = turboActive ? '#00f5d4' : '#ffffff';
      ctx.font = '900 68px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(String(Math.round(speedKmh)), 16, 110);

      ctx.fillStyle = '#7b2cbf';
      ctx.fillRect(184, 52, 58, 66);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 46px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(gear), 213, 100);

      // Mode footer
      ctx.fillStyle = turboActive ? '#ff1e42' : '#94a3b8';
      ctx.font = '900 15px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(turboActive ? '🔥 NITRO ACTIVO' : 'R1 TRACK · KM/H', 16, 134);
    }

    this.dashTex.needsUpdate = true;
  }

  public drawPhoneScreen(state: PhoneScreenState, nowMs: number): void {
    if (nowMs - this.lastPhoneDraw < 85) return;
    this.lastPhoneDraw = nowMs;

    const ctx = this.phoneCtx;
    const w = this.phoneCanvas.width;
    const h = this.phoneCanvas.height;

    ctx.fillStyle = '#0e131f';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = state.alertColor ?? '#128c7e';
    ctx.fillRect(0, 0, w, 54);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillText(`MOTO-APP ${state.weatherIcon ?? '4G'}`, 14, 34);
    ctx.textAlign = 'right';
    ctx.fillText(state.clockText ?? '18:15', w - 14, 34);
    ctx.textAlign = 'left';

    ctx.font = 'bold 42px Arial, sans-serif';
    ctx.fillText(state.cargoEmoji, 16, 114);

    ctx.fillStyle = '#ffd166';
    ctx.font = '900 26px Arial, sans-serif';
    ctx.fillText(state.destination.slice(0, 12), 74, 96);

    ctx.fillStyle = '#9fb3c8';
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillText(`${Math.max(0, Math.round(state.remainingMeters))} m`, 74, 124);

    ctx.fillStyle = '#1b2438';
    ctx.fillRect(16, 144, w - 32, 92);
    ctx.strokeStyle = '#00f5d4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w / 2, 224);
    ctx.lineTo(w / 2, 160);
    ctx.stroke();

    ctx.fillStyle = '#ff595e';
    ctx.beginPath();
    ctx.moveTo(w / 2, 154);
    ctx.lineTo(w / 2 - 12, 174);
    ctx.lineTo(w / 2 + 12, 174);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = state.timeRemaining < 10 && state.timeRemaining > 0 ? '#ff4d4d' : '#ffffff';
    ctx.font = '900 34px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      state.timeRemaining > 0 ? `${state.timeRemaining.toFixed(1)}s` : 'LISTO',
      w / 2,
      284
    );

    ctx.fillStyle = '#1f2d42';
    ctx.fillRect(14, 304, w - 28, 78);
    ctx.fillStyle = '#7bf1a8';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('💬 MENSAJE:', 24, 326);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 17px Arial, sans-serif';
    const text = state.chatLine;
    ctx.fillText(text.slice(0, 22), 24, 350);
    if (text.length > 22) {
      ctx.fillText(text.slice(22, 44), 24, 372);
    }

    this.phoneTex.needsUpdate = true;
  }
}
