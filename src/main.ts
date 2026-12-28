import { MototaxiEngine, HudSnapshot } from './game/engine';
import { TiltController } from './game/tiltControls';
import { createEndlessJob, generateJobBoard, getTimeBadge, PASSENGER_QUOTES, pickRandom } from './game/jobs';
import {
  BIKES,
  BikeId,
  CarreritaJob,
  GEAR_CATALOG,
  NEON_CATALOG,
  PAINT_CATALOG,
  TimeOfDay,
  WeatherType,
  defaultSave,
  getBikeById,
  getEffectiveTopSpeedKmh,
  getReputationRank,
  getUpgradeCost,
  loadSave,
  persistSave,
  RunSummary,
  SaveData,
  UPGRADE_DEFS,
} from './game/types';

// DOM references
const gameCanvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const fxCanvas = document.getElementById('fx-canvas') as HTMLCanvasElement;
const damageFlash = document.getElementById('damage-flash') as HTMLDivElement;
const hornRing = document.getElementById('horn-ring') as HTMLDivElement;

const hudEl = document.getElementById('hud') as HTMLDivElement;
const hudCargoBadge = document.getElementById('hud-cargo-badge') as HTMLDivElement;
const hudDest = document.getElementById('hud-destination') as HTMLDivElement;
const hudProgressFill = document.getElementById('hud-progress-fill') as HTMLDivElement;
const hudDistance = document.getElementById('hud-distance') as HTMLSpanElement;
const hudIntegrityWrap = document.getElementById('hud-integrity-wrap') as HTMLSpanElement;
const hudIntegrity = document.getElementById('hud-integrity') as HTMLSpanElement;
const hudCargoWidget = document.getElementById('hud-cargo-widget') as HTMLDivElement;
const hudCargoAvatar = document.getElementById('hud-cargo-avatar') as HTMLDivElement;
const hudCargoName = document.getElementById('hud-cargo-name') as HTMLDivElement;
const hudCargoState = document.getElementById('hud-cargo-state') as HTMLDivElement;
const hudCargoMeterLabel = document.getElementById('hud-cargo-meter-label') as HTMLSpanElement;
const hudCargoMeterFill = document.getElementById('hud-cargo-meter-fill') as HTMLDivElement;
const hudCargoMeterVal = document.getElementById('hud-cargo-meter-val') as HTMLElement;
const hudTimerCard = document.getElementById('hud-timer-card') as HTMLDivElement;
const hudTimerLabel = document.getElementById('hud-timer-label') as HTMLDivElement;
const hudTimer = document.getElementById('hud-timer') as HTMLDivElement;
const hudLives = document.getElementById('hud-lives') as HTMLDivElement;
const hudRunMoney = document.getElementById('hud-run-money') as HTMLDivElement;
const hudCombo = document.getElementById('hud-combo') as HTMLDivElement;
const hudRadioPill = document.getElementById('hud-radio-pill') as HTMLDivElement;
const piqueBanner = document.getElementById('pique-banner') as HTMLDivElement;
const piqueStatus = document.getElementById('pique-status') as HTMLElement;
const piqueDist = document.getElementById('pique-dist') as HTMLSpanElement;
const hudTurboFill = document.getElementById('hud-turbo-fill') as HTMLDivElement;
const hudHornFill = document.getElementById('hud-horn-fill') as HTMLDivElement;
const hudSpeed = document.getElementById('hud-speed') as HTMLDivElement;
const hudWheelieBadge = document.getElementById('hud-wheelie-badge') as HTMLDivElement;
const hudContraviaBadge = document.getElementById('hud-contravia-badge') as HTMLDivElement;
const hudSkidBadge = document.getElementById('hud-skid-badge') as HTMLDivElement;
const wreckBanner = document.getElementById('wreck-banner') as HTMLDivElement;
const chatterBox = document.getElementById('chatter-box') as HTMLDivElement;
const chatterSpeaker = document.getElementById('chatter-speaker') as HTMLSpanElement;
const chatterText = document.getElementById('chatter-text') as HTMLSpanElement;
const eventFeed = document.getElementById('event-feed') as HTMLDivElement;

const menuOverlay = document.getElementById('menu-overlay') as HTMLDivElement;
const menuReputation = document.getElementById('menu-reputation') as HTMLDivElement;
const menuBank = document.getElementById('menu-bank') as HTMLSpanElement;
const menuBikeName = document.getElementById('menu-bike-name') as HTMLSpanElement;
const dispatchVipHint = document.getElementById('dispatch-vip-hint') as HTMLSpanElement;
const jobsGrid = document.getElementById('jobs-grid') as HTMLDivElement;
const endlessRecordEl = document.getElementById('endless-record') as HTMLDivElement;
const endlessClimateSel = document.getElementById('endless-climate') as HTMLSelectElement;
const btnStartEndless = document.getElementById('btn-start-endless') as HTMLButtonElement;
const bikesGrid = document.getElementById('bikes-grid') as HTMLDivElement;
const garageOwnedCount = document.getElementById('garage-owned-count') as HTMLSpanElement;
const garageTallerTitle = document.getElementById('garage-taller-title') as HTMLDivElement;
const garageLockNote = document.getElementById('garage-lock-note') as HTMLSpanElement;
const tallerGrid = document.getElementById('taller-grid') as HTMLDivElement;
const cosmeticsWrap = document.getElementById('cosmetics-wrap') as HTMLDivElement;
const btnReroll = document.getElementById('btn-reroll') as HTMLButtonElement;
const btnResetSave = document.getElementById('btn-reset-save') as HTMLButtonElement;
const btnMuteMenu = document.getElementById('btn-mute-menu') as HTMLButtonElement;

const resultOverlay = document.getElementById('result-overlay') as HTMLDivElement;
const resultBadge = document.getElementById('result-badge') as HTMLDivElement;
const resultTitle = document.getElementById('result-title') as HTMLHeadingElement;
const resultQuote = document.getElementById('result-quote') as HTMLParagraphElement;
const resultBreakdown = document.getElementById('result-breakdown') as HTMLDivElement;
const resultTotalAmount = document.getElementById('result-total-amount') as HTMLElement;
const btnNextJob = document.getElementById('btn-next-job') as HTMLButtonElement;
const btnGoTaller = document.getElementById('btn-go-taller') as HTMLButtonElement;

const pauseOverlay = document.getElementById('pause-overlay') as HTMLDivElement;
const btnResume = document.getElementById('btn-resume') as HTMLButtonElement;
const btnAbort = document.getElementById('btn-abort') as HTMLButtonElement;
const rotateOverlay = document.getElementById('rotate-overlay') as HTMLDivElement;
const btnDismissRotate = document.getElementById('btn-dismiss-rotate') as HTMLButtonElement;
const touchControlsEl = document.getElementById('touch-controls') as HTMLDivElement;
const btnMenuTilt = document.getElementById('btn-menu-tilt') as HTMLButtonElement;
const btnHudTilt = document.getElementById('t-tilt-toggle') as HTMLButtonElement;
const btnAutoGas = document.getElementById('t-autogas') as HTMLButtonElement;
const tiltDot = document.getElementById('tilt-dot') as HTMLDivElement;

let save: SaveData = loadSave();
let inspectedBikeId: BikeId = save.selectedBikeId;
let currentJobs: CarreritaJob[] = generateJobBoard(
  getCurrentTopSpeed(),
  getCurrentTierIdx(),
  save.completedJobs,
  save.reputation
);
let chatterTimeout = 0;

function getCurrentTopSpeed(): number {
  const bike = getBikeById(save.selectedBikeId);
  return getEffectiveTopSpeedKmh(bike, save.bikeUpgrades[bike.id]);
}

function getCurrentTierIdx(): number {
  return getBikeById(save.selectedBikeId).tierIndex;
}

function refreshJobs(): void {
  currentJobs = generateJobBoard(
    getCurrentTopSpeed(),
    getCurrentTierIdx(),
    save.completedJobs,
    save.reputation
  );
}

const engine = new MototaxiEngine(gameCanvas, fxCanvas, {
  onHudUpdate: renderHud,
  onEventPopup: pushEventPopup,
  onChatter: showChatter,
  onDamageFlash: triggerDamageFlash,
  onHornPulse: triggerHornRing,
  onWreckStart: () => {
    hudEl.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
    wreckBanner.classList.remove('hidden');
  },
  onRunFinished: handleRunFinished,
  onPauseToggle: (paused) => {
    pauseOverlay.classList.toggle('hidden', !paused);
  },
});

engine.setBikeLoadout(
  getBikeById(save.selectedBikeId),
  save.bikeUpgrades[save.selectedBikeId],
  save.cosmetics
);

function renderHud(s: HudSnapshot): void {
  hudCargoBadge.textContent = s.cargoBadge;
  hudDest.textContent = s.destination;
  hudProgressFill.style.width = `${(s.progressRatio * 100).toFixed(1)}%`;
  hudDistance.textContent = s.isEndless
    ? `Faltan ${s.remainingMeters} m pa’ hito`
    : `${s.remainingMeters.toLocaleString()} m`;

  hudIntegrityWrap.classList.toggle('hidden', !s.showIntegrity);
  if (s.showIntegrity) {
    hudIntegrity.textContent = `${s.integrity}%`;
    hudIntegrityWrap.style.color = s.integrity < 45 ? '#ff4d6d' : '#fde047';
  }

  // Update permanent Passenger / Cargo Live Status Widget
  const cs = s.cargoStatus;
  hudCargoWidget.className = `hud-card hud-cargo-widget mood-${cs.mood}`;
  hudCargoAvatar.textContent = cs.avatar;
  hudCargoName.textContent = cs.name;
  hudCargoState.textContent = cs.stateText;
  hudCargoMeterLabel.textContent = cs.meterLabel;
  hudCargoMeterFill.style.width = `${cs.meterPct}%`;
  hudCargoMeterVal.textContent = `${cs.meterPct}%`;

  if (s.isEndless) {
    hudTimerLabel.textContent = `DISTANCIA · NVL ${s.endlessLevel}`;
    hudTimer.textContent = `${s.distanceCovered.toLocaleString()}m`;
    hudTimerCard.classList.toggle('urgent', s.lives === 1);
  } else {
    hudTimerLabel.textContent = 'TIEMPO';
    hudTimer.textContent = s.timeRemaining.toFixed(1);
    hudTimerCard.classList.toggle('urgent', s.timeRemaining < 10 || s.lives === 1);
  }

  hudLives.textContent = '❤️'.repeat(s.lives) + '🖤'.repeat(Math.max(0, s.maxLives - s.lives));
  hudLives.classList.toggle('low-lives', s.lives === 1);

  hudRunMoney.textContent = `$${s.earnedSoFar.toFixed(2)}`;
  hudCombo.textContent = `x${s.combo.toFixed(1)}`;
  hudCombo.classList.toggle('hot', s.combo >= 2.5);
  hudRadioPill.innerHTML = `${s.radioLabel} <kbd>R</kbd>`;

  piqueBanner.classList.toggle('hidden', !s.pique.active);
  if (s.pique.active) {
    piqueStatus.textContent = s.pique.winning ? '🏆 ¡VAS GANANDO!' : '💨 ¡METE GAS, TE PASA!';
    piqueStatus.style.color = s.pique.winning ? '#4ade80' : '#fb923c';
    piqueDist.textContent = `${s.pique.remainingMeters} m`;
  }

  hudTurboFill.style.width = `${(s.turboRatio * 100).toFixed(1)}%`;
  hudHornFill.style.width = `${(s.hornReadyRatio * 100).toFixed(1)}%`;

  hudSpeed.textContent = String(s.speedKmh);
  hudSpeed.classList.toggle('turbo-speed', s.isTurbo);
  hudWheelieBadge.classList.toggle('hidden', !s.isWheelie);
  hudContraviaBadge.classList.toggle('hidden', !s.inContravia);
  hudSkidBadge.classList.toggle('hidden', !s.isSkidding);
}

function pushEventPopup(text: string, color: string): void {
  const pill = document.createElement('div');
  pill.className = 'event-pill';
  pill.style.borderColor = color;
  pill.style.color = color;
  pill.textContent = text;
  eventFeed.appendChild(pill);

  // Keep feed snappy
  while (eventFeed.children.length > 4) {
    eventFeed.removeChild(eventFeed.firstChild!);
  }
  window.setTimeout(() => {
    pill.remove();
  }, 1450);
}

function showChatter(speaker: string, line: string): void {
  chatterSpeaker.textContent = speaker;
  chatterText.textContent = `"${line}"`;
  chatterBox.classList.remove('hidden');
  window.clearTimeout(chatterTimeout);
  chatterTimeout = window.setTimeout(() => {
    chatterBox.classList.add('hidden');
  }, 3100);
}

function triggerDamageFlash(): void {
  damageFlash.classList.remove('active');
  void damageFlash.offsetWidth;
  damageFlash.classList.add('active');
}

function triggerHornRing(): void {
  hornRing.classList.remove('active');
  void hornRing.offsetWidth;
  hornRing.classList.add('active');
}

function handleRunFinished(summary: RunSummary): void {
  hudEl.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  wreckBanner.classList.add('hidden');

  const isEndless = Boolean(summary.job.isEndless);
  save.bank = Math.round((save.bank + summary.totalEarned) * 100) / 100;
  if (!isEndless && summary.success) save.completedJobs++;
  if (summary.maxCombo > save.bestCombo) save.bestCombo = summary.maxCombo;

  let newEndlessRecord = false;
  if (isEndless && summary.distanceMeters > save.bestEndlessMeters) {
    save.bestEndlessMeters = summary.distanceMeters;
    newEndlessRecord = true;
  }

  save.reputation = Math.round(
    Math.max(3.0, Math.min(5.0, save.reputation + summary.reputationDelta)) * 100
  ) / 100;
  persistSave(save);

  resultBadge.textContent = summary.reason;
  resultBadge.className = `result-badge ${summary.success ? 'win' : 'fail'}`;
  resultTitle.textContent = isEndless
    ? newEndlessRecord
      ? '🏆 ¡NUEVO RÉCORD INFINITO!'
      : 'FIN DEL RECORRIDO INFINITO'
    : summary.success
      ? `LLEGASTE A ${summary.job.destination}`
      : `NO LLEGASTE A ${summary.job.destination}`;

  if (isEndless) {
    resultQuote.textContent = newEndlessRecord
      ? `"¡${summary.distanceMeters.toLocaleString()} metros en la Fajardo! ¡Nuevo récord personal!"`
      : `"Récord personal actual: ${save.bestEndlessMeters.toLocaleString()} m"`;
  } else {
    const quotePool = summary.success
      ? PASSENGER_QUOTES[summary.job.cargo].win
      : PASSENGER_QUOTES[summary.job.cargo].lose;
    resultQuote.textContent = `"${pickRandom(quotePool)}"`;
  }

  const rows: [string, string][] = [
    [isEndless ? 'Bonos por hitos (c/500m)' : 'Tarifa de carrerita', `$${summary.basePay.toFixed(2)}`],
  ];
  if (!isEndless) {
    rows.push(['Bono de rapidez', `+$${summary.speedBonus.toFixed(2)}`]);
  }
  rows.push([`Chupar espejo (${summary.nearMisses}) & piruetas`, `+$${summary.stuntBonus.toFixed(2)}`]);
  if (summary.integrityBonus > 0) {
    rows.push(['Bono VIP / entrega impecable', `+$${summary.integrityBonus.toFixed(2)}`]);
  }
  if (summary.finishZoneBonus > 0) {
    rows.push(['🎯 Frenada en zona de entrega', `+$${summary.finishZoneBonus.toFixed(2)}`]);
  }
  if (summary.piqueBonus > 0) {
    rows.push(['🏆 Pique callejero ganado', `+$${summary.piqueBonus.toFixed(2)}`]);
  }
  const repSign = summary.reputationDelta >= 0 ? '+' : '';
  rows.push(['⭐ Reputación en Moto-App', `${save.reputation.toFixed(2)} (${repSign}${summary.reputationDelta.toFixed(2)})`]);
  rows.push(['Choques sufridos', `${summary.crashes} / 3`]);
  rows.push(['Combo máximo / Huecos en caballito', `x${summary.maxCombo.toFixed(1)} · ${summary.wheelieDodges}`]);

  resultBreakdown.innerHTML = rows
    .map(([k, v]) => `<div class="bd-row"><span>${k}</span><strong>${v}</strong></div>`)
    .join('');

  resultTotalAmount.textContent = `+$${summary.totalEarned.toFixed(2)}`;
  resultOverlay.classList.remove('hidden');

  // Refresh board for the next ride
  refreshJobs();
  renderMenuState();
}

function launchJob(job: CarreritaJob): void {
  const activeBike = getBikeById(save.selectedBikeId);
  const activeUpgrades = save.bikeUpgrades[activeBike.id];
  inspectedBikeId = activeBike.id;

  menuOverlay.classList.add('hidden');
  resultOverlay.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  wreckBanner.classList.add('hidden');
  eventFeed.innerHTML = '';
  hudEl.classList.remove('hidden');
  engine.startJob(job, activeBike, activeUpgrades, save.cosmetics);
}

function renderMenuState(): void {
  const equippedBike = getBikeById(save.selectedBikeId);
  const inspectedBike = getBikeById(inspectedBikeId);
  const inspectedOwned = save.ownedBikes.includes(inspectedBike.id);
  const inspectedUpgrades = save.bikeUpgrades[inspectedBike.id];

  const rank = getReputationRank(save.reputation, save.completedJobs);
  menuReputation.textContent = `⭐ ${save.reputation.toFixed(1)} · ${rank}`;
  menuBank.textContent = `$${save.bank.toFixed(2)}`;
  menuBikeName.textContent = equippedBike.name;
  endlessRecordEl.textContent = `🏆 Récord personal: ${save.bestEndlessMeters.toLocaleString()} m`;
  btnMuteMenu.textContent = engine.audio.isMuted() ? '🔇' : '🔊';

  if (save.completedJobs < 2 && save.reputation < 4.0) {
    dispatchVipHint.textContent = `Completa ${2 - save.completedJobs} carreritas más para desbloquear pedidos VIP (🥟 Empanadas y 🐶 Perro en Morral):`;
  } else if (save.completedJobs < 4 && save.reputation < 4.4) {
    dispatchVipHint.textContent = `⭐ ¡Empanadas VIP desbloqueadas! Sube a 4.4⭐ o completa ${Math.max(1, 4 - save.completedJobs)} más para 🐶 Perro en Morral:`;
  } else {
    dispatchVipHint.textContent = `⭐ ¡Todos los pedidos VIP activos! Reputación alta aumenta las tarifas:`;
  }

  // Render Carreritas Dispatch Cards
  jobsGrid.innerHTML = '';
  for (const job of currentJobs) {
    const card = document.createElement('div');
    card.className = `job-card ${job.isVip ? 'vip-job' : ''}`;
    const stars = '★'.repeat(job.difficulty) + '☆'.repeat(3 - job.difficulty);
    const timeMeta = getTimeBadge(job.timeOfDay);
    const rainChip = job.weather === 'rain' ? '<span class="cond-chip rain">🌧️ LLUVIA</span>' : '';
    const vipChip = job.isVip ? '<span class="cond-chip vip">⭐ VIP</span>' : '';

    card.innerHTML = `
      <div class="job-conditions">
        ${vipChip}
        <span class="cond-chip ${job.timeOfDay}">${timeMeta.icon} ${timeMeta.label} · ${timeMeta.clock}</span>
        ${rainChip}
      </div>
      <div class="job-top">
        <span class="job-emoji">${job.emoji}</span>
        <div class="job-meta">
          <div class="job-dest">${job.destination}</div>
          <div class="job-cargo">${job.cargoLabel}</div>
        </div>
        <div class="job-pay">$${job.basePay}</div>
      </div>
      <p class="job-desc">${job.description}</p>
      <div class="job-stats">
        <span>📏 ${(job.distanceMeters / 1000).toFixed(2)} km</span>
        <span>⏱️ ${job.timeLimitSec}s</span>
        <span class="job-diff">${stars}</span>
      </div>
      <button class="btn-accept">🏍️ ¡ACEPTAR CARRERITA!</button>
    `;

    card.querySelector('.btn-accept')!.addEventListener('click', () => launchJob(job));
    jobsGrid.appendChild(card);
  }

  // Render Garaje Showroom (5 bikes)
  garageOwnedCount.textContent = `${save.ownedBikes.length} / ${BIKES.length} MOTOS`;
  bikesGrid.innerHTML = '';

  for (const bike of BIKES) {
    const owned = save.ownedBikes.includes(bike.id);
    const equipped = save.selectedBikeId === bike.id;
    const inspecting = inspectedBikeId === bike.id;
    const upg = save.bikeUpgrades[bike.id];
    const effSpeed = getEffectiveTopSpeedKmh(bike, upg);
    const speedPct = Math.min(100, Math.round((effSpeed / 255) * 100));
    const handlingPct = Math.min(100, Math.round(((bike.handlingMult + upg.handling * 0.14) / 2.0) * 100));
    const turboPct = Math.min(100, Math.round(((bike.turboMult + upg.turbo * 0.18) / 2.3) * 100));
    const totalUpgrades = upg.engine + upg.handling + upg.exhaust + upg.turbo + upg.rack;
    const canAfford = !owned && save.bank >= bike.price;

    const card = document.createElement('div');
    card.className = `bike-card ${inspecting ? 'inspecting' : ''} ${equipped ? 'equipped' : ''} ${!owned ? 'locked' : ''}`;

    let actionBtnHtml = '';
    if (equipped) {
      actionBtnHtml = `<button class="btn-bike-action equipped" disabled>✅ EQUIPADA</button>`;
    } else if (owned) {
      actionBtnHtml = `<button class="btn-bike-action equip">🏍️ USAR MOTO</button>`;
    } else {
      actionBtnHtml = `<button class="btn-bike-action buy" ${!canAfford ? 'disabled' : ''}>💰 COMPRAR · $${bike.price}</button>`;
    }

    card.innerHTML = `
      <div class="bike-stripe" style="background: linear-gradient(90deg, ${bike.swatchHex}, ${bike.accentHex});"></div>
      <div class="bike-card-head">
        <div>
          <div class="bike-tag">${bike.tag}</div>
          <div class="bike-name">${bike.name}</div>
        </div>
        <span class="bike-status-pill ${equipped ? 'eq' : owned ? 'own' : 'lck'}">
          ${equipped ? 'EN USO' : owned ? `TUNE ${totalUpgrades}/20` : `$${bike.price}`}
        </span>
      </div>
      <p class="bike-desc">${bike.description}</p>
      <div class="bike-bars">
        <div class="bbar-row"><span>VEL</span><div class="bbar"><i style="width:${speedPct}%"></i></div><b>${effSpeed}</b></div>
        <div class="bbar-row"><span>MAN</span><div class="bbar"><i style="width:${handlingPct}%"></i></div></div>
        <div class="bbar-row"><span>TUR</span><div class="bbar"><i style="width:${turboPct}%"></i></div></div>
      </div>
      ${actionBtnHtml}
    `;

    // Clicking anywhere on the card previews that bike live in 3D & opens its upgrades below
    card.addEventListener('click', (ev) => {
      if ((ev.target as HTMLElement).closest('button')) return;
      inspectedBikeId = bike.id;
      engine.setBikeLoadout(bike, save.bikeUpgrades[bike.id], save.cosmetics);
      renderMenuState();
    });

    const actionBtn = card.querySelector('.btn-bike-action') as HTMLButtonElement;
    if (!owned) {
      actionBtn.addEventListener('click', () => {
        if (save.bank < bike.price) return;
        engine.audio.unlock();
        engine.audio.playResult(true);
        save.bank = Math.round((save.bank - bike.price) * 100) / 100;
        save.ownedBikes.push(bike.id);
        save.selectedBikeId = bike.id;
        inspectedBikeId = bike.id;
        persistSave(save);
        engine.setBikeLoadout(bike, save.bikeUpgrades[bike.id], save.cosmetics);
        refreshJobs();
        renderMenuState();
      });
    } else if (!equipped) {
      actionBtn.addEventListener('click', () => {
        engine.audio.unlock();
        engine.audio.playStuntBonus();
        save.selectedBikeId = bike.id;
        inspectedBikeId = bike.id;
        persistSave(save);
        engine.setBikeLoadout(bike, save.bikeUpgrades[bike.id], save.cosmetics);
        refreshJobs();
        renderMenuState();
      });
    }

    bikesGrid.appendChild(card);
  }

  // Render Taller Criollo for the inspected bike
  garageTallerTitle.textContent = `🔧 MEJORAS PARA: ${inspectedBike.name}`;
  garageLockNote.classList.toggle('hidden', inspectedOwned);

  tallerGrid.innerHTML = '';
  for (const def of UPGRADE_DEFS) {
    const lvl = inspectedUpgrades[def.key];
    const maxed = lvl >= def.baseCosts.length;
    const cost = maxed ? 0 : getUpgradeCost(def, inspectedBike, lvl);
    const canAfford = inspectedOwned && !maxed && save.bank >= cost;

    const pips = Array.from({ length: def.baseCosts.length }, (_, idx) =>
      `<span class="pip ${idx < lvl ? 'filled' : ''}"></span>`
    ).join('');

    const item = document.createElement('div');
    item.className = `taller-card ${!inspectedOwned ? 'locked-taller' : ''}`;
    item.innerHTML = `
      <div class="taller-head">
        <span class="taller-icon">${def.icon}</span>
        <div>
          <div class="taller-name">${def.name}</div>
          <div class="taller-effect">${def.effectText(inspectedBike, lvl)}</div>
        </div>
      </div>
      <p class="taller-desc">${def.shortDesc}</p>
      <div class="taller-bottom">
        <div class="pips">${pips}</div>
        <button class="btn-buy ${maxed ? 'maxed' : ''}" ${!canAfford ? 'disabled' : ''}>
          ${!inspectedOwned ? 'BLOQUEADA' : maxed ? 'AL MÁXIMO' : `MEJORAR · $${cost}`}
        </button>
      </div>
    `;

    const buyBtn = item.querySelector('.btn-buy') as HTMLButtonElement;
    if (inspectedOwned && !maxed) {
      buyBtn.addEventListener('click', () => {
        if (save.bank < cost) return;
        engine.audio.unlock();
        engine.audio.playStuntBonus();
        save.bank = Math.round((save.bank - cost) * 100) / 100;
        save.bikeUpgrades[inspectedBike.id][def.key] = lvl + 1;
        persistSave(save);
        if (inspectedBike.id === save.selectedBikeId) {
          engine.setBikeLoadout(inspectedBike, save.bikeUpgrades[inspectedBike.id], save.cosmetics);
          if (def.key === 'engine') {
            refreshJobs();
          }
        }
        renderMenuState();
      });
    }

    tallerGrid.appendChild(item);
  }

  // Render Aesthetics & Rider Cosmetics (Paint, Neon Underglow, Helmet/Vest)
  renderCosmeticsSection();
}

function renderCosmeticsSection(): void {
  cosmeticsWrap.innerHTML = '';

  const buildRow = <T extends string>(
    title: string,
    items: { id: T; name: string; price: number; swatch: string }[],
    activeId: T,
    ownedIds: T[],
    onSelect: (id: T, price: number, owned: boolean) => void
  ) => {
    const group = document.createElement('div');
    group.className = 'cos-group';
    group.innerHTML = `<div class="cos-title">${title}</div><div class="cos-row"></div>`;
    const row = group.querySelector('.cos-row') as HTMLDivElement;

    for (const item of items) {
      const owned = ownedIds.includes(item.id);
      const active = activeId === item.id;
      const canBuy = !owned && save.bank >= item.price;

      const btn = document.createElement('button');
      btn.className = `cos-chip ${active ? 'active' : ''} ${!owned && !canBuy ? 'cant-buy' : ''}`;
      btn.disabled = !owned && !canBuy;
      btn.innerHTML = `
        <span class="cos-dot" style="background:${item.swatch}"></span>
        <span>${item.name}</span>
        <strong>${active ? '✓' : owned ? 'USAR' : `$${item.price}`}</strong>
      `;
      btn.addEventListener('click', () => onSelect(item.id, item.price, owned));
      row.appendChild(btn);
    }
    cosmeticsWrap.appendChild(group);
  };

  const applyAndRefresh = () => {
    persistSave(save);
    const b = getBikeById(inspectedBikeId);
    engine.setBikeLoadout(b, save.bikeUpgrades[b.id], save.cosmetics);
    renderMenuState();
  };

  buildRow('🎨 Pintura', PAINT_CATALOG, save.cosmetics.paint, save.cosmetics.ownedPaints, (id, price, owned) => {
    engine.audio.unlock();
    if (!owned) {
      if (save.bank < price) return;
      save.bank = Math.round((save.bank - price) * 100) / 100;
      save.cosmetics.ownedPaints.push(id);
    }
    save.cosmetics.paint = id;
    engine.audio.playStuntBonus();
    applyAndRefresh();
  });

  buildRow('✨ Neón Inferior', NEON_CATALOG, save.cosmetics.neon, save.cosmetics.ownedNeons, (id, price, owned) => {
    engine.audio.unlock();
    if (!owned) {
      if (save.bank < price) return;
      save.bank = Math.round((save.bank - price) * 100) / 100;
      save.cosmetics.ownedNeons.push(id);
    }
    save.cosmetics.neon = id;
    engine.audio.playStuntBonus();
    applyAndRefresh();
  });

  buildRow('🪖 Casco y Chaleco', GEAR_CATALOG, save.cosmetics.gear, save.cosmetics.ownedGears, (id, price, owned) => {
    engine.audio.unlock();
    if (!owned) {
      if (save.bank < price) return;
      save.bank = Math.round((save.bank - price) * 100) / 100;
      save.cosmetics.ownedGears.push(id);
    }
    save.cosmetics.gear = id;
    engine.audio.playStuntBonus();
    applyAndRefresh();
  });
}

// Tabs switching
function switchTab(tabName: string): void {
  document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });
  // When returning to dispatch tab, ensure live 3D preview matches the equipped bike
  if (tabName === 'dispatch') {
    inspectedBikeId = save.selectedBikeId;
    const eq = getBikeById(save.selectedBikeId);
    engine.setBikeLoadout(eq, save.bikeUpgrades[eq.id], save.cosmetics);
  }
}

document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')!));
});

btnReroll.addEventListener('click', () => {
  refreshJobs();
  renderMenuState();
});

btnStartEndless.addEventListener('click', () => {
  const val = endlessClimateSel.value;
  let timeOfDay: TimeOfDay = 'sunset';
  let weather: WeatherType = 'clear';
  if (val === 'random') {
    const times: TimeOfDay[] = ['day', 'sunset', 'night'];
    timeOfDay = times[Math.floor(Math.random() * times.length)];
    weather = Math.random() < 0.38 ? 'rain' : 'clear';
  } else {
    const [t, w] = val.split('_');
    timeOfDay = t as TimeOfDay;
    weather = w as WeatherType;
  }
  launchJob(createEndlessJob(timeOfDay, weather));
});

btnMuteMenu.addEventListener('click', () => {
  engine.audio.unlock();
  engine.audio.toggleMute();
  renderMenuState();
});

btnResetSave.addEventListener('click', () => {
  if (!window.confirm('¿Reiniciar tu plata, reputación, motos compradas y cosméticos?')) return;
  save = defaultSave();
  inspectedBikeId = save.selectedBikeId;
  persistSave(save);
  const starter = getBikeById(save.selectedBikeId);
  engine.setBikeLoadout(starter, save.bikeUpgrades[starter.id], save.cosmetics);
  refreshJobs();
  renderMenuState();
});

btnNextJob.addEventListener('click', () => {
  resultOverlay.classList.add('hidden');
  engine.returnToMenu();
  switchTab('dispatch');
  menuOverlay.classList.remove('hidden');
});

btnGoTaller.addEventListener('click', () => {
  resultOverlay.classList.add('hidden');
  engine.returnToMenu();
  inspectedBikeId = save.selectedBikeId;
  switchTab('garage');
  renderMenuState();
  menuOverlay.classList.remove('hidden');
});

btnResume.addEventListener('click', () => engine.setPaused(false));

btnAbort.addEventListener('click', () => {
  pauseOverlay.classList.add('hidden');
  hudEl.classList.add('hidden');
  engine.returnToMenu();
  renderMenuState();
  menuOverlay.classList.remove('hidden');
});

// ===== MOBILE / TOUCH LANDSCAPE SUPPORT =====
const isTouchDevice =
  'ontouchstart' in window ||
  navigator.maxTouchPoints > 0 ||
  window.matchMedia('(pointer: coarse)').matches;

if (isTouchDevice) {
  document.body.classList.add('is-touch');
}

let rotateDismissed = false;
function checkOrientationPrompt(): void {
  if (!isTouchDevice || rotateDismissed) {
    rotateOverlay.classList.add('hidden');
    return;
  }
  const isPortrait = window.innerHeight > window.innerWidth * 1.05;
  rotateOverlay.classList.toggle('hidden', !isPortrait);
}

btnDismissRotate.addEventListener('click', () => {
  rotateDismissed = true;
  rotateOverlay.classList.add('hidden');
});

window.addEventListener('resize', checkOrientationPrompt);
window.addEventListener('orientationchange', checkOrientationPrompt);
checkOrientationPrompt();

// Prevent context menu & pinch/double-tap interference on touch controls
touchControlsEl.addEventListener('contextmenu', (e) => e.preventDefault());

// Multi-touch hold buttons (Steer Left/Right, Gas, Brake, Caballito, Turbo)
const activeTouchKeys = new Set<string>();
document.querySelectorAll<HTMLButtonElement>('#touch-controls [data-hold]').forEach((btn) => {
  const code = btn.getAttribute('data-hold')!;

  const press = (e: PointerEvent) => {
    e.preventDefault();
    engine.audio.unlock();
    try {
      btn.setPointerCapture(e.pointerId);
    } catch {
      // ignore capture errors on synthetic events
    }
    btn.classList.add('pressed');
    activeTouchKeys.add(code);
    engine.setVirtualKey(code, true);
  };

  const release = (e: PointerEvent) => {
    e.preventDefault();
    btn.classList.remove('pressed');
    activeTouchKeys.delete(code);
    engine.setVirtualKey(code, false);
  };

  btn.addEventListener('pointerdown', press);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);
  btn.addEventListener('lostpointercapture', release);
});

// Tap action buttons (Horn, Camera, Radio, Pause)
const bindTap = (id: string, fn: () => void) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.classList.add('pressed');
    fn();
  });
  const clear = () => el.classList.remove('pressed');
  el.addEventListener('pointerup', clear);
  el.addEventListener('pointercancel', clear);
};

bindTap('t-horn-btn', () => engine.pressHorn());
bindTap('t-horn-tilt', () => engine.pressHorn());
bindTap('t-cam', () => engine.toggleCamera());
bindTap('t-radio', () => engine.cycleRadio());
bindTap('t-pause', () => engine.setPaused(true));

// ===== GYROSCOPE / TILT-TO-STEER & AUTO-GAS =====
const tiltController = new TiltController((steer) => {
  engine.setAnalogSteer(steer);
  // Move live indicator dot (-1..+1 -> 8%..92%)
  const pct = 50 + steer * 42;
  tiltDot.style.left = `${pct.toFixed(1)}%`;
});

function syncMobileModeUI(): void {
  const on = tiltController.isEnabled();
  document.body.classList.toggle('tilt-mode', on);
  btnMenuTilt.textContent = on ? '📱 Giroscopio: ON' : '📱 Giroscopio: OFF';
  btnMenuTilt.classList.toggle('active-toggle', on);
  btnHudTilt.classList.toggle('active-toggle', on);
  btnHudTilt.innerHTML = on ? '📱<small>ON</small>' : '📱<small>GIRO</small>';

  const ag = engine.isAutoGas();
  btnAutoGas.classList.toggle('active-toggle', ag);
  btnAutoGas.innerHTML = ag ? '🔄<small>AUTO ON</small>' : '🔄<small>AUTO</small>';
}

async function toggleTiltMode(): Promise<void> {
  engine.audio.unlock();
  if (tiltController.isEnabled()) {
    tiltController.disable();
    syncMobileModeUI();
    pushEventPopup('🎮 DIRECCIÓN POR BOTONES', '#e2e8f0');
    return;
  }

  const res = await tiltController.enable();
  if (!res.ok) {
    pushEventPopup(`⚠️ ${res.reason ?? 'Giroscopio no disponible'}`, '#fb923c');
    window.alert(res.reason ?? 'No se pudo activar el giroscopio en este navegador.');
    return;
  }

  // Turning on Tilt Mode also enables Auto-Gas by default (toggleable with AUTO button!)
  engine.setAutoGas(true);
  syncMobileModeUI();
  pushEventPopup('📱 ¡GIROSCOPIO + AUTO-GAS ACTIVADOS!', '#00f5d4');
}

btnMenuTilt.addEventListener('click', () => {
  void toggleTiltMode();
});

btnHudTilt.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  void toggleTiltMode();
});

bindTap('t-recenter', () => {
  tiltController.recenter();
  pushEventPopup('⚖️ GIROSCOPIO CALIBRADO', '#38bdf8');
});

bindTap('t-autogas', () => {
  const next = !engine.isAutoGas();
  engine.setAutoGas(next);
  syncMobileModeUI();
  pushEventPopup(next ? '⚡ AUTO-GAS ACTIVADO' : '⚡ AUTO-GAS APAGADO', '#4ade80');
});

syncMobileModeUI();

// Release any held touch keys if browser loses focus
window.addEventListener('blur', () => {
  for (const code of activeTouchKeys) {
    engine.setVirtualKey(code, false);
  }
  activeTouchKeys.clear();
  document.querySelectorAll('#touch-controls .pressed').forEach((el) => el.classList.remove('pressed'));
});

// Initial render
renderMenuState();
