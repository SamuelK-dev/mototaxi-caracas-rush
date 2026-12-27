/**
 * Gyroscope / Accelerometer tilt-to-steer controller for mobile landscape & portrait.
 * Handles iOS 13+ DeviceOrientationEvent.requestPermission(), Android Chrome,
 * landscape-primary (90°) vs landscape-secondary (270°/-90°) axis flipping,
 * deadzone, smoothing, and zero-angle recentering.
 */
export class TiltController {
  private enabled = false;
  private listening = false;
  private rawAngle = 0;
  private zeroOffset = 0;
  private smoothedSteer = 0;
  private onSteerChange: (steer: number) => void;

  constructor(onSteerChange: (steer: number) => void) {
    this.onSteerChange = onSteerChange;
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public async enable(): Promise<{ ok: boolean; reason?: string }> {
    if (!this.isSupported()) {
      return { ok: false, reason: 'Tu dispositivo no soporta giroscopio.' };
    }

    // iOS 13+ requires explicit permission inside a user gesture
    const DOE = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (typeof DOE.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission();
        if (res !== 'granted') {
          return { ok: false, reason: 'Permiso de sensores denegado en iOS.' };
        }
      } catch {
        return { ok: false, reason: 'No se pudo solicitar permiso de giroscopio.' };
      }
    }

    this.enabled = true;
    this.zeroOffset = 0;
    this.smoothedSteer = 0;
    if (!this.listening) {
      window.addEventListener('deviceorientation', this.handleOrientation, true);
      this.listening = true;
    }
    return { ok: true };
  }

  public disable(): void {
    this.enabled = false;
    this.smoothedSteer = 0;
    this.onSteerChange(0);
  }

  public recenter(): void {
    this.zeroOffset = this.rawAngle;
    this.smoothedSteer = 0;
    this.onSteerChange(0);
  }

  private getScreenAngle(): number {
    if (screen.orientation && typeof screen.orientation.angle === 'number') {
      return screen.orientation.angle;
    }
    const legacy = (window as unknown as { orientation?: number }).orientation;
    return typeof legacy === 'number' ? legacy : 0;
  }

  private handleOrientation = (e: DeviceOrientationEvent): void => {
    if (!this.enabled) return;
    if (e.beta === null || e.gamma === null) return;

    const angle = this.getScreenAngle();
    let tiltDeg = 0;

    if (angle === 90) {
      // Landscape-primary (charging port on right): tilting right increases beta
      tiltDeg = e.beta;
    } else if (angle === 270 || angle === -90) {
      // Landscape-secondary (charging port on left): invert beta
      tiltDeg = -e.beta;
    } else if (angle === 180) {
      tiltDeg = -e.gamma;
    } else {
      // Portrait (0°): steering left/right uses gamma
      tiltDeg = e.gamma;
    }

    this.rawAngle = tiltDeg;
    const adjusted = tiltDeg - this.zeroOffset;

    // Deadzone of ±3.5°, full steering lock at ±22° with smooth curve
    const deadzone = 3.5;
    const maxAngle = 22.0;
    const abs = Math.abs(adjusted);
    let target = 0;

    if (abs > deadzone) {
      const norm = Math.min(1, (abs - deadzone) / (maxAngle - deadzone));
      // Slight exponential curve for precise center lane-splitting & fast wide dodges
      target = Math.sign(adjusted) * Math.pow(norm, 1.15);
    }

    // Low-pass smoothing to remove hand micro-jitters
    this.smoothedSteer = this.smoothedSteer * 0.62 + target * 0.38;
    if (Math.abs(this.smoothedSteer) < 0.015) this.smoothedSteer = 0;
    this.onSteerChange(this.smoothedSteer);
  };
}
