import { CarreritaJob, CargoType, TimeOfDay, WeatherType } from './types';

interface JobTemplate {
  cargo: CargoType;
  cargoLabel: string;
  emoji: string;
  description: string;
  steeringWeight: number;
  nearMissBonusMult: number;
  fragile: boolean;
  nervous: boolean;
  hotFood?: boolean;
  dogJoy?: boolean;
  isVip?: boolean;
  minJobs?: number;
  payFactor: number;
}

const TEMPLATES: JobTemplate[] = [
  {
    cargo: 'chamo',
    cargoLabel: 'Chamo Apurado',
    emoji: '🏃‍♂️',
    description: '¡Llega tarde al examen! +60% propina por chupar espejo y caballitos.',
    steeringWeight: 1.0,
    nearMissBonusMult: 1.6,
    fragile: false,
    nervous: false,
    payFactor: 1.05,
  },
  {
    cargo: 'torta',
    cargoLabel: 'Torta de Cumpleaños',
    emoji: '🎂',
    description: '¡Cero choques ni huecos sin caballito! Si llega entera, paga doble.',
    steeringWeight: 0.94,
    nearMissBonusMult: 1.15,
    fragile: true,
    nervous: false,
    payFactor: 1.35,
  },
  {
    cargo: 'bombona',
    cargoLabel: 'Bombona de Gas',
    emoji: '🧯',
    description: 'Pesa un camión y gira lento, pero el flete paga una bola.',
    steeringWeight: 0.68,
    nearMissBonusMult: 1.25,
    fragile: false,
    nervous: false,
    payFactor: 1.75,
  },
  {
    cargo: 'senora',
    cargoLabel: 'Señora Nerviosa',
    emoji: '👵',
    description: 'Se persigna si pasas muy cerca, pero da tremenda propina si llegas rápido.',
    steeringWeight: 0.96,
    nearMissBonusMult: 1.3,
    fragile: false,
    nervous: true,
    payFactor: 1.3,
  },
  // === PEDIDOS VIP DESBLOQUEABLES POR REPUTACIÓN ===
  {
    cargo: 'empanadas',
    cargoLabel: 'Empanadas Calientes',
    emoji: '🥟',
    description: '⭐ VIP: ¡Se enfrían si bajas el ritmo! Mantén gas y llega calienticas (+70% bono).',
    steeringWeight: 1.0,
    nearMissBonusMult: 1.35,
    fragile: false,
    nervous: false,
    hotFood: true,
    isVip: true,
    minJobs: 2,
    payFactor: 1.55,
  },
  {
    cargo: 'perro',
    cargoLabel: 'Perro en Morral',
    emoji: '🐶',
    description: '⭐ VIP: ¡Ama el viento y las piruetas! Caballitos y near-miss disparan su propina x2.2.',
    steeringWeight: 0.98,
    nearMissBonusMult: 2.2,
    fragile: false,
    nervous: false,
    dogJoy: true,
    isVip: true,
    minJobs: 4,
    payFactor: 1.75,
  },
];

const DESTINATIONS = [
  { name: 'CHACAÍTO', dist: 920, diff: 1 as const },
  { name: 'PLAZA VZLA', dist: 1050, diff: 1 as const },
  { name: 'ALTAMIRA', dist: 1220, diff: 2 as const },
  { name: 'LAS MERCEDES', dist: 1350, diff: 2 as const },
  { name: 'LOS CORTIJOS', dist: 1500, diff: 2 as const },
  { name: 'PETARE', dist: 1700, diff: 3 as const },
  { name: 'EL VALLE', dist: 1620, diff: 3 as const },
];

export function generateJobBoard(
  topSpeedKmh: number,
  bikeTierIndex = 0,
  completedJobs = 0,
  reputation = 3.8
): CarreritaJob[] {
  const unlocked = TEMPLATES.filter(
    (t) => !t.minJobs || completedJobs >= t.minJobs || reputation >= (t.cargo === 'perro' ? 4.4 : 4.0)
  );
  const vips = unlocked.filter((t) => t.isVip);
  const normals = unlocked.filter((t) => !t.isVip);

  // Guarantee at least 1 VIP job on the board once unlocked!
  let pickedTemplates: JobTemplate[];
  if (vips.length > 0) {
    const vipPick = vips[Math.floor(Math.random() * vips.length)];
    const rest = [...normals, ...vips.filter((v) => v !== vipPick)]
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    pickedTemplates = [vipPick, ...rest].sort(() => Math.random() - 0.5);
  } else {
    pickedTemplates = [...normals].sort(() => Math.random() - 0.5).slice(0, 3);
  }

  const pickedDests = [...DESTINATIONS].sort(() => Math.random() - 0.5).slice(0, 3);
  const timesOfDay: TimeOfDay[] = (['day', 'sunset', 'night'] as TimeOfDay[]).sort(
    () => Math.random() - 0.5
  );
  const rainIndex = Math.floor(Math.random() * 3);
  const speedScale = Math.max(0.85, topSpeedKmh / 90);
  const repBonus = 1 + Math.max(0, (reputation - 3.8) * 0.25);

  return pickedTemplates.map((tpl, i) => {
    const dest = pickedDests[i];
    const timeOfDay = timesOfDay[i];
    const weather: WeatherType =
      i === rainIndex || Math.random() < 0.3 ? 'rain' : 'clear';

    const distanceMeters = Math.round((dest.dist * speedScale) / 50) * 50;
    const targetCruiseMs = (topSpeedKmh / 3.6) * (0.76 + (dest.diff - 1) * 0.05);
    const timeLimitSec = Math.max(
      24,
      Math.round(distanceMeters / Math.max(15, targetCruiseMs) + (weather === 'rain' ? 9 : 7))
    );

    const conditionBonus =
      (timeOfDay === 'night' ? 1.18 : 1.0) * (weather === 'rain' ? 1.22 : 1.0);
    // Tighter, more rewarding economy progression
    const basePay = Math.round(
      (7 + dest.diff * 3.5 + bikeTierIndex * 4.5) * tpl.payFactor * conditionBonus * repBonus
    );

    const extraNote =
      weather === 'rain'
        ? ' 🌧️ Asfalto mojado (+25% pago).'
        : timeOfDay === 'night'
          ? ' 🌙 Tarifa nocturna (+20% pago).'
          : '';

    return {
      id: `${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
      destination: dest.name,
      cargo: tpl.cargo,
      cargoLabel: tpl.cargoLabel,
      emoji: tpl.emoji,
      description: tpl.description + extraNote,
      distanceMeters,
      timeLimitSec,
      basePay,
      difficulty: dest.diff,
      timeOfDay,
      weather,
      isVip: tpl.isVip,
      steeringWeight: tpl.steeringWeight,
      nearMissBonusMult: tpl.nearMissBonusMult,
      fragile: tpl.fragile,
      nervous: tpl.nervous,
      hotFood: tpl.hotFood,
      dogJoy: tpl.dogJoy,
    };
  });
}

export function createEndlessJob(
  timeOfDay: TimeOfDay,
  weather: WeatherType
): CarreritaJob {
  return {
    id: `endless_${Date.now()}`,
    destination: 'LA FAJARDO ∞',
    cargo: 'chamo',
    cargoLabel: 'Modo Infinito',
    emoji: '♾️',
    description: 'Sobrevive todo lo que puedas con 3 vidas. La dificultad sube cada kilómetro.',
    distanceMeters: 9999999,
    timeLimitSec: 99999,
    basePay: 0,
    difficulty: 1,
    timeOfDay,
    weather,
    isEndless: true,
    steeringWeight: 1.0,
    nearMissBonusMult: 1.0,
    fragile: false,
    nervous: false,
  };
}

export function getTimeBadge(timeOfDay: TimeOfDay): { label: string; icon: string; clock: string } {
  switch (timeOfDay) {
    case 'day':
      return { label: 'DÍA', icon: '☀️', clock: '11:20' };
    case 'sunset':
      return { label: 'ATARDECER', icon: '🌅', clock: '18:15' };
    case 'night':
      return { label: 'NOCHE', icon: '🌙', clock: '22:40' };
  }
}

export const RAIN_QUOTES = [
  '¡Qué palo de agua mano, cuidado que resbala!',
  '¡Mosca con ese asfalto jabonoso!',
  '¡Se vino el aguacero sobre el Ávila!',
];

export const PASSENGER_QUOTES: Record<
  CargoType,
  {
    start: string[];
    nearMiss: string[];
    wheelie: string[];
    crash: string[];
    win: string[];
    lose: string[];
  }
> = {
  chamo: {
    start: ['¡Dale rosca mano que cierran la puerta!', '¡Métele turbo que estoy tardísimo!'],
    nearMiss: ['¡AAAAH ESA ES MI MOTO!', '¡Uff le rozaste el retrovisor!', '¡Qué manejo tan salvaje!'],
    wheelie: ['¡MOTOPIRUETA EN LA FAJARDO!', '¡Activa el caballito chamo!'],
    crash: ['¡Epa epa, cuidado pues!', '¡Me vas a dejar el pantalón en el asfalto!'],
    win: ['¡Llegué a tiempo! Toma tu propina, eres un crack.', '¡5 estrellas en la app hermano!'],
    lose: ['Qué va chamo, ya cerraron...', 'Tardamos demasiado con esa cola.'],
  },
  torta: {
    start: ['Ojo con el merengue, lleva tres pisos...', 'Porfa no frenes de golpe que es pa’ mi mamá.'],
    nearMiss: ['¡Fino pero sin tumbar la caja!', '¡A milímetro, qué pulso!'],
    wheelie: ['¡Saltaste el hueco sin dañar la torta!', '¡Qué técnica tan criminal!'],
    crash: ['¡NOOO, SE APLASTÓ EL MERENGUE!', '¡Ay Dios mío la torta de cumpleaños!'],
    win: ['¡Llegó intacta! Te ganaste el cielo y un buen billete.', '¡Ni una vela torcida, maestro!'],
    lose: ['Ya se derritió el merengue en el camino...', 'La torta no sobrevivió la Fajardo.'],
  },
  bombona: {
    start: ['Agárrala bien atrás que esa bombona pesa.', 'Con calma en las curvas que vamos pesados.'],
    nearMiss: ['¡Pasa pegadito pero sin chocar el cilindro!', '¡Fino, abriendo trocha!'],
    wheelie: ['¡Caballito con bombona incluida, leyenda!', '¡Qué fuerza tiene esa parrilla!'],
    crash: ['¡EPA QUE LLEVAMOS GAS ATRÁS!', '¡Cuidado que nos volvemos cohete!'],
    win: ['¡Gracias vale, ahora sí hay arepas en casa!', '¡Flete pesado cumplido al pelo!'],
    lose: ['Se nos fue el día en la autopista con esta bombona.', 'Nos quedamos cortos de tiempo.'],
  },
  senora: {
    start: ['Mijo por favor despacio que yo soy nerviosa...', 'En el nombre del Padre, arranca pues.'],
    nearMiss: ['¡AY SANTO CRISTO, CASI NOS MATAS!', '¡MIJO ESE ESPEJO ME ROZÓ LA RODILLA!', '¡DIOS MÍO BÁJALE DOS!'],
    wheelie: ['¡BAJA ESA RUEDA QUE ME DA UN INFARTO!', '¡AVE MARÍA PURÍSIMA!'],
    crash: ['¡TE LO DIJE MIJO, TE LO DIJE!', '¡Ay mis vértebras!'],
    win: ['¡Qué susto pasé pero llegué rapidísimo! Dios te bendiga, toma.', '¡Bendición mijo, maneja como loco pero llega!'],
    lose: ['Tanto susto para llegar tarde...', 'Ay mijo, mejor me iba en camionetica.'],
  },
  empanadas: {
    start: ['¡Acaban de salir del aceite, dale gas pa’ que no se enfríen!', '¡Cazón y mechada calienticas, vuela!'],
    nearMiss: ['¡Así se reparte empanada en Caracas!', '¡Puro fuego, sigue volando!'],
    wheelie: ['¡Con salsa de ajo y caballito incluido!', '¡Qué flow de delivery!'],
    crash: ['¡EPA SE REGÓ LA GUASACACA!', '¡Cuidado con el bolso térmico!'],
    win: ['¡Llegaron crujientes y calienticas! 5 estrellas y propina gorda.', '¡Mejor delivery de Caracas!'],
    lose: ['Se enfriaron las empanadas en la autopista...', 'Qué lástima, llegaron frías.'],
  },
  perro: {
    start: ['¡Guau! Firulais ama el viento en la cara.', '¡Ponte los lentes Firulais que arrancamos!'],
    nearMiss: ['🐶 ¡GUAU GUAU! (Le encantó esa esquivada)', '🐶 ¡Orejas al viento, felicidad máxima!'],
    wheelie: ['🐶 ¡PERRO PIRUETERO EN LA FAJARDO!', '🐶 ¡WOOOOF! ¡Más caballito!'],
    crash: ['🐶 ¡Auuu! Cuidado que asustaste a Firulais.', '🐶 ¡Epa, suave con el perrito!'],
    win: ['¡Firulais llegó feliz moviendo la cola! Propina VIP para ti.', '¡El paseo favorito de Firulais, 5 estrellas!'],
    lose: ['Firulais se aburrió de esperar...', 'No llegamos a tiempo al parque.'],
  },
};

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
