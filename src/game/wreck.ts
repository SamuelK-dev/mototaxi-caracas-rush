import * as THREE from 'three';
import { BikeDef } from './types';
import { ROAD_MIN_X, ROAD_MAX_X } from './world';

interface SmokePuff {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
  vx: number;
  vy: number;
  vz: number;
}

/**
 * 3D Death sequence: spawns the fallen mototaxista sprawled on the asphalt,
 * his tipped-over smoking motorcycle, and a flashing ambulance that rushes in
 * and brakes right beside him!
 */
export class WreckSequence {
  private scene: THREE.Scene;
  private root: THREE.Group;
  private riderGroup: THREE.Group;
  private bikeGroup: THREE.Group;
  private ambulanceGroup: THREE.Group;
  private sirenRed!: THREE.Mesh;
  private sirenBlue!: THREE.Mesh;
  private sirenLight!: THREE.PointLight;
  private smokePuffs: SmokePuff[] = [];

  private active = false;
  private elapsed = 0;
  private riderX = 0;
  private ambulanceStartZ = -75;
  private ambulanceTargetZ = -3.8;
  private ambulanceX = 3.2;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.visible = false;

    this.riderGroup = this.buildFallenRider();
    this.bikeGroup = this.buildFallenBike(0xc92a2a, 0xf7b731);
    this.ambulanceGroup = this.buildAmbulance();

    this.root.add(this.riderGroup);
    this.root.add(this.bikeGroup);
    this.root.add(this.ambulanceGroup);
    this.scene.add(this.root);
  }

  private buildFallenRider(): THREE.Group {
    const g = new THREE.Group();

    const skinMat = new THREE.MeshLambertMaterial({ color: 0xd99b72, flatShading: true });
    const shirtMat = new THREE.MeshLambertMaterial({ color: 0xe63946, flatShading: true });
    const vestMat = new THREE.MeshLambertMaterial({ color: 0xffe033, flatShading: true }); // Mototaxista reflective vest!
    const jeansMat = new THREE.MeshLambertMaterial({ color: 0x264653, flatShading: true });
    const shoeMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc, flatShading: true });
    const helmetMat = new THREE.MeshLambertMaterial({ color: 0x1d3557, flatShading: true });
    const visorMat = new THREE.MeshBasicMaterial({ color: 0x0b0c12 });

    // Rider lying flat on his back on the asphalt (sprawled comedic starfish pose)
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.72), shirtMat);
    torso.position.set(0, 0.14, 0);
    g.add(torso);

    // Reflective yellow mototaxista chaleco stripe
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.26, 0.45), vestMat);
    vest.position.set(0, 0.145, 0.04);
    g.add(vest);

    // Head with helmet slightly tilted to the side
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), helmetMat);
    helmet.position.set(0.05, 0.21, -0.54);
    g.add(helmet);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.12), visorMat);
    visor.position.set(0.05, 0.27, -0.62);
    g.add(visor);

    // Arms sprawled out sideways
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.18), skinMat);
    leftArm.position.set(-0.56, 0.1, -0.18);
    leftArm.rotation.y = 0.42;
    g.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.18), skinMat);
    rightArm.position.set(0.58, 0.1, 0.12);
    rightArm.rotation.y = -0.35;
    g.add(rightArm);

    // Legs splayed out
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.85), jeansMat);
    leftLeg.position.set(-0.24, 0.11, 0.74);
    leftLeg.rotation.y = -0.28;
    g.add(leftLeg);

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.85), jeansMat);
    rightLeg.position.set(0.26, 0.11, 0.72);
    rightLeg.rotation.y = 0.34;
    g.add(rightLeg);

    // Sneakers
    const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.28), shoeMat);
    leftShoe.position.set(-0.4, 0.13, 1.15);
    leftShoe.rotation.y = -0.3;
    g.add(leftShoe);

    const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.28), shoeMat);
    rightShoe.position.set(0.45, 0.13, 1.12);
    rightShoe.rotation.y = 0.4;
    g.add(rightShoe);

    return g;
  }

  private buildFallenBike(primaryColor: number, accentColor: number): THREE.Group {
    const g = new THREE.Group();
    const frameMat = new THREE.MeshLambertMaterial({ color: primaryColor, flatShading: true });
    const accentMat = new THREE.MeshLambertMaterial({ color: accentColor, flatShading: true });
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x1b1d24, flatShading: true });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 1.55), frameMat);
    body.name = 'bikePrimary';
    body.position.set(0, 0.52, 0);
    g.add(body);

    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.25, 0.65), accentMat);
    tank.name = 'bikeAccent';
    tank.position.set(0, 0.82, -0.15);
    g.add(tank);

    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 6), darkMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 0.96, -0.58);
    g.add(bar);

    for (const wz of [-0.68, 0.68]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 10), darkMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(0, 0.32, wz);
      g.add(wheel);
    }

    // Tip motorcycle flat on its side!
    g.rotation.z = Math.PI / 2 - 0.12;
    g.position.set(2.1, 0.25, -1.6);
    g.rotation.y = 0.65;
    return g;
  }

  private buildAmbulance(): THREE.Group {
    const g = new THREE.Group();
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc, flatShading: true });
    const redMat = new THREE.MeshLambertMaterial({ color: 0xe11d48, flatShading: true });
    const glassMat = new THREE.MeshLambertMaterial({ color: 0x1e293b, flatShading: true });
    const wheelMat = new THREE.MeshLambertMaterial({ color: 0x111318 });

    // Main medical box
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.25, 4.4), whiteMat);
    box.position.set(0, 1.55, -0.6);
    g.add(box);

    // Front cab (ambulance drives along +Z toward the rider!)
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.65, 1.85), whiteMat);
    cab.position.set(0, 1.25, 2.45);
    g.add(cab);

    // Front windshield
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.72, 0.1), glassMat);
    windshield.position.set(0, 1.58, 3.38);
    windshield.rotation.x = -0.18;
    g.add(windshield);

    // Red stripe around the whole ambulance
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.32, 6.2), redMat);
    stripe.position.set(0, 1.05, 0.3);
    g.add(stripe);

    // Iconic Red Crosses on both sides & roof
    for (const side of [-1, 1]) {
      const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 1.0), redMat);
      crossH.position.set(side * 1.24, 1.85, -0.6);
      g.add(crossH);
      const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.0, 0.3), redMat);
      crossV.position.set(side * 1.24, 1.85, -0.6);
      g.add(crossV);
    }
    const roofH = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.32), redMat);
    roofH.position.set(0, 2.7, -0.6);
    g.add(roofH);
    const roofV = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 1.0), redMat);
    roofV.position.set(0, 2.7, -0.6);
    g.add(roofV);

    // Bright headlights
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff8c9 });
    for (const s of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.08), headMat);
      hl.position.set(s * 0.82, 0.85, 3.38);
      g.add(hl);
    }

    // Flashing Red & Blue Siren Lightbar on top of the cab!
    this.sirenRed = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.28, 0.36),
      new THREE.MeshBasicMaterial({ color: 0xff1e42 })
    );
    this.sirenRed.position.set(-0.45, 2.82, 1.25);
    g.add(this.sirenRed);

    this.sirenBlue = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.28, 0.36),
      new THREE.MeshBasicMaterial({ color: 0x2563eb })
    );
    this.sirenBlue.position.set(0.45, 2.82, 1.25);
    g.add(this.sirenBlue);

    this.sirenLight = new THREE.PointLight(0xff1e42, 14, 24);
    this.sirenLight.position.set(0, 3.4, 1.5);
    g.add(this.sirenLight);

    // Wheels
    for (const sx of [-1, 1]) {
      for (const sz of [-1.7, 2.15]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.3, 8), wheelMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(sx * 1.18, 0.44, sz);
        g.add(w);
      }
    }

    return g;
  }

  public start(playerX: number, bike: BikeDef): void {
    this.active = true;
    this.elapsed = 0;
    this.riderX = THREE.MathUtils.clamp(playerX, ROAD_MIN_X + 2.0, ROAD_MAX_X - 2.0);

    // Match fallen bike colors to player's equipped motorcycle!
    const primary = this.bikeGroup.getObjectByName('bikePrimary') as THREE.Mesh | undefined;
    const accent = this.bikeGroup.getObjectByName('bikeAccent') as THREE.Mesh | undefined;
    if (primary) (primary.material as THREE.MeshLambertMaterial).color.setHex(bike.primaryColor);
    if (accent) (accent.material as THREE.MeshLambertMaterial).color.setHex(bike.accentColor);

    // Place rider sprawled on the asphalt
    this.riderGroup.position.set(this.riderX, 0, -2.2);
    this.riderGroup.rotation.y = (Math.random() - 0.5) * 0.7;

    // Place fallen bike nearby
    const bikeSide = this.riderX > 0 ? -1 : 1;
    this.bikeGroup.position.set(this.riderX + bikeSide * 2.1, 0.22, -4.1);

    // Ambulance pulls up cleanly on the opposite side of the rider
    this.ambulanceX = THREE.MathUtils.clamp(
      this.riderX - bikeSide * 3.1,
      ROAD_MIN_X + 1.8,
      ROAD_MAX_X - 1.8
    );
    this.ambulanceStartZ = -78;
    this.ambulanceTargetZ = -5.2;
    this.ambulanceGroup.position.set(this.ambulanceX, 0, this.ambulanceStartZ);
    this.ambulanceGroup.rotation.y = bikeSide * 0.14; // slight dramatic emergency angle

    this.clearSmoke();
    this.root.visible = true;
  }

  public hide(): void {
    this.active = false;
    this.root.visible = false;
    this.clearSmoke();
  }

  private clearSmoke(): void {
    for (const p of this.smokePuffs) this.root.remove(p.mesh);
    this.smokePuffs = [];
  }

  public update(dt: number, camera: THREE.PerspectiveCamera): void {
    if (!this.active) return;
    this.elapsed += dt;

    // 1. Ambulance rushes in from -78m and brakes smoothly right beside the fallen rider!
    const arriveT = Math.min(1, this.elapsed / 2.25);
    const easeOut = 1 - Math.pow(1 - arriveT, 3);
    const ambZ = THREE.MathUtils.lerp(this.ambulanceStartZ, this.ambulanceTargetZ, easeOut);
    this.ambulanceGroup.position.z = ambZ;

    // Slight nose-dive pitch when braking hard near the end
    const brakingDip = arriveT > 0.65 && arriveT < 0.98 ? Math.sin(((arriveT - 0.65) / 0.33) * Math.PI) * 0.05 : 0;
    this.ambulanceGroup.rotation.x = brakingDip;

    // 2. Flashing alternating red/blue ambulance sirens
    const phase = Math.floor(this.elapsed * 9) % 2 === 0;
    (this.sirenRed.material as THREE.MeshBasicMaterial).color.setHex(phase ? 0xff1e42 : 0x3b0812);
    (this.sirenBlue.material as THREE.MeshBasicMaterial).color.setHex(phase ? 0x0a173d : 0x38bdf8);
    this.sirenLight.color.setHex(phase ? 0xff1e42 : 0x38bdf8);

    // 3. Rising low-poly smoke puffs from the tipped-over motorcycle
    if (Math.random() < dt * 8 && this.smokePuffs.length < 18) {
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.22 + Math.random() * 0.15, 0),
        new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.58 })
      );
      puff.position.copy(this.bikeGroup.position);
      puff.position.y += 0.35;
      this.root.add(puff);
      this.smokePuffs.push({
        mesh: puff,
        age: 0,
        maxAge: 1.5 + Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 1.4 + Math.random() * 0.7,
        vz: (Math.random() - 0.5) * 0.6,
      });
    }

    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const p = this.smokePuffs[i];
      p.age += dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      const life = p.age / p.maxAge;
      const scale = 1 + life * 2.1;
      p.mesh.scale.setScalar(scale);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.58 * (1 - life));
      if (p.age >= p.maxAge) {
        this.root.remove(p.mesh);
        this.smokePuffs.splice(i, 1);
      }
    }

    // 4. Dramatic cinematic 3rd-person camera pulling up and slowly orbiting the fallen rider & ambulance!
    const angle = 0.25 + Math.min(0.65, this.elapsed * 0.18);
    const camRadius = THREE.MathUtils.lerp(5.2, 8.6, Math.min(1, this.elapsed / 2.2));
    const camY = THREE.MathUtils.lerp(2.2, 4.4, Math.min(1, this.elapsed / 2.0));

    const targetX = this.riderX + Math.sin(angle) * camRadius * 0.65;
    const targetZ = -2.2 + Math.cos(angle) * camRadius;
    camera.position.lerp(new THREE.Vector3(targetX, camY, targetZ), Math.min(1, dt * 3.8));
    camera.fov += (60 - camera.fov) * Math.min(1, dt * 4);
    camera.updateProjectionMatrix();
    camera.lookAt(this.riderX, 0.75, -3.2);
  }
}
