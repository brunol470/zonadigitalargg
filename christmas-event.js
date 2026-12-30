/**
 * ==========================================================================
 * EVENTO TEMPORAL: NAVIDAD ZONA DIGITALARG (christmas-event.js)
 * ==========================================================================
 * 100% modular y reversible:
 * - Para apagarlo manualmente: cambiá `enabled: false`.
 * - Se apaga automáticamente después de `endDate` (pasadas las fiestas).
 * - Para quitarlo definitivamente: eliminá las 2 líneas de importación en index.html.
 * ==========================================================================
 */
(function initZonaDigitalChristmasEvent() {
    'use strict';

    const CHRISTMAS_EVENT_CONFIG = {
        enabled: true,
        // Fecha automática de fin por defecto si no hay ajuste guardado en /admin
        endDate: '2027-01-07T23:59:59-03:00',
        // Duración de la animación de bienvenida (ms)
        introDurationMs: 4200,
        // Intervalo entre vuelos de Papá Noel por toda la pantalla (ms)
        flybyIntervalMs: 18000
    };
    window.CHRISTMAS_EVENT_CONFIG = CHRISTMAS_EVENT_CONFIG;

    function getConfiguredEventTheme() {
        if (window.ZD_SITE_SETTINGS && typeof window.ZD_SITE_SETTINGS.eventTheme === 'string') {
            return window.ZD_SITE_SETTINGS.eventTheme;
        }
        try {
            const raw = localStorage.getItem('zd_site_settings');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed.eventTheme === 'string') return parsed.eventTheme;
            }
        } catch (_) {}
        if (!CHRISTMAS_EVENT_CONFIG.enabled) return 'none';
        const endTime = new Date(CHRISTMAS_EVENT_CONFIG.endDate).getTime();
        if (!Number.isNaN(endTime) && Date.now() > endTime) return 'none';
        return 'christmas';
    }

    let activeEventTheme = getConfiguredEventTheme();
    let flybyTimerId = null;
    let ambientAnimFrameId = null;
    let ambientBootedForTheme = null;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let effectsPaused = false;
    try {
        effectsPaused = localStorage.getItem('zd_xmas_paused') === '1';
    } catch (_) {}

    // SVG completo con amplio viewBox (-16 -18 396 154) para que NUNCA se corte ni un píxel
    const SANTA_SLEIGH_SVG = `
        <svg viewBox="-16 -18 396 154" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="sleighRed" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#FF3B4D"/>
                    <stop offset="55%" stop-color="#DC2626"/>
                    <stop offset="100%" stop-color="#991B1B"/>
                </linearGradient>
                <linearGradient id="sleighGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#FEF08A"/>
                    <stop offset="50%" stop-color="#FACC15"/>
                    <stop offset="100%" stop-color="#D97706"/>
                </linearGradient>
                <linearGradient id="reindeerCoat" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#C88D5E"/>
                    <stop offset="100%" stop-color="#7C4A26"/>
                </linearGradient>
                <radialGradient id="magicAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#FFE55C" stop-opacity="0.95"/>
                    <stop offset="100%" stop-color="#FFE55C" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <!-- Estela mágica dorada detrás del trineo -->
            <path d="M 4 82 Q 40 74 74 80" stroke="url(#sleighGold)" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.72" stroke-dasharray="4 6"/>
            <circle cx="14" cy="76" r="3.2" fill="#FEF08A" opacity="0.95"/>
            <circle cx="32" cy="84" r="2.4" fill="#FFE500" opacity="0.85"/>
            <circle cx="48" cy="72" r="2.8" fill="#FFFFFF" opacity="0.9"/>

            <!-- Riendas doradas -->
            <path d="M 148 56 Q 190 66 230 58 Q 268 52 308 48" stroke="#FDE047" stroke-width="1.7" fill="none" opacity="0.92"/>
            <path d="M 148 64 Q 194 74 234 65 Q 272 60 306 54" stroke="#F59E0B" stroke-width="1.3" fill="none" opacity="0.78"/>

            <!-- Bolsa de regalos en el trineo -->
            <path d="M 52 54 C 46 38 62 24 80 30 C 92 34 94 48 88 60 Z" fill="#B91C1C" stroke="#FDE047" stroke-width="1.5"/>
            <rect x="57" y="24" width="14" height="13" rx="2" fill="#10B981" transform="rotate(-12 64 30)"/>
            <line x1="64" y1="24" x2="64" y2="37" stroke="#FEF08A" stroke-width="2.2" transform="rotate(-12 64 30)"/>
            <rect x="70" y="22" width="12" height="12" rx="2" fill="#3B82F6" transform="rotate(10 76 28)"/>
            <line x1="76" y1="22" x2="76" y2="34" stroke="#FFE500" stroke-width="2.2" transform="rotate(10 76 28)"/>

            <!-- Papá Noel -->
            <g transform="translate(88, 18)">
                <path d="M 10 44 C 8 24 20 18 32 22 C 42 26 42 40 38 48 Z" fill="url(#sleighRed)"/>
                <rect x="11" y="36" width="28" height="4.8" rx="2" fill="#111827"/>
                <rect x="23" y="35.5" width="6.8" height="5.8" rx="1" fill="#FACC15"/>
                <path d="M 32 28 Q 44 16 51 11" stroke="#DC2626" stroke-width="7.2" stroke-linecap="round" fill="none"/>
                <circle cx="52" cy="10" r="4.2" fill="#FFFFFF"/>
                <circle cx="24" cy="15" r="8.8" fill="#FDE1C6"/>
                <path d="M 17 16 C 16 27 24 32 32 27 C 35 23 34 17 31 16 C 28 19 21 19 17 16 Z" fill="#FFFFFF"/>
                <circle cx="27.5" cy="13.5" r="1.3" fill="#1F2937"/>
                <circle cx="29.5" cy="16" r="1.7" fill="#FB7185" opacity="0.7"/>
                <path d="M 15 11 C 16 0 28 -2 33 6 C 28 7 22 9 15 11 Z" fill="#DC2626"/>
                <path d="M 15 10 Q 8 7 6 12" stroke="#DC2626" stroke-width="4.6" stroke-linecap="round" fill="none"/>
                <circle cx="5.5" cy="12.5" r="3.6" fill="#FFFFFF"/>
                <rect x="14" y="8.5" width="19" height="4.6" rx="2.3" fill="#FFFFFF"/>
            </g>

            <!-- Trineo clásico rojo y dorado -->
            <path d="M 42 54 C 46 44 58 46 66 56 L 138 56 C 148 56 154 44 162 46 C 168 48 164 62 152 68 L 138 78 L 58 78 C 46 78 38 66 42 54 Z"
                  fill="url(#sleighRed)" stroke="url(#sleighGold)" stroke-width="2.8"/>
            <path d="M 56 64 Q 98 72 146 61" stroke="url(#sleighGold)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <path d="M 44 93 L 154 93 C 166 93 174 85 172 75 C 170 70 164 71 163 76"
                  stroke="url(#sleighGold)" stroke-width="4.2" stroke-linecap="round" fill="none"/>
            <line x1="70" y1="78" x2="66" y2="93" stroke="url(#sleighGold)" stroke-width="3.2"/>
            <line x1="126" y1="78" x2="128" y2="93" stroke="url(#sleighGold)" stroke-width="3.2"/>

            <!-- Reno 1 -->
            <g transform="translate(202, 34)">
                <path d="M 14 34 L 4 49 M 20 34 L 16 51 M 42 32 L 52 46 M 36 33 L 44 50" stroke="#7C4A26" stroke-width="3.8" stroke-linecap="round"/>
                <ellipse cx="28" cy="28" rx="19" ry="10.5" fill="url(#reindeerCoat)"/>
                <ellipse cx="8" cy="24" rx="4" ry="2.6" fill="#FDE68A"/>
                <path d="M 40 24 L 50 10 L 62 13 L 58 21 L 47 28 Z" fill="url(#reindeerCoat)"/>
                <path d="M 40 21 L 48 26" stroke="#EF4444" stroke-width="3.6" stroke-linecap="round"/>
                <circle cx="48" cy="27" r="2.7" fill="#FFE500"/>
                <path d="M 50 10 L 46 0 M 48 4 L 42 3 M 53 10 L 56 -1 M 54 4 L 60 2" stroke="#D6B28D" stroke-width="2.1" stroke-linecap="round" fill="none"/>
                <circle cx="55" cy="14" r="1.4" fill="#111827"/>
            </g>

            <!-- Reno 2 (Rodolfo) -->
            <g transform="translate(278, 24)">
                <path d="M 14 36 L 2 50 M 20 36 L 15 53 M 43 34 L 56 46 M 37 35 L 47 52" stroke="#7C4A26" stroke-width="4" stroke-linecap="round"/>
                <ellipse cx="29" cy="29" rx="20" ry="11" fill="url(#reindeerCoat)"/>
                <ellipse cx="8" cy="25" rx="4" ry="2.6" fill="#FDE68A"/>
                <path d="M 42 24 L 52 9 L 66 13 L 61 22 L 49 29 Z" fill="url(#reindeerCoat)"/>
                <path d="M 42 21 L 50 27" stroke="#10B981" stroke-width="3.8" stroke-linecap="round"/>
                <circle cx="50" cy="28" r="2.9" fill="#FFE500"/>
                <path d="M 52 9 L 47 -2 M 49 3 L 43 2 M 56 9 L 59 -2 M 57 3 L 63 1" stroke="#E7C9A9" stroke-width="2.2" stroke-linecap="round" fill="none"/>
                <circle cx="57" cy="14" r="1.5" fill="#111827"/>
                <circle class="xmas-rudolph-nose" cx="66.5" cy="15.5" r="4.5" fill="#FF1E38"/>
                <circle cx="66.5" cy="15.5" r="10" fill="url(#magicAura)" opacity="0.58"/>
            </g>
        </svg>
    `;

    // Gorrito SVG de Papá Noel para el logo ZD
    const SANTA_HAT_SVG = `
        <svg viewBox="0 0 40 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M 6 24 C 9 9 23 3 34 14 C 28 16 19 20 6 24 Z" fill="#DC2626" stroke="#991B1B" stroke-width="1"/>
            <path d="M 30 12 Q 37 15 36 21" stroke="#DC2626" stroke-width="4.5" stroke-linecap="round" fill="none"/>
            <circle cx="35.5" cy="22" r="4.2" fill="#FFFFFF"/>
            <rect x="3" y="21" width="26" height="6.5" rx="3.2" fill="#FFFFFF"/>
        </svg>
    `;

    // Adorno colgante de rama de pino + esferas navideñas para esquinas
    const CORNER_ORNAMENT_SVG = `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Rama de pino verde -->
            <path d="M 0 6 Q 38 14 78 4 Q 56 26 24 44 Q 10 26 0 6 Z" fill="#15803D"/>
            <path d="M 0 18 Q 32 30 62 24 Q 36 46 8 60 Z" fill="#166534"/>
            <!-- Bayas rojas de muérdago -->
            <circle cx="24" cy="20" r="4" fill="#EF4444"/>
            <circle cx="32" cy="24" r="3.6" fill="#DC2626"/>
            <circle cx="26" cy="28" r="3.4" fill="#F87171"/>
            <!-- Hilos dorados -->
            <line x1="48" y1="16" x2="48" y2="54" stroke="#FDE047" stroke-width="1.4"/>
            <line x1="22" y1="36" x2="22" y2="74" stroke="#FDE047" stroke-width="1.2"/>
            <!-- Esfera roja brillante -->
            <rect x="44" y="51" width="8" height="4" rx="1" fill="#FACC15"/>
            <circle cx="48" cy="68" r="14" fill="#DC2626" stroke="#FDE047" stroke-width="1.2"/>
            <circle cx="43" cy="63" r="4" fill="#FCA5A5" opacity="0.55"/>
            <path d="M 35 68 Q 48 74 61 68" stroke="#FDE047" stroke-width="1.6" fill="none" opacity="0.8"/>
            <!-- Esfera dorada -->
            <rect x="19" y="71" width="6" height="3.5" rx="1" fill="#FEF08A"/>
            <circle cx="22" cy="84" r="10.5" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.1"/>
            <circle cx="18.5" cy="80.5" r="3" fill="#FEF9C3" opacity="0.7"/>
        </svg>
    `;

    // Árbol navideño iluminado + regalos (para bienvenida y pie de página)
    const CHRISTMAS_TREE_SVG = `
        <svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="53" y="88" width="14" height="16" rx="2" fill="#78350F"/>
            <polygon points="60,12 28,54 92,54" fill="#15803D"/>
            <polygon points="60,30 22,74 98,74" fill="#166534"/>
            <polygon points="60,48 16,92 104,92" fill="#14532D"/>
            <!-- Estrella dorada en la punta -->
            <polygon points="60,2 63,9 71,9 65,14 67,21 60,17 53,21 55,14 49,9 57,9" fill="#FFE500"/>
            <!-- Esferas de colores -->
            <circle cx="52" cy="44" r="4" fill="#EF4444"/>
            <circle cx="69" cy="48" r="3.6" fill="#FFE500"/>
            <circle cx="44" cy="66" r="4.2" fill="#38BDF8"/>
            <circle cx="62" cy="64" r="4.4" fill="#EF4444"/>
            <circle cx="77" cy="68" r="3.8" fill="#FFE500"/>
            <circle cx="38" cy="83" r="4.2" fill="#FFE500"/>
            <circle cx="58" cy="84" r="4.5" fill="#34D399"/>
            <circle cx="79" cy="84" r="4.2" fill="#EF4444"/>
            <!-- Cajitas de regalo en la base -->
            <rect x="16" y="88" width="22" height="16" rx="2" fill="#DC2626"/>
            <line x1="27" y1="88" x2="27" y2="104" stroke="#FFE500" stroke-width="3"/>
            <line x1="16" y1="96" x2="38" y2="96" stroke="#FFE500" stroke-width="2.5"/>
            <rect x="84" y="90" width="20" height="14" rx="2" fill="#2563EB"/>
            <line x1="94" y1="90" x2="94" y2="104" stroke="#FDE047" stroke-width="2.8"/>
        </svg>
    `;

    // Partículas mágicas compartidas con el canvas de nieve (para estela del trineo en toda la pantalla)
    const ambientSparkles = [];

    function spawnAmbientSparkles(x, y, dirSign) {
        for (let k = 0; k < 3; k++) {
            ambientSparkles.push({
                x: x + (Math.random() - 0.5) * 14,
                y: y + (Math.random() - 0.5) * 14,
                vx: -dirSign * (Math.random() * 1.4 + 0.4),
                vy: Math.random() * 1.0 - 0.3,
                size: Math.random() * 2.8 + 1.1,
                life: 1,
                decay: Math.random() * 0.028 + 0.02,
                color: Math.random() > 0.35 ? '255, 229, 80' : '255, 255, 255'
            });
        }
    }

    function teardownAllSeasonalElements() {
        document.body.classList.remove('xmas-theme-active', 'ny-theme-active', 'xmas-effects-paused');
        if (flybyTimerId) { clearInterval(flybyTimerId); flybyTimerId = null; }
        if (ambientAnimFrameId) { cancelAnimationFrame(ambientAnimFrameId); ambientAnimFrameId = null; }
        [
            '#christmasSnowCanvas',
            '.xmas-garland',
            '.xmas-santa-hat',
            '.xmas-corner-ornament',
            '.xmas-hero-ribbon',
            '.xmas-footer-scene',
            '.xmas-ambient-sleigh-layer',
            '#xmasToggleBtn',
            '#xmasIntroOverlay'
        ].forEach(sel => {
            document.querySelectorAll(sel).forEach(el => el.remove());
        });
        ambientBootedForTheme = null;
    }

    // 1. Aplicar tema navideño o de Año Nuevo y montar decoraciones
    function mountChristmasDecorations() {
        const isNY = activeEventTheme === 'newyear';
        document.body.classList.toggle('xmas-theme-active', !isNY && !effectsPaused);
        document.body.classList.toggle('ny-theme-active', isNY && !effectsPaused);

        // Guirnalda de luces debajo del header
        const header = document.getElementById('header');
        if (header && !header.querySelector('.xmas-garland')) {
            const garland = document.createElement('div');
            garland.className = 'xmas-garland';
            garland.setAttribute('aria-hidden', 'true');
            const bulbCount = window.innerWidth <= 768 ? 16 : 36;
            const colors = isNY ? ['gold', 'purple', 'ice', 'gold'] : ['gold', 'red', 'green', 'ice'];
            let html = '';
            for (let i = 0; i < bulbCount; i++) {
                const c = colors[i % colors.length];
                const delay = ((i * 0.25) % 2.2).toFixed(2);
                html += `<span class="xmas-bulb xmas-bulb--${c}" style="animation-delay:${delay}s"></span>`;
            }
            garland.innerHTML = html;
            header.appendChild(garland);
        }

        // Gorrito de Papá Noel solo en modo Navidad
        const logo = document.getElementById('mainLogo');
        if (!isNY && logo && !logo.querySelector('.xmas-santa-hat')) {
            const hat = document.createElement('span');
            hat.className = 'xmas-santa-hat';
            hat.innerHTML = SANTA_HAT_SVG;
            logo.appendChild(hat);
        }

        // Ramitas con esferas solo en modo Navidad
        if (!isNY && !document.querySelector('.xmas-corner-ornament--left')) {
            const leftOrn = document.createElement('div');
            leftOrn.className = 'xmas-corner-ornament xmas-corner-ornament--left';
            leftOrn.setAttribute('aria-hidden', 'true');
            leftOrn.innerHTML = CORNER_ORNAMENT_SVG;
            document.body.appendChild(leftOrn);

            const rightOrn = document.createElement('div');
            rightOrn.className = 'xmas-corner-ornament xmas-corner-ornament--right';
            rightOrn.setAttribute('aria-hidden', 'true');
            rightOrn.innerHTML = CORNER_ORNAMENT_SVG;
            document.body.appendChild(rightOrn);
        }

        // Cinta festiva en el Hero
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && !heroContent.querySelector('.xmas-hero-ribbon')) {
            const ribbon = document.createElement('div');
            ribbon.className = 'xmas-hero-ribbon';
            ribbon.innerHTML = isNY
                ? '<span>🎆</span><span>¡Feliz Año Nuevo 2027! Especial Fiestas Zona Digitalarg</span><span>🥂</span>'
                : '<span>🎄</span><span>¡Felices Fiestas! Especial Navidad Zona Digitalarg</span><span>🎁</span>';
            heroContent.insertBefore(ribbon, heroContent.firstChild);
        }

        // Escena festiva de árboles solo en Navidad
        const footer = document.querySelector('.site-footer');
        if (!isNY && footer && !footer.querySelector('.xmas-footer-scene')) {
            const scene = document.createElement('div');
            scene.className = 'xmas-footer-scene';
            scene.setAttribute('aria-hidden', 'true');
            scene.innerHTML = CHRISTMAS_TREE_SVG + CHRISTMAS_TREE_SVG + CHRISTMAS_TREE_SVG;
            footer.insertBefore(scene, footer.firstChild);
        }
    }

    // 2. Canvas de nieve + chispas doradas del trineo ambiental (60fps)
    function startAmbientSnow() {
        if (prefersReducedMotion) return;
        let canvas = document.getElementById('christmasSnowCanvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'christmasSnowCanvas';
            canvas.setAttribute('aria-hidden', 'true');
            document.body.appendChild(canvas);
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = 0;
        let h = 0;
        let flakes = [];

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
            const targetCount = w <= 768 ? 40 : 78;
            flakes = Array.from({ length: targetCount }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2.6 + 0.9,
                vy: Math.random() * 0.9 + 0.35,
                vx: Math.random() * 0.48 - 0.24,
                alpha: Math.random() * 0.56 + 0.24,
                swayPhase: Math.random() * Math.PI * 2,
                swaySpeed: Math.random() * 0.016 + 0.008,
                tint: Math.random() > 0.82 ? '255, 236, 153' : '255, 255, 255'
            }));
        }

        resize();
        window.addEventListener('resize', resize);

        let nyBurstTick = 0;
        function spawnNewYearBurst() {
            const bx = w * (0.15 + Math.random() * 0.7);
            const by = h * (0.15 + Math.random() * 0.45);
            const palette = ['253, 224, 71', '192, 132, 252', '56, 189, 248', '255, 255, 255', '251, 146, 60'];
            const col = palette[Math.floor(Math.random() * palette.length)];
            for (let k = 0; k < 22; k++) {
                const ang = (Math.PI * 2 * k) / 22 + (Math.random() * 0.15);
                const spd = 1.2 + Math.random() * 2.4;
                ambientSparkles.push({
                    x: bx,
                    y: by,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd,
                    size: Math.random() * 2.5 + 1.2,
                    life: 1,
                    decay: 0.016 + Math.random() * 0.014,
                    color: col
                });
            }
        }

        function tick() {
            if (activeEventTheme === 'none') return;
            const isNY = activeEventTheme === 'newyear';
            if (!effectsPaused && document.visibilityState !== 'hidden') {
                ctx.clearRect(0, 0, w, h);
                // Copos de nieve (Navidad) o destellos dorados ascendentes (Año Nuevo)
                for (let i = 0; i < flakes.length; i++) {
                    const f = flakes[i];
                    f.swayPhase += f.swaySpeed;
                    if (isNY) {
                        f.y -= f.vy * 0.75;
                        f.x += Math.sin(f.swayPhase) * 0.42;
                        if (f.y < -8) { f.y = h + 8; f.x = Math.random() * w; }
                    } else {
                        f.y += f.vy;
                        f.x += f.vx + Math.sin(f.swayPhase) * 0.38;
                        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
                    }
                    if (f.x > w + 10) f.x = -10;
                    if (f.x < -10) f.x = w + 10;

                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    const tint = isNY ? (i % 3 === 0 ? '192, 132, 252' : '253, 224, 71') : f.tint;
                    ctx.fillStyle = `rgba(${tint}, ${f.alpha})`;
                    ctx.fill();
                }

                if (isNY) {
                    nyBurstTick++;
                    if (nyBurstTick % 140 === 0) spawnNewYearBurst();
                }

                // Chispas doradas / fuegos artificiales
                for (let j = ambientSparkles.length - 1; j >= 0; j--) {
                    const sp = ambientSparkles[j];
                    sp.x += sp.vx;
                    sp.y += sp.vy;
                    if (isNY) sp.vy += 0.025;
                    sp.life -= sp.decay;
                    if (sp.life <= 0) {
                        ambientSparkles.splice(j, 1);
                        continue;
                    }
                    ctx.beginPath();
                    ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${sp.color}, ${sp.life.toFixed(2)})`;
                    ctx.fill();
                }
            } else {
                ctx.clearRect(0, 0, w, h);
            }
            ambientAnimFrameId = requestAnimationFrame(tick);
        }

        ambientAnimFrameId = requestAnimationFrame(tick);
    }

    // 3. Animación de bienvenida (Navidad con Papá Noel O Año Nuevo con Fuegos Artificiales)
    function playChristmasIntro() {
        if (effectsPaused || prefersReducedMotion) return;
        const isNY = activeEventTheme === 'newyear';

        const overlay = document.createElement('div');
        overlay.className = isNY ? 'xmas-intro-overlay is-newyear' : 'xmas-intro-overlay';
        overlay.id = 'xmasIntroOverlay';
        overlay.innerHTML = isNY ? `
            <div class="xmas-intro-stars"></div>
            <canvas id="xmasIntroSparkleCanvas" aria-hidden="true"></canvas>
            <div class="xmas-intro-card">
                <div class="xmas-intro-icons">🎆 ✨ 🥂 ✨ 🎇</div>
                <div class="xmas-intro-pill">
                    <span>✨</span>
                    <span>Especial Año Nuevo 2027</span>
                    <span>✨</span>
                </div>
                <h2 class="xmas-intro-title">¡Bienvenido y Feliz Año Nuevo!</h2>
                <p class="xmas-intro-subtitle">
                    Gracias por elegir <strong>Zona Digitalarg</strong>.<br>
                    ¡Te deseamos un 2027 increíble lleno de grandes partidas! 🎆🎮
                </p>
                <button type="button" class="xmas-intro-skip" id="xmasIntroSkipBtn">
                    <span>¡Entrar!</span>
                    <i class="fa-solid fa-sparkles"></i>
                </button>
            </div>
        ` : `
            <div class="xmas-intro-stars"></div>
            <div class="xmas-intro-moon"></div>
            <div class="xmas-intro-ground" aria-hidden="true">
                ${CHRISTMAS_TREE_SVG}
                ${CHRISTMAS_TREE_SVG}
            </div>
            <canvas id="xmasIntroSparkleCanvas" aria-hidden="true"></canvas>
            <div class="xmas-sleigh-runner" id="xmasIntroSleigh">${SANTA_SLEIGH_SVG}</div>
            <div class="xmas-intro-card">
                <div class="xmas-intro-icons">🎄 ✨ 🎅 ✨ 🎁</div>
                <div class="xmas-intro-pill">
                    <span>❄️</span>
                    <span>Especial Navidad</span>
                    <span>❄️</span>
                </div>
                <h2 class="xmas-intro-title">¡Bienvenido y Felices Fiestas!</h2>
                <p class="xmas-intro-subtitle">
                    Gracias por visitar <strong>Zona Digitalarg</strong>.<br>
                    ¡Te deseamos una muy Feliz Navidad llena de alegría y diversión! 🎄🎁
                </p>
                <button type="button" class="xmas-intro-skip" id="xmasIntroSkipBtn">
                    <span>¡Entrar!</span>
                    <i class="fa-solid fa-sparkles"></i>
                </button>
            </div>
        `;
        document.body.appendChild(overlay);

        const sleighEl = document.getElementById('xmasIntroSleigh');
        const sparkleCanvas = document.getElementById('xmasIntroSparkleCanvas');
        const skipBtn = document.getElementById('xmasIntroSkipBtn');
        const sCtx = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;

        let cw = 0;
        let ch = 0;
        function sizeCanvas() {
            if (!sparkleCanvas) return;
            cw = sparkleCanvas.width = window.innerWidth;
            ch = sparkleCanvas.height = window.innerHeight;
        }
        sizeCanvas();

        const sparkles = [];
        const duration = CHRISTMAS_EVENT_CONFIG.introDurationMs;
        const startTs = performance.now();
        let closed = false;

        function closeIntro() {
            if (closed) return;
            closed = true;
            overlay.classList.add('is-fading');
            setTimeout(() => {
                if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
                // Apenas se cierra la bienvenida, lanzar el primer vuelo completo de Papá Noel por la pantalla!
                setTimeout(() => {
                    if (typeof window.launchChristmasSantaFlyby === 'function') {
                        window.launchChristmasSantaFlyby();
                    }
                }, 1400);
            }, 680);
        }

        if (skipBtn) {
            skipBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeIntro();
            });
        }
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeIntro();
        });

        function animateIntro(now) {
            if (closed) return;
            const elapsed = now - startTs;
            const p = Math.min(elapsed / duration, 1);

            const sleighW = sleighEl ? sleighEl.offsetWidth || 320 : 320;
            const sleighH = sleighEl ? sleighEl.offsetHeight || 120 : 120;
            const startX = -sleighW - 30;
            const endX = cw + 40;
            const curX = startX + (endX - startX) * p;

            // Vuelo diagonal amplio desde zona media-baja izquierda hacia la zona alta derecha (siempre entero sin cortarse!)
            const startY = ch * 0.68 - sleighH * 0.5;
            const endY = Math.max(24, ch * 0.10);
            const linearY = startY + (endY - startY) * p;
            const waveY = Math.sin(p * Math.PI * 2.2) * (cw <= 768 ? 16 : 26);
            const curY = Math.max(18, Math.min(ch - sleighH - 18, linearY + waveY));
            const tiltDeg = -10 + Math.cos(p * Math.PI * 2.2) * 5;

            if (sleighEl) {
                sleighEl.style.transform = `translate3d(${curX}px, ${curY}px, 0) rotate(${tiltDeg}deg)`;
            }

            if (sCtx && p < 0.96) {
                if (isNY) {
                    if (Math.random() < 0.14) {
                        const bx = cw * (0.12 + Math.random() * 0.76);
                        const by = ch * (0.12 + Math.random() * 0.55);
                        const cols = ['253, 224, 71', '192, 132, 252', '56, 189, 248', '255, 255, 255'];
                        const c = cols[Math.floor(Math.random() * cols.length)];
                        for (let k = 0; k < 20; k++) {
                            const ang = (Math.PI * 2 * k) / 20;
                            const spd = 1.4 + Math.random() * 2.5;
                            sparkles.push({ x: bx, y: by, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, size: Math.random() * 3 + 1.2, life: 1, decay: 0.022, color: c });
                        }
                    }
                } else {
                    const trailX = curX + sleighW * 0.14;
                    const trailY = curY + sleighH * 0.62;
                    for (let k = 0; k < 4; k++) {
                        sparkles.push({
                            x: trailX + (Math.random() - 0.5) * 18,
                            y: trailY + (Math.random() - 0.5) * 16,
                            vx: -(Math.random() * 1.6 + 0.5),
                            vy: Math.random() * 1.2 - 0.3,
                            size: Math.random() * 3.2 + 1.2,
                            life: 1,
                            decay: Math.random() * 0.024 + 0.016,
                            color: Math.random() > 0.35 ? '255, 229, 80' : '255, 255, 255'
                        });
                    }
                }

                sCtx.clearRect(0, 0, cw, ch);
                for (let i = sparkles.length - 1; i >= 0; i--) {
                    const sp = sparkles[i];
                    sp.x += sp.vx;
                    sp.y += sp.vy;
                    sp.life -= sp.decay;
                    if (sp.life <= 0) {
                        sparkles.splice(i, 1);
                        continue;
                    }
                    sCtx.beginPath();
                    sCtx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
                    sCtx.fillStyle = `rgba(${sp.color}, ${sp.life.toFixed(2)})`;
                    sCtx.fill();
                }
            }

            if (p >= 1) {
                closeIntro();
            } else {
                requestAnimationFrame(animateIntro);
            }
        }

        requestAnimationFrame(animateIntro);
    }

    // 4. Vuelos de Papá Noel por TODOS LADOS de la pantalla (diagonales, medio, abajo, izquierda↔derecha, SIN cortarse!)
    function setupAmbientSantaFlyby() {
        if (prefersReducedMotion) return;

        let layer = document.querySelector('.xmas-ambient-sleigh-layer');
        if (!layer) {
            layer = document.createElement('div');
            layer.className = 'xmas-ambient-sleigh-layer';
            layer.setAttribute('aria-hidden', 'true');
            layer.innerHTML = `<div class="xmas-ambient-sleigh" id="xmasAmbientSleigh">${SANTA_SLEIGH_SVG}</div>`;
            document.body.appendChild(layer);
        }

        const sleigh = document.getElementById('xmasAmbientSleigh');
        let flying = false;
        let routeIndex = 0;

        // 4 recorridos distintos que cubren TODA la pantalla (arriba, centro, abajo, ida y vuelta!)
        const ROUTES = [
            // 0: Abajo-izquierda -> Arriba-derecha (subida diagonal mágica)
            { dir: 1, startYFrac: 0.72, endYFrac: 0.16, amp: 34, waves: 2.0 },
            // 1: Arriba-derecha -> Abajo-izquierda (bajada diagonal volteado!)
            { dir: -1, startYFrac: 0.20, endYFrac: 0.74, amp: 30, waves: 2.2 },
            // 2: Centro-izquierda -> Centro-derecha con onda amplia por el medio
            { dir: 1, startYFrac: 0.44, endYFrac: 0.48, amp: 52, waves: 2.5 },
            // 3: Abajo-derecha -> Arriba-izquierda (cruce completo inverso!)
            { dir: -1, startYFrac: 0.70, endYFrac: 0.22, amp: 36, waves: 2.0 }
        ];

        function launchFlyby() {
            if (effectsPaused || flying || document.visibilityState === 'hidden' || !sleigh) return;
            flying = true;

            const route = ROUTES[routeIndex % ROUTES.length];
            routeIndex++;

            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const sw = sleigh.offsetWidth || 240;
            const sh = sleigh.offsetHeight || 96;

            const startX = route.dir === 1 ? -sw - 30 : vw + 30;
            const endX = route.dir === 1 ? vw + 40 : -sw - 40;
            const minSafeY = 82; // siempre debajo del header para que NUNCA se corte
            const maxSafeY = Math.max(minSafeY + 20, vh - sh - 28);
            const startY = minSafeY + (maxSafeY - minSafeY) * route.startYFrac;
            const endY = minSafeY + (maxSafeY - minSafeY) * route.endYFrac;
            const amp = vw <= 768 ? route.amp * 0.55 : route.amp;
            const dur = vw <= 768 ? 7600 : 10500;
            const t0 = performance.now();

            sleigh.style.opacity = '0.94';

            function step(now) {
                if (effectsPaused) {
                    sleigh.style.opacity = '0';
                    flying = false;
                    return;
                }
                const p = Math.min((now - t0) / dur, 1);
                const x = startX + (endX - startX) * p;
                const baseY = startY + (endY - startY) * p;
                const y = Math.max(minSafeY, Math.min(maxSafeY, baseY + Math.sin(p * Math.PI * route.waves) * amp));

                const slopeDeg = ((endY - startY) / Math.max(vw, 320)) * 28;
                const waveTilt = Math.cos(p * Math.PI * route.waves) * 5;
                const rot = route.dir === 1 ? (slopeDeg + waveTilt) : (-slopeDeg - waveTilt);

                sleigh.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${route.dir}) rotate(${rot}deg)`;

                // Estela mágica dorada siguiendo al trineo por toda la pantalla
                const trailX = route.dir === 1 ? (x + sw * 0.14) : (x + sw * 0.86);
                const trailY = y + sh * 0.62;
                spawnAmbientSparkles(trailX, trailY, route.dir);

                if (p < 1) {
                    requestAnimationFrame(step);
                } else {
                    sleigh.style.opacity = '0';
                    flying = false;
                }
            }
            requestAnimationFrame(step);
        }

        flybyTimerId = setInterval(launchFlyby, CHRISTMAS_EVENT_CONFIG.flybyIntervalMs);
        window.launchChristmasSantaFlyby = launchFlyby;
    }

    // 5. Botón discreto flotante (esquina inferior izquierda) para pausar/activar evento
    function mountToggleButton() {
        if (document.getElementById('xmasToggleBtn')) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'xmasToggleBtn';
        btn.className = 'xmas-toggle-btn';

        function syncBtnUI() {
            const isNY = activeEventTheme === 'newyear';
            document.body.classList.toggle('xmas-effects-paused', effectsPaused);
            document.body.classList.toggle('xmas-theme-active', !isNY && !effectsPaused);
            document.body.classList.toggle('ny-theme-active', isNY && !effectsPaused);
            btn.title = isNY
                ? (effectsPaused ? 'Activar modo Año Nuevo' : 'Pausar modo Año Nuevo')
                : (effectsPaused ? 'Activar modo Navidad' : 'Pausar modo Navidad');
            btn.setAttribute('aria-label', btn.title);
            btn.textContent = isNY ? (effectsPaused ? '🎆' : '✨') : (effectsPaused ? '🎄' : '❄️');
        }

        btn.addEventListener('click', () => {
            effectsPaused = !effectsPaused;
            try { localStorage.setItem('zd_xmas_paused', effectsPaused ? '1' : '0'); } catch (_) {}
            syncBtnUI();
            if (!effectsPaused && activeEventTheme === 'christmas' && typeof window.launchChristmasSantaFlyby === 'function') {
                window.launchChristmasSantaFlyby();
            }
        });

        syncBtnUI();
        document.body.appendChild(btn);
    }

    function boot(skipIntro = false) {
        if (activeEventTheme === 'none') {
            teardownAllSeasonalElements();
            return;
        }
        if (ambientBootedForTheme === activeEventTheme) return;
        teardownAllSeasonalElements();
        ambientBootedForTheme = activeEventTheme;

        mountChristmasDecorations();
        mountToggleButton();
        startAmbientSnow();
        if (activeEventTheme === 'christmas') {
            setupAmbientSantaFlyby();
        }
        if (!skipIntro) {
            playChristmasIntro();
        }
    }

    window.applySeasonalEventSetting = function applySeasonalEventSetting(newTheme) {
        const normalized = (newTheme === 'none' || newTheme === 'newyear' || newTheme === 'christmas') ? newTheme : 'christmas';
        if (normalized === activeEventTheme && (normalized === 'none' ? !document.getElementById('christmasSnowCanvas') : ambientBootedForTheme === normalized)) {
            return;
        }
        activeEventTheme = normalized;
        if (activeEventTheme === 'none') {
            teardownAllSeasonalElements();
        } else {
            boot(true);
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => boot(false));
    } else {
        boot(false);
    }
})();
