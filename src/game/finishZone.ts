import * as THREE from 'three';
import { ROAD_WIDTH } from './world';

/**
 * Physical 3D finish arch + glowing green delivery pad + animated waving customer
 * on the right shoulder as the player approaches 0m to the destination!
 */
export class FinishZone3D {
  private root: THREE.Group;
  private bannerCanvas: HTMLCanvasElement;
  private bannerTex: THREE.CanvasTexture;
  private customerRightArm: THREE.Mesh;
  private customerLeftArm: THREE.Mesh;
  private padMat: THREE.MeshBasicMaterial;
  private clock = 0;

  // Delivery zone target X (right side of the highway near the waving client)
  public readonly deliveryZoneMinX = 2.0;

  constructor(scene: THREE.Scene) {
    this.root = new THREE.Group();
    this.root.visible = false;

    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4, metalness: 0.5 });
    const greenNeon = new THREE.MeshBasicMaterial({ color: 0x22c55e });

    // Overhead Finish Arch spanning the highway
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 8.2, 0.65), steelMat);
      pillar.position.set(side * (ROAD_WIDTH / 2 + 0.9), 4.1, 0);
      this.root.add(pillar);

      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.72, 7.6, 0.14), greenNeon);
      strip.position.set(side * (ROAD_WIDTH / 2 + 0.9), 4.1, 0.3);
      this.root.add(strip);
    }

    // Dynamic destination banner board
    this.bannerCanvas = document.createElement('canvas');
    this.bannerCanvas.width = 512;
    this.bannerCanvas.height = 128;
    this.bannerTex = new THREE.CanvasTexture(this.bannerCanvas);
    this.bannerTex.colorSpace = THREE.SRGBColorSpace;

    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(12.5, 2.5, 0.3),
      new THREE.MeshBasicMaterial({ map: this.bannerTex })
    );
    banner.position.set(0, 7.8, 0);
    this.root.add(banner);

    // Checkered finish stripe painted across the full road
    const checkCanvas = document.createElement('canvas');
    checkCanvas.width = 256;
    checkCanvas.height = 32;
    const cctx = checkCanvas.getContext('2d')!;
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 2; y++) {
        cctx.fillStyle = (x + y) % 2 === 0 ? '#ffffff' : '#111827';
        cctx.fillRect(x * 16, y * 16, 16, 16);
      }
    }
    const checkTex = new THREE.CanvasTexture(checkCanvas);
    checkTex.colorSpace = THREE.SRGBColorSpace;
    const finishLine = new THREE.Mesh(
      new THREE.PlaneGeometry(ROAD_WIDTH, 2.2),
      new THREE.MeshBasicMaterial({ map: checkTex })
    );
    finishLine.rotation.x = -Math.PI / 2;
    finishLine.position.set(0, 0.04, 0);
    this.root.add(finishLine);

    // Glowing green BONUS DELIVERY PAD on the right lanes/hombrilla!
    this.padMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 12.0), this.padMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(5.4, 0.05, 0);
    this.root.add(pad);

    // === ANIMATED WAVING CUSTOMER waiting by the delivery pad! ===
    const customer = new THREE.Group();
    customer.position.set(ROAD_WIDTH / 2 - 0.55, 0, -0.5);
    customer.rotation.y = -0.35;

    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.75, flatShading: true });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, flatShading: true });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.7 });

    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.24), pantsMat);
    legs.position.y = 0.42;
    customer.add(legs);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.7, 0.28), shirtMat);
    torso.position.y = 1.18;
    customer.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), skinMat);
    head.position.y = 1.72;
    customer.add(head);

    const armGeo = new THREE.BoxGeometry(0.14, 0.58, 0.14);
    armGeo.translate(0, 0.25, 0);
    this.customerLeftArm = new THREE.Mesh(armGeo, shirtMat);
    this.customerLeftArm.position.set(-0.34, 1.44, 0);
    customer.add(this.customerLeftArm);

    this.customerRightArm = new THREE.Mesh(armGeo, shirtMat);
    this.customerRightArm.position.set(0.34, 1.44, 0);
    customer.add(this.customerRightArm);

    // Floating bright green diamond marker above customer!
    const marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshBasicMaterial({ color: 0x4ade80 })
    );
    marker.position.set(0, 2.8, 0);
    customer.add(marker);

    this.root.add(customer);
    scene.add(this.root);
  }

  public configure(destination: string): void {
    const ctx = this.bannerCanvas.getContext('2d')!;
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 10;
    ctx.strokeRect(6, 6, 500, 116);

    ctx.fillStyle = '#fef08a';
    ctx.font = '900 22px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏁 ZONA DE ENTREGA · FRENA A LA DERECHA 🏁', 256, 38);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 50px "Arial Black", Impact, sans-serif';
    ctx.fillText(destination, 256, 98);

    this.bannerTex.needsUpdate = true;
    this.root.visible = false;
  }

  public hide(): void {
    this.root.visible = false;
  }

  public update(remainingMeters: number, dt: number): void {
    if (remainingMeters > 260 || remainingMeters < -20) {
      this.root.visible = false;
      return;
    }

    this.root.visible = true;
    this.root.position.z = -remainingMeters;
    this.clock += dt;

    // Customer waves both arms enthusiastically!
    this.customerLeftArm.rotation.z = 2.65 + Math.sin(this.clock * 11) * 0.42;
    this.customerRightArm.rotation.z = -2.65 - Math.sin(this.clock * 11 + 0.6) * 0.42;

    // Pulsing green delivery pad
    this.padMat.opacity = 0.34 + Math.sin(this.clock * 8) * 0.14;
  }
}
