# 🏍️ MOTOTAXI: CARACAS RUSH

Juego arcade 3D en navegador ambientado en la Autopista Francisco Fajardo de Caracas, construido con **Three.js**, **TypeScript**, **Vite** y audio procedural en **Web Audio API**.

## Características
- **Vista en 3ra y 1ra persona (`C`)** con modelos 3D del piloto, sus motos, tableros únicos por moto y la carga/pasajero visible atrás.
- **5 motos comprables y tuneables en el Garaje:** desde la scooter básica **Bera Milan 150** hasta la **Empire Horse 150**, **Bera SBR 200** (tope 100 km/h en motos ≤200cc), **KLR 650 Criolla** y **Yamaha R1 Fajardo**.
- **Pinturas, luces neón inferiores y equipo del piloto** personalizables.
- **Clima y horarios dinámicos:** Día soleado con guacamayas volando, Atardecer sobre el Ávila, Noche caraqueña con faro delantero y Aguacero con física en mojado.
- **Caos caraqueño:** Busetas con luz de cruce, SUVs 4x4, otros motorizados, placas venezolanas, canal de **contravía**, huecos que saltas con caballito, alcabalas, trancas y piques callejeros.
- **Pedidos y Reputación VIP:** Chamo Apurado, Torta de Cumpleaños, Bombona de Gas, Señora Nerviosa, Empanadas Calientes (barra de calor) y Perro en Morral.
- **Radio procedural (`R`):** *Salsa Brava 99.1* y *Noche Caraqueña 104.5*.

## Controles
- `W` / `S` (o `↑` / `↓`): Acelerar / Frenar
- `A` / `D` (o `←` / `→`): Esquivar e inclinar
- `ESPACIO`: Caballito (*Wheelie*) — pasa sobre huecos y carga turbo
- `E` o `H`: Corneta (algunos conductores se apartan, otros son tercos)
- `SHIFT`: Turbo Criollo
- `C`: Cambiar cámara (3ra / 1ra persona)
- `R`: Cambiar emisora de radio
- `M` / `P`: Silenciar audio / Pausa

## Desarrollo local
```bash
npm install
npm run dev
```
