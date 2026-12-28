export type CargoType = 'chamo' | 'torta' | 'bombona' | 'senora' | 'empanadas' | 'perro';
export type TimeOfDay = 'day' | 'sunset' | 'night';
export type WeatherType = 'clear' | 'rain';
export type BikeId = 'milan150' | 'horse150' | 'sbr200' | 'klr650' | 'r1fajardo';
export type BikeStyle = 'scooter' | 'commuter' | 'sport' | 'enduro' | 'superbike';

export type PaintId = 'factory' | 'rojo' | 'azul' | 'amarillo' | 'negro' | 'tricolor';
export type NeonId = 'none' | 'cyan' | 'magenta' | 'gold' | 'lime';
export type GearId = 'clasico' | 'racing' | 'delivery' | 'cyber';

export interface CosmeticItem<T extends string> {
  id: T;
  name: string;
  price: number;
  swatch: string;
  primaryHex?: number;
  accentHex?: number;
  neonHex?: number;
  helmetHex?: number;
  vestHex?: number;
}

export const PAINT_CATALOG: CosmeticItem<PaintId>[] = [
  { id: 'factory', name: 'Original', price: 0, swatch: 'linear-gradient(135deg,#94a3b8,#475569)' },
  { id: 'rojo', name: 'Rojo Diablo', price: 85, swatch: '#dc2626', primaryHex: 0xdc2626, accentHex: 0xfef08a },
  { id: 'azul', name: 'Azul Caribe', price: 95, swatch: '#0284c7', primaryHex: 0x0284c7, accentHex: 0x38bdf8 },
  { id: 'amarillo', name: 'Amarillo Taxi', price: 110, swatch: '#eab308', primaryHex: 0xeab308, accentHex: 0x18181b },
  { id: 'negro', name: 'Negro Sigilo', price: 165, swatch: '#18181b', primaryHex: 0x18181b, accentHex: 0xef4444 },
  { id: 'tricolor', name: 'Dorado VIP', price: 260, swatch: 'linear-gradient(135deg,#facc15,#1d4ed8,#dc2626)', primaryHex: 0xf59e0b, accentHex: 0x2563eb },
];

export const NEON_CATALOG: CosmeticItem<NeonId>[] = [
  { id: 'none', name: 'Sin Neón', price: 0, swatch: '#1e293b' },
  { id: 'cyan', name: 'Neón Cian', price: 140, swatch: '#00f5d4', neonHex: 0x00f5d4 },
  { id: 'magenta', name: 'Neón Rosa', price: 165, swatch: '#f43f5e', neonHex: 0xf43f5e },
  { id: 'gold', name: 'Neón Oro', price: 195, swatch: '#facc15', neonHex: 0xfacc15 },
  { id: 'lime', name: 'Neón Tóxico', price: 195, swatch: '#84cc16', neonHex: 0x84cc16 },
];

export const GEAR_CATALOG: CosmeticItem<GearId>[] = [
  { id: 'clasico', name: 'Chaleco Clásico', price: 0, swatch: '#ffe033', helmetHex: 0x0f172a, vestHex: 0xffe033 },
  { id: 'racing', name: 'Casco Rojo Pro', price: 95, swatch: '#ef4444', helmetHex: 0xdc2626, vestHex: 0xf8fafc },
  { id: 'delivery', name: 'Estilo Yummy', price: 120, swatch: '#10b981', helmetHex: 0xf8fafc, vestHex: 0x10b981 },
  { id: 'cyber', name: 'Cyber Caracas', price: 220, swatch: '#a855f7', helmetHex: 0x7c3aed, vestHex: 0x00f5d4 },
];

export interface CosmeticsState {
  paint: PaintId;
  neon: NeonId;
  gear: GearId;
  ownedPaints: PaintId[];
  ownedNeons: NeonId[];
  ownedGears: GearId[];
}

export interface CarreritaJob {
  id: string;
  destination: string;
  cargo: CargoType;
  cargoLabel: string;
  emoji: string;
  description: string;
  distanceMeters: number;
  timeLimitSec: number;
  basePay: number;
  difficulty: 1 | 2 | 3;
  timeOfDay: TimeOfDay;
  weather: WeatherType;
  isVip?: boolean;
  isEndless?: boolean;
  // Modifiers
  steeringWeight: number;      // 1.0 normal, < 1 heavier
  nearMissBonusMult: number;   // multiplier on near-miss tip
  fragile: boolean;            // tracks integrity (torta)
  nervous: boolean;            // senora reacts to close passes
  hotFood?: boolean;           // empanadas cool down if you drive slow!
  dogJoy?: boolean;            // perro loves stunts & speed!
}

export interface UpgradeLevels {
  engine: number;    // 0..4 — top speed & acceleration
  handling: number;  // 0..4 — lean speed, grip & brakes
  exhaust: number;   // 0..4 — horn range, car dodge odds, deeper roar
  turbo: number;     // 0..4 — nitro duration, burst acceleration, charge rate
  rack: number;      // 0..4 — reduces cargo weight penalty & stabilizes fragile cargo
}

export interface BikeDef {
  id: BikeId;
  name: string;
  cc: number;
  tag: string;
  description: string;
  price: number;
  baseTopSpeedKmh: number;
  speedPerEngineLvl: number;
  maxSpeedCapKmh: number;      // Hard cap (<= 100 km/h for all <= 200cc bikes!)
  baseAccel: number;
  handlingMult: number;
  turboMult: number;
  cargoStabilityBonus: number;
  primaryColor: number;
  accentColor: number;
  swatchHex: string;
  accentHex: string;
  style: BikeStyle;
  enginePitchFactor: number;
  upgradeCostMult: number;
  tierIndex: number; // 0..4
}

export const BIKES: BikeDef[] = [
  {
    id: 'milan150',
    name: 'BERA MILAN 150',
    cc: 150,
    tag: 'SCOOTER BÁSICA',
    description: 'Tu scooter inicial. Automática, ágil en el tráfico y perfecta para arrancar.',
    price: 0,
    baseTopSpeedKmh: 72,
    speedPerEngineLvl: 5,
    maxSpeedCapKmh: 100,
    baseAccel: 13.0,
    handlingMult: 1.02,
    turboMult: 0.9,
    cargoStabilityBonus: 0.04,
    primaryColor: 0xe11d48,
    accentColor: 0xfef08a,
    swatchHex: '#e11d48',
    accentHex: '#fef08a',
    style: 'scooter',
    enginePitchFactor: 1.24,
    upgradeCostMult: 1.0,
    tierIndex: 0,
  },
  {
    id: 'horse150',
    name: 'EMPIRE HORSE 150',
    cc: 150,
    tag: 'CLÁSICA MOTOTAXI',
    description: 'Sincrónica guerrera: mejor empuje, parrilla más firme y respeto de la línea.',
    price: 220,
    baseTopSpeedKmh: 78,
    speedPerEngineLvl: 4.5,
    maxSpeedCapKmh: 100,
    baseAccel: 15.0,
    handlingMult: 1.08,
    turboMult: 1.0,
    cargoStabilityBonus: 0.08,
    primaryColor: 0x1d6bd6,
    accentColor: 0x38bdf8,
    swatchHex: '#1d6bd6',
    accentHex: '#38bdf8',
    style: 'commuter',
    enginePitchFactor: 1.0,
    upgradeCostMult: 1.25,
    tierIndex: 1,
  },
  {
    id: 'sbr200',
    name: 'BERA SBR 200',
    cc: 200,
    tag: 'REINA DE PIRUETAS',
    description: 'La 200cc más ágil de Caracas: culebreo rápido y salida explosiva hasta 100 km/h.',
    price: 580,
    baseTopSpeedKmh: 84,
    speedPerEngineLvl: 4,
    maxSpeedCapKmh: 100,
    baseAccel: 17.5,
    handlingMult: 1.18,
    turboMult: 1.12,
    cargoStabilityBonus: 0.1,
    primaryColor: 0xf2b705,
    accentColor: 0xff595e,
    swatchHex: '#f2b705',
    accentHex: '#ff595e',
    style: 'sport',
    enginePitchFactor: 1.1,
    upgradeCostMult: 1.55,
    tierIndex: 2,
  },
  {
    id: 'klr650',
    name: 'KLR 650 CRIOLLA',
    cc: 650,
    tag: '650CC DOBLE PROPÓSITO',
    description: 'Salto a alta cilindrada: rompe la barrera de los 100 km/h y domina lluvia y carga.',
    price: 1350,
    baseTopSpeedKmh: 124,
    speedPerEngineLvl: 10,
    maxSpeedCapKmh: 185,
    baseAccel: 21.5,
    handlingMult: 1.24,
    turboMult: 1.32,
    cargoStabilityBonus: 0.24,
    primaryColor: 0x2b8a3e,
    accentColor: 0x94d82d,
    swatchHex: '#2b8a3e',
    accentHex: '#94d82d',
    style: 'enduro',
    enginePitchFactor: 0.76,
    upgradeCostMult: 1.95,
    tierIndex: 3,
  },
  {
    id: 'r1fajardo',
    name: 'YAMAHA R1 FAJARDO',
    cc: 1000,
    tag: 'MISIL 1000CC',
    description: 'Superbike pura de pista. Velocidad brutal, culebreo quirúrgico y llamarada de nitro.',
    price: 2900,
    baseTopSpeedKmh: 165,
    speedPerEngineLvl: 15,
    maxSpeedCapKmh: 255,
    baseAccel: 26.5,
    handlingMult: 1.35,
    turboMult: 1.55,
    cargoStabilityBonus: 0.14,
    primaryColor: 0x7b2cbf,
    accentColor: 0x00f5d4,
    swatchHex: '#7b2cbf',
    accentHex: '#00f5d4',
    style: 'superbike',
    enginePitchFactor: 1.3,
    upgradeCostMult: 2.45,
    tierIndex: 4,
  },
];

export function getBikeById(id: BikeId): BikeDef {
  return BIKES.find((b) => b.id === id) ?? BIKES[0];
}

export function emptyUpgrades(): UpgradeLevels {
  return { engine: 0, handling: 0, exhaust: 0, turbo: 0, rack: 0 };
}

export function getEffectiveTopSpeedKmh(bike: BikeDef, upgrades: UpgradeLevels): number {
  const raw = bike.baseTopSpeedKmh + upgrades.engine * bike.speedPerEngineLvl;
  return Math.min(bike.maxSpeedCapKmh, Math.round(raw));
}

export function getBikePowerTier(bike: BikeDef, upgrades: UpgradeLevels): number {
  return bike.tierIndex + upgrades.engine * 0.35;
}

export function getReputationRank(stars: number, completedJobs: number): string {
  if (stars >= 4.8 && completedJobs >= 8) return 'JEFE DE LA LÍNEA';
  if (stars >= 4.4 && completedJobs >= 4) return 'LEYENDA DE LA FAJARDO';
  if (stars >= 4.0 && completedJobs >= 2) return 'PANA CONFIABLE';
  return 'MOTOTAXISTA NOVATO';
}

export interface SaveData {
  bank: number;
  completedJobs: number;
  bestCombo: number;
  bestEndlessMeters: number;
  reputation: number; // 3.0 .. 5.0 stars in Moto-App!
  selectedBikeId: BikeId;
  ownedBikes: BikeId[];
  bikeUpgrades: Record<BikeId, UpgradeLevels>;
  cosmetics: CosmeticsState;
}

export interface UpgradeDef {
  key: keyof UpgradeLevels;
  name: string;
  icon: string;
  shortDesc: string;
  effectText: (bike: BikeDef, level: number) => string;
  baseCosts: number[];
}

export const UPGRADE_DEFS: UpgradeDef[] = [
  {
    key: 'engine',
    name: 'Motor y Cilindrada',
    icon: '⚙️',
    shortDesc: 'Mejora la salida y velocidad punta (hasta 100 km/h en motos ≤200cc).',
    effectText: (bike, lvl) => `Vel. punta: ${getEffectiveTopSpeedKmh(bike, { ...emptyUpgrades(), engine: lvl })} km/h`,
    baseCosts: [50, 125, 260, 480],
  },
  {
    key: 'handling',
    name: 'Cauchos y Frenos',
    icon: '🛞',
    shortDesc: 'Culebreo más preciso, frenada en seco, lluvia y control sobre gasoil.',
    effectText: (bike, lvl) => `Manejo: ${Math.round((bike.handlingMult + lvl * 0.14) * 100)}%`,
    baseCosts: [45, 110, 230, 420],
  },
  {
    key: 'exhaust',
    name: 'Escape Tronador',
    icon: '📢',
    shortDesc: 'Más conductores te oyen y obedecen tu corneta en la autopista.',
    effectText: (_bike, lvl) => `Respeto corneta: ${Math.round(52 + lvl * 9)}%`,
    baseCosts: [45, 115, 240, 440],
  },
  {
    key: 'turbo',
    name: 'Turbo Criollo',
    icon: '🔥',
    shortDesc: 'Aceleración explosiva y recarga más rápida al chupar espejo.',
    effectText: (bike, lvl) => `Empuje nitro: ${Math.round((bike.turboMult + lvl * 0.18) * 100)}%`,
    baseCosts: [55, 135, 280, 520],
  },
  {
    key: 'rack',
    name: 'Parrilla Reforzada',
    icon: '📦',
    shortDesc: 'Aguanta mejor bombonas pesadas y tortas delicadas.',
    effectText: (bike, lvl) => `Estabilidad carga: +${Math.round((bike.cargoStabilityBonus + lvl * 0.16) * 100)}%`,
    baseCosts: [40, 100, 210, 390],
  },
];

export function getUpgradeCost(def: UpgradeDef, bike: BikeDef, currentLevel: number): number {
  const base = def.baseCosts[currentLevel] ?? 999;
  return Math.round((base * bike.upgradeCostMult) / 5) * 5;
}

const SAVE_KEY = 'mototaxi_caracas_rush_v4';
const PREV_SAVE_KEY = 'mototaxi_caracas_rush_v3';

function defaultBikeUpgrades(): Record<BikeId, UpgradeLevels> {
  return {
    milan150: emptyUpgrades(),
    horse150: emptyUpgrades(),
    sbr200: emptyUpgrades(),
    klr650: emptyUpgrades(),
    r1fajardo: emptyUpgrades(),
  };
}

export function defaultCosmetics(): CosmeticsState {
  return {
    paint: 'factory',
    neon: 'none',
    gear: 'clasico',
    ownedPaints: ['factory'],
    ownedNeons: ['none'],
    ownedGears: ['clasico'],
  };
}

export function defaultSave(): SaveData {
  return {
    bank: 0,
    completedJobs: 0,
    bestCombo: 1,
    bestEndlessMeters: 0,
    reputation: 3.8,
    selectedBikeId: 'milan150',
    ownedBikes: ['milan150'],
    bikeUpgrades: defaultBikeUpgrades(),
    cosmetics: defaultCosmetics(),
  };
}

function sanitizeUpgrades(raw?: Partial<UpgradeLevels>): UpgradeLevels {
  return {
    engine: clampInt(raw?.engine ?? 0, 0, 4),
    handling: clampInt(raw?.handling ?? 0, 0, 4),
    exhaust: clampInt(raw?.exhaust ?? 0, 0, 4),
    turbo: clampInt(raw?.turbo ?? 0, 0, 4),
    rack: clampInt(raw?.rack ?? 0, 0, 4),
  };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(PREV_SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const validIds = new Set<BikeId>(BIKES.map((b) => b.id));
    const owned: BikeId[] = Array.isArray(parsed.ownedBikes)
      ? parsed.ownedBikes.filter((id): id is BikeId => validIds.has(id as BikeId))
      : ['milan150'];
    if (!owned.includes('milan150')) owned.unshift('milan150');

    const selected: BikeId =
      parsed.selectedBikeId && owned.includes(parsed.selectedBikeId)
        ? parsed.selectedBikeId
        : owned[0];

    const upgradesMap = defaultBikeUpgrades();
    if (parsed.bikeUpgrades) {
      for (const bike of BIKES) {
        upgradesMap[bike.id] = sanitizeUpgrades(parsed.bikeUpgrades[bike.id]);
      }
    }

    const baseCos = defaultCosmetics();
    const cos = parsed.cosmetics
      ? {
          paint: parsed.cosmetics.paint ?? baseCos.paint,
          neon: parsed.cosmetics.neon ?? baseCos.neon,
          gear: parsed.cosmetics.gear ?? baseCos.gear,
          ownedPaints: Array.isArray(parsed.cosmetics.ownedPaints)
            ? parsed.cosmetics.ownedPaints
            : baseCos.ownedPaints,
          ownedNeons: Array.isArray(parsed.cosmetics.ownedNeons)
            ? parsed.cosmetics.ownedNeons
            : baseCos.ownedNeons,
          ownedGears: Array.isArray(parsed.cosmetics.ownedGears)
            ? parsed.cosmetics.ownedGears
            : baseCos.ownedGears,
        }
      : baseCos;

    return {
      bank: typeof parsed.bank === 'number' ? parsed.bank : 0,
      completedJobs: typeof parsed.completedJobs === 'number' ? parsed.completedJobs : 0,
      bestCombo: typeof parsed.bestCombo === 'number' ? parsed.bestCombo : 1,
      bestEndlessMeters: typeof parsed.bestEndlessMeters === 'number' ? parsed.bestEndlessMeters : 0,
      reputation:
        typeof parsed.reputation === 'number'
          ? Math.max(3.0, Math.min(5.0, parsed.reputation))
          : 3.8,
      selectedBikeId: selected,
      ownedBikes: owned,
      bikeUpgrades: upgradesMap,
      cosmetics: cos,
    };
  } catch {
    return defaultSave();
  }
}

export function persistSave(data: SaveData): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export function clampInt(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.floor(v)));
}

export interface RunSummary {
  success: boolean;
  reason: string;
  job: CarreritaJob;
  basePay: number;
  speedBonus: number;
  stuntBonus: number;
  integrityBonus: number;
  finishZoneBonus: number;
  piqueBonus: number;
  totalEarned: number;
  reputationDelta: number;
  distanceMeters: number;
  nearMisses: number;
  wheelieDodges: number;
  alcabalasDodged: number;
  crashes: number;
  maxCombo: number;
  timeRemaining: number;
  integrity: number;
}
