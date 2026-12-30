/**
 * ==========================================================================
 * ZONA DIGITALARG - FUNCIONES COMERCIALES Y UX (store-features.js)
 * ==========================================================================
 * 1. Ajustes en vivo desde Supabase (__site_settings__): Evento, Cuenta Regresiva, Descuento Carrito
 * 2. Carrito Multi-Juego con 5% OFF automático (2+ juegos) + Checkout Transferencia/WhatsApp
 * 3. Filtros Rápidos (Hasta $10.000, De a 2 / Coop, Deportes, Estrenos, Favoritos)
 * 4. Favoritos (❤️) guardados en localStorage
 * 5. Link Directo Compartible (?juego=slug)
 * 6. Cuenta Regresiva en Ofertas Destacadas
 * ==========================================================================
 */
(function initZonaDigitalStoreFeatures() {
    'use strict';

    const DEFAULT_SITE_SETTINGS = {
        eventTheme: 'christmas', // 'christmas' | 'newyear' | 'none'
        offersCountdownEnabled: true,
        offersCountdownEnd: '2027-01-08T23:59:59-03:00',
        offersCountdownLabel: 'Ofertas vigentes hasta el 08/01/2027',
        cartDiscountEnabled: true,
        cartDiscountMinItems: 2,
        cartDiscountPercent: 5
    };

    window.ZD_SITE_SETTINGS = { ...DEFAULT_SITE_SETTINGS };
    try {
        const cached = localStorage.getItem('zd_site_settings');
        if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && typeof parsed === 'object') {
                window.ZD_SITE_SETTINGS = { ...DEFAULT_SITE_SETTINGS, ...parsed };
            }
        }
    } catch (_) {}

    // Estado persistente: Carrito + Favoritos + Filtro Rápido activo
    let cartItems = [];
    let favoriteIds = [];
    window.currentQuickFilter = 'none'; // 'none' | 'under10k' | 'coop' | 'sports' | 'newreleases' | 'favorites'

    try {
        const savedCart = JSON.parse(localStorage.getItem('zd_cart_items') || '[]');
        if (Array.isArray(savedCart)) cartItems = savedCart;
    } catch (_) {}
    try {
        const savedFavs = JSON.parse(localStorage.getItem('zd_favorites') || '[]');
        if (Array.isArray(savedFavs)) favoriteIds = savedFavs.map(String);
    } catch (_) {}

    // Toast liviano para la tienda
    let toastTimer = null;
    function showStoreToast(message) {
        let el = document.getElementById('zdStoreToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'zdStoreToast';
            el.className = 'zd-store-toast';
            document.body.appendChild(el);
        }
        el.textContent = message;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
    }
    window.showStoreToast = showStoreToast;

    // ----------------------------------------------------------------------
    // 1. SLUGS Y LINKS DIRECTOS (?juego=...)
    // ----------------------------------------------------------------------
    function getGameSlug(title) {
        return String(title || '')
            .replace(/\uFE0F/g, '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
    window.getGameSlug = getGameSlug;

    function getShareUrlForGame(game) {
        const base = (window.location.origin && window.location.origin.startsWith('http'))
            ? (window.location.origin + window.location.pathname)
            : 'https://zonadigitalarg.com.ar/';
        return `${base}?juego=${encodeURIComponent(getGameSlug(game.title))}`;
    }

    function copyCurrentModalGameLink() {
        if (typeof selectedGame === 'undefined' || !selectedGame) return;
        const url = getShareUrlForGame(selectedGame);
        const onOk = () => showStoreToast(`🔗 Link copiado: ${selectedGame.title}`);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(onOk).catch(() => {
                if (typeof fallbackCopy === 'function') fallbackCopy(url, onOk);
            });
        } else if (typeof fallbackCopy === 'function') {
            fallbackCopy(url, onOk);
        }
    }
    window.copyCurrentModalGameLink = copyCurrentModalGameLink;

    let deepLinkHandled = false;
    function tryOpenGameFromUrlParam() {
        if (deepLinkHandled || typeof GAMES_DATA === 'undefined' || !Array.isArray(GAMES_DATA)) return;
        const params = new URLSearchParams(window.location.search);
        const q = (params.get('juego') || params.get('game') || '').trim().toLowerCase();
        if (!q) return;

        const target = GAMES_DATA.find(g => {
            if (!g || (typeof isGameHiddenFromCatalog === 'function' && isGameHiddenFromCatalog(g))) return false;
            return getGameSlug(g.title) === q || String(g.id) === q || getGameSlug(g.title).includes(q);
        });
        if (target && typeof openGameModal === 'function') {
            deepLinkHandled = true;
            // Cerrar intro de evento si estaba abierta para mostrar el juego directo
            const skipBtn = document.getElementById('xmasIntroSkipBtn');
            if (skipBtn) skipBtn.click();
            setTimeout(() => {
                openGameModal(target.id);
            }, 250);
        }
    }
    window.tryOpenGameFromUrlParam = tryOpenGameFromUrlParam;

    // ----------------------------------------------------------------------
    // 2. FAVORITOS (❤️)
    // ----------------------------------------------------------------------
    function isGameFavorite(gameId) {
        return favoriteIds.includes(String(gameId));
    }
    window.isGameFavorite = isGameFavorite;

    function toggleGameFavorite(gameId, evt) {
        if (evt) {
            evt.preventDefault();
            evt.stopPropagation();
        }
        const sid = String(gameId);
        const idx = favoriteIds.indexOf(sid);
        let added = false;
        if (idx >= 0) {
            favoriteIds.splice(idx, 1);
        } else {
            favoriteIds.push(sid);
            added = true;
        }
        try { localStorage.setItem('zd_favorites', JSON.stringify(favoriteIds)); } catch (_) {}

        // Actualizar corazones visibles en DOM
        document.querySelectorAll(`.card-fav-btn[data-fav-id="${sid}"]`).forEach(btn => {
            btn.classList.toggle('is-fav', added);
            const icon = btn.querySelector('i');
            if (icon) icon.className = added ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
        });
        syncModalFavoriteButton();
        updateFavoriteChipCount();
        showStoreToast(added ? '❤️ Guardado en tus Favoritos' : 'Quitado de tus Favoritos');

        if (window.currentQuickFilter === 'favorites' && typeof applyFiltersAndRender === 'function') {
            applyFiltersAndRender(false);
        }
    }
    window.toggleGameFavorite = toggleGameFavorite;

    function syncModalFavoriteButton() {
        const btn = document.getElementById('modalFavBtn');
        if (!btn || typeof selectedGame === 'undefined' || !selectedGame) return;
        const fav = isGameFavorite(selectedGame.id);
        btn.classList.toggle('is-fav', fav);
        btn.innerHTML = `<i class="fa-${fav ? 'solid' : 'regular'} fa-heart"></i> <span>${fav ? 'En Favoritos' : 'Guardar'}</span>`;
    }
    window.syncModalFavoriteButton = syncModalFavoriteButton;

    function updateFavoriteChipCount() {
        const el = document.getElementById('quickFavCount');
        if (el) el.textContent = favoriteIds.length > 0 ? `(${favoriteIds.length})` : '';
    }

    // ----------------------------------------------------------------------
    // 3. FILTROS RÁPIDOS (PRESUPUESTO Y OCASIÓN)
    // ----------------------------------------------------------------------
    const COOP_KEYWORDS = [
        'it takes two', 'a way out', 'split fiction', 'ea sports fc', 'mortal kombat',
        'street fighter', 'dragon ball', 'injustice', 'lego', 'overcooked', 'crash team',
        'sonic', 'minecraft', 'nba 2k', 'borderlands', 'gran turismo', 'call of duty',
        'plants vs zombies', 'diablo', 'sniper elite', 'back 4 blood', 'dead by daylight'
    ];
    const ESTRENOS_KEYWORDS = [
        'grand theft auto vi', 'ea sports fc 27', 'black myth', 'ghost of yotei',
        'elden ring nightreign', 'black ops 7', 'modern warfare 4', 'snake eater',
        'silksong', 'battlefield 6', 'borderlands 4', 'doom the dark ages',
        'monster hunter wilds', 'monster hunter stories 3', 'onimusha', 'pragmata',
        'resident evil requiem', 'silent hill f', 'silent hill townfall', 'nioh 3',
        'ninja gaiden 4', 'dying light the beast', 'assassin s creed shadows',
        'assassin s creed black flag resynced', 'nba 2k27', 'f1 25', 'forza horizon 5',
        'indiana jones', 'split fiction', 'kingdom come deliverance ii', 'starfield'
    ];

    function setQuickFilter(filterKey) {
        window.currentQuickFilter = (window.currentQuickFilter === filterKey) ? 'none' : filterKey;
        document.querySelectorAll('#quickFiltersBar .quick-chip-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-quick') === window.currentQuickFilter);
        });
        if (typeof applyFiltersAndRender === 'function') {
            applyFiltersAndRender(true);
        }
    }
    window.setQuickFilter = setQuickFilter;

    function matchesQuickFilter(game) {
        const qf = window.currentQuickFilter || 'none';
        if (qf === 'none' || !game) return true;
        const nk = typeof normalizeCatalogKey === 'function' ? normalizeCatalogKey(game.title) : String(game.title || '').toLowerCase();
        const cat = String(game.category || '').toLowerCase();
        const genre = String(game.genre || '').toLowerCase();

        if (qf === 'under10k') {
            const minPrice = Math.min(
                Number(game.pricePrimary) || 999999,
                Number(game.priceSecondary) || 999999,
                Number(game.pricePrimaryPS4) || 999999
            );
            return minPrice <= 10000;
        }
        if (qf === 'coop') {
            return COOP_KEYWORDS.some(k => nk.includes(k)) || genre.includes('cooperativo') || genre.includes('multijugador') || genre.includes('lucha');
        }
        if (qf === 'sports') {
            return cat === 'deportes' || genre.includes('deportes') || genre.includes('carreras') || genre.includes('fútbol');
        }
        if (qf === 'newreleases') {
            return ESTRENOS_KEYWORDS.some(k => nk.includes(k)) || Number(game.id) >= 542 || Number(game.id) === 1000;
        }
        if (qf === 'favorites') {
            return isGameFavorite(game.id);
        }
        return true;
    }
    window.matchesQuickFilter = matchesQuickFilter;

    // ----------------------------------------------------------------------
    // 4. CARRITO MULTI-JUEGO CON 5% OFF AUTOMÁTICO (2+ JUEGOS)
    // ----------------------------------------------------------------------
    function saveCart() {
        try { localStorage.setItem('zd_cart_items', JSON.stringify(cartItems)); } catch (_) {}
        updateCartBadge();
        renderCartDrawer();
        syncCardCartButtons();
    }

    function getCartTotals() {
        const cfg = window.ZD_SITE_SETTINGS || DEFAULT_SITE_SETTINGS;
        const subtotal = cartItems.reduce((sum, it) => sum + (Number(it.price) || 0), 0);
        const minItems = Number(cfg.cartDiscountMinItems) || 2;
        const pct = cfg.cartDiscountEnabled ? (Number(cfg.cartDiscountPercent) || 5) : 0;
        const qualifies = cfg.cartDiscountEnabled && pct > 0 && cartItems.length >= minItems;
        const discountAmount = qualifies ? Math.round((subtotal * (pct / 100)) / 100) * 100 : 0;
        const total = Math.max(0, subtotal - discountAmount);
        return { count: cartItems.length, subtotal, pct, minItems, qualifies, discountAmount, total };
    }
    window.getCartTotals = getCartTotals;

    function updateCartBadge() {
        const badge = document.getElementById('cartCountBadge');
        if (!badge) return;
        badge.textContent = String(cartItems.length);
        badge.classList.toggle('is-empty', cartItems.length === 0);
    }

    function syncCardCartButtons() {
        const idsInCart = new Set(cartItems.map(it => String(it.gameId)));
        document.querySelectorAll('.btn-card-add-cart').forEach(btn => {
            const gid = btn.getAttribute('data-cart-game-id');
            const inCart = idsInCart.has(String(gid));
            btn.classList.toggle('in-cart', inCart);
            btn.innerHTML = inCart
                ? '<i class="fa-solid fa-check"></i> En carrito'
                : '<i class="fa-solid fa-cart-plus"></i> + Carrito';
        });
    }
    window.syncCardCartButtons = syncCardCartButtons;

    function addGameToCart(gameId, opts = {}) {
        if (typeof GAMES_DATA === 'undefined') return;
        const game = GAMES_DATA.find(g => Number(g.id) === Number(gameId));
        if (!game) return;

        const hasEds = typeof hasGameEditions === 'function' && hasGameEditions(game);
        const preferredEdKey = opts.editionKey || (typeof cardSelectedEditions !== 'undefined' ? cardSelectedEditions[game.id] : null);
        const activeEd = hasEds && typeof getActiveEditionForGame === 'function' ? getActiveEditionForGame(game, preferredEdKey) : null;

        const platform = opts.platform || (
            (typeof currentPlatformFilter !== 'undefined' && currentPlatformFilter !== 'all' && (game.platforms || []).includes(currentPlatformFilter))
                ? currentPlatformFilter
                : ((game.platforms && game.platforms.includes('PS5')) ? 'PS5' : (game.platforms?.[0] || 'PS5'))
        );

        let accountType = opts.accountType || 'primary';
        let price = 0;
        if (activeEd) {
            if (accountType === 'secondary' && activeEd.priceSecondary) {
                price = Number(activeEd.priceSecondary);
            } else {
                accountType = 'primary';
                price = Number(activeEd.pricePrimary) || 0;
            }
        } else {
            const isPS4 = platform === 'PS4';
            if (accountType === 'secondary') {
                const sec = isPS4 && game.priceSecondaryPS4 ? game.priceSecondaryPS4 : game.priceSecondary;
                if (sec) price = Number(sec);
                else { accountType = 'primary'; price = Number(isPS4 && game.pricePrimaryPS4 ? game.pricePrimaryPS4 : game.pricePrimary) || 0; }
            } else {
                price = Number(isPS4 && game.pricePrimaryPS4 ? game.pricePrimaryPS4 : game.pricePrimary) || 0;
            }
        }

        const itemKey = `${game.id}__${activeEd ? activeEd.key : 'std'}__${platform}__${accountType}`;
        if (cartItems.some(it => it.itemKey === itemKey)) {
            showStoreToast(`"${game.title}" ya está en tu carrito`);
            openCartDrawer();
            return;
        }

        cartItems.push({
            itemKey,
            gameId: game.id,
            title: game.title,
            editionKey: activeEd ? activeEd.key : null,
            editionName: activeEd ? activeEd.name : null,
            platform,
            accountType,
            price,
            image: (activeEd && activeEd.image) ? activeEd.image : game.image
        });

        saveCart();
        const totals = getCartTotals();
        if (totals.qualifies) {
            showStoreToast(`🛒 Agregado · ¡${totals.pct}% OFF activado en tu pedido!`);
        } else {
            showStoreToast(`🛒 "${game.title}" sumado al carrito (+1 más = ${totals.pct}% OFF)`);
        }
    }
    window.addGameToCart = addGameToCart;

    function addCurrentModalGameToCart() {
        if (typeof selectedGame === 'undefined' || !selectedGame) return;
        addGameToCart(selectedGame.id, {
            editionKey: typeof selectedModalEdition !== 'undefined' ? selectedModalEdition : null,
            platform: typeof selectedModalPlatform !== 'undefined' ? selectedModalPlatform : null,
            accountType: typeof selectedAccountType !== 'undefined' ? selectedAccountType : 'primary'
        });
        if (typeof closeGameModal === 'function') closeGameModal();
        openCartDrawer();
    }
    window.addCurrentModalGameToCart = addCurrentModalGameToCart;

    function removeCartItem(itemKey) {
        cartItems = cartItems.filter(it => it.itemKey !== itemKey);
        saveCart();
    }
    window.removeCartItem = removeCartItem;

    function clearCart() {
        cartItems = [];
        saveCart();
    }
    window.clearCart = clearCart;

    function openCartDrawer() {
        renderCartDrawer();
        document.getElementById('cartDrawerBackdrop')?.classList.add('open');
        document.getElementById('cartDrawer')?.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    window.openCartDrawer = openCartDrawer;

    function closeCartDrawer() {
        document.getElementById('cartDrawerBackdrop')?.classList.remove('open');
        document.getElementById('cartDrawer')?.classList.remove('open');
        document.body.style.overflow = '';
    }
    window.closeCartDrawer = closeCartDrawer;

    function renderCartDrawer() {
        const body = document.getElementById('cartDrawerBody');
        const promo = document.getElementById('cartPromoBanner');
        const footer = document.getElementById('cartDrawerFooter');
        if (!body) return;

        const fmt = typeof formatPrice === 'function' ? formatPrice : (n => '$ ' + Number(n || 0).toLocaleString('es-AR'));
        const esc = typeof escapeHtml === 'function' ? escapeHtml : (s => String(s || ''));
        const totals = getCartTotals();

        if (promo) {
            if (!window.ZD_SITE_SETTINGS.cartDiscountEnabled || totals.pct <= 0) {
                promo.style.display = 'none';
            } else {
                promo.style.display = 'block';
                if (totals.qualifies) {
                    promo.classList.add('unlocked');
                    promo.innerHTML = `🎉 <strong>¡${totals.pct}% OFF ACTIVADO!</strong> Ahorrás <strong>${fmt(totals.discountAmount)}</strong> llevando ${totals.count} juegos.`;
                } else {
                    const faltan = Math.max(1, totals.minItems - totals.count);
                    promo.classList.remove('unlocked');
                    promo.innerHTML = `🔥 ¡Sumá <strong>${faltan} ${faltan === 1 ? 'juego más' : 'juegos más'}</strong> y activás <strong>${totals.pct}% OFF automático</strong> en todo tu pedido!`;
                }
            }
        }

        if (cartItems.length === 0) {
            body.innerHTML = `
                <div class="cart-empty-state">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <strong style="color:#fff; display:block; margin-bottom:6px;">Tu carrito está vacío</strong>
                    <span style="font-size:0.84rem;">Tocá <strong>«+ Carrito»</strong> en 2 o más juegos para activar <strong>${totals.pct}% OFF automático</strong>.</span>
                </div>
            `;
            if (footer) footer.style.display = 'none';
            return;
        }

        body.innerHTML = cartItems.map(it => {
            const accLabel = it.accountType === 'secondary' ? 'Secundaria' : 'Primaria';
            const edStr = it.editionName ? ` • ${esc(it.editionName)}` : '';
            const safeKey = esc(it.itemKey).replace(/'/g, "\\'");
            return `
                <div class="cart-item-row">
                    <img src="${esc(it.image)}" alt="${esc(it.title)}" class="cart-item-thumb">
                    <div class="cart-item-info">
                        <div class="cart-item-name" title="${esc(it.title)}">${esc(it.title)}</div>
                        <div class="cart-item-meta">${esc(it.platform)} • ${accLabel}${edStr}</div>
                        <div class="cart-item-price">${fmt(it.price)}</div>
                    </div>
                    <button type="button" class="cart-item-remove" onclick="removeCartItem('${safeKey}')" title="Quitar del carrito">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        }).join('');

        if (footer) {
            footer.style.display = 'block';
            const subEl = document.getElementById('cartSubtotalVal');
            const discRow = document.getElementById('cartDiscountRow');
            const discEl = document.getElementById('cartDiscountVal');
            const discLbl = document.getElementById('cartDiscountLbl');
            const totEl = document.getElementById('cartTotalVal');
            if (subEl) subEl.textContent = fmt(totals.subtotal);
            if (discRow) discRow.style.display = totals.qualifies ? 'flex' : 'none';
            if (discLbl) discLbl.textContent = `Descuento Combo (-${totals.pct}%):`;
            if (discEl) discEl.textContent = `- ${fmt(totals.discountAmount)}`;
            if (totEl) totEl.textContent = fmt(totals.total);
        }
    }

    // Abrir Checkout Multi-Juego directamente usando el modal de transferencia existente (#checkoutModal)
    function openCheckoutForCart() {
        if (cartItems.length === 0) return;
        closeCartDrawer();

        const totals = getCartTotals();
        const fmt = typeof formatPrice === 'function' ? formatPrice : (n => '$ ' + Number(n || 0).toLocaleString('es-AR'));
        const esc = typeof escapeHtml === 'function' ? escapeHtml : (s => String(s || ''));

        currentCheckoutType = 'cart';
        currentCheckoutGame = {
            id: 'cart',
            title: `Pack de ${totals.count} ${totals.count === 1 ? 'juego' : 'juegos'}`,
            image: cartItems[0].image,
            cartItems: cartItems.map(x => ({ ...x })),
            totals
        };
        currentCheckoutPrice = totals.total;
        currentCheckoutOrderNumber = typeof generateOrderNumber === 'function' ? generateOrderNumber() : ('ZD-' + Math.floor(1000 + Math.random() * 9000));

        const orderEl = document.getElementById('checkoutOrderNumber');
        const imgEl = document.getElementById('checkoutGameImg');
        const catEl = document.getElementById('checkoutGameCat');
        const titleEl = document.getElementById('checkoutGameTitle');
        const platRow = document.getElementById('checkoutPlatformRow');
        const edRow = document.getElementById('checkoutEditionRow');
        const accRow = document.getElementById('checkoutAccountRow');
        const cartListBox = document.getElementById('checkoutCartListBox');
        const totalEl = document.getElementById('checkoutTotalPrice');
        const qrNotice = document.getElementById('qrAmountNotice');
        const transferContent = document.getElementById('transferSectionContent');
        const pendingBanner = document.getElementById('transferPendingBanner');
        const relatedSec = document.getElementById('checkoutRelatedSection');

        if (orderEl) orderEl.textContent = currentCheckoutOrderNumber;
        if (imgEl) imgEl.src = cartItems[0].image;
        if (catEl) catEl.textContent = totals.qualifies ? `CARRITO MULTI-JUEGO (-${totals.pct}% OFF)` : 'CARRITO DE COMPRA';
        if (titleEl) titleEl.textContent = `Tu Pedido (${totals.count} ${totals.count === 1 ? 'juego' : 'juegos'})`;
        if (platRow) platRow.style.display = 'none';
        if (edRow) edRow.style.display = 'none';
        if (accRow) accRow.style.display = 'none';
        if (relatedSec) relatedSec.style.display = 'none';
        if (transferContent) transferContent.style.display = 'block';
        if (pendingBanner) pendingBanner.style.display = 'none';

        if (cartListBox) {
            cartListBox.style.display = 'flex';
            cartListBox.innerHTML = cartItems.map(it => {
                const accStr = it.accountType === 'secondary' ? 'Secundaria' : 'Primaria';
                const edStr = it.editionName ? ` (${esc(it.editionName)})` : '';
                return `
                    <div class="checkout-cart-mini-row">
                        <span style="color:#E2E8F0;"><strong>${esc(it.title)}</strong>${edStr} · <span style="color:#94A3B8;">${esc(it.platform)} ${accStr}</span></span>
                        <span style="color:#FFE500; font-weight:800; white-space:nowrap;">${fmt(it.price)}</span>
                    </div>
                `;
            }).join('') + (totals.qualifies ? `
                <div class="checkout-cart-mini-row" style="color:#34D399; font-weight:700;">
                    <span>🎉 Descuento Combo (${totals.pct}% OFF)</span>
                    <span>- ${fmt(totals.discountAmount)}</span>
                </div>
            ` : '');
        }

        const formattedTotal = fmt(totals.total);
        if (totalEl) totalEl.textContent = formattedTotal;
        if (qrNotice) qrNotice.textContent = formattedTotal;

        const checkoutModal = document.getElementById('checkoutModal');
        if (checkoutModal) {
            checkoutModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    window.openCheckoutForCart = openCheckoutForCart;

    function buildCartWhatsAppMessage() {
        const orderNum = currentCheckoutOrderNumber || 'ZD-1047';
        const items = (currentCheckoutGame && Array.isArray(currentCheckoutGame.cartItems)) ? currentCheckoutGame.cartItems : cartItems;
        const totals = (currentCheckoutGame && currentCheckoutGame.totals) ? currentCheckoutGame.totals : getCartTotals();
        const fmt = typeof formatPrice === 'function' ? formatPrice : (n => '$ ' + Number(n || 0).toLocaleString('es-AR'));

        const lines = items.map((it, idx) => {
            const acc = it.accountType === 'secondary' ? 'Secundaria' : 'Primaria';
            const ed = it.editionName ? ` [${it.editionName}]` : '';
            return `${idx + 1}. ${it.title}${ed} — ${it.platform} (${acc}): ${fmt(it.price)}`;
        }).join('\n');

        const discText = totals.qualifies
            ? `\nSubtotal: ${fmt(totals.subtotal)}\nDescuento Combo (-${totals.pct}% OFF): -${fmt(totals.discountAmount)}`
            : '';

        return `Hola, ya realicé la transferencia de mi pedido múltiple.

Número de orden: ${orderNum}
Juegos incluidos:
${lines}${discText}
Método de pago: Transferencia
Total transferido: ${fmt(totals.total)}

Adjunto el comprobante de pago.`;
    }
    window.buildCartWhatsAppMessage = buildCartWhatsAppMessage;

    // ----------------------------------------------------------------------
    // 5. CUENTA REGRESIVA EN OFERTAS DESTACADAS
    // ----------------------------------------------------------------------
    let countdownInterval = null;
    function startOffersCountdown() {
        const bar = document.getElementById('offersCountdownBar');
        const lblEl = document.getElementById('offersCountdownLabel');
        const digitsEl = document.getElementById('offersCountdownDigits');
        if (!bar || !digitsEl) return;

        if (countdownInterval) clearInterval(countdownInterval);

        function renderTick() {
            const cfg = window.ZD_SITE_SETTINGS || DEFAULT_SITE_SETTINGS;
            if (!cfg.offersCountdownEnabled || !cfg.offersCountdownEnd) {
                bar.style.display = 'none';
                return;
            }
            const endTs = new Date(cfg.offersCountdownEnd).getTime();
            const diff = endTs - Date.now();
            if (Number.isNaN(endTs) || diff <= 0) {
                bar.style.display = 'none';
                return;
            }
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            const pad = n => String(n).padStart(2, '0');

            bar.style.display = 'inline-flex';
            if (lblEl) lblEl.textContent = cfg.offersCountdownLabel || 'Ofertas por tiempo limitado';
            digitsEl.innerHTML = `<span class="cd-unit">${d}d</span>:<span class="cd-unit">${pad(h)}h</span>:<span class="cd-unit">${pad(m)}m</span>:<span class="cd-unit">${pad(s)}s</span>`;
        }

        renderTick();
        countdownInterval = setInterval(renderTick, 1000);
    }
    window.startOffersCountdown = startOffersCountdown;

    // ----------------------------------------------------------------------
    // 6. SINCRONIZACIÓN DE __site_settings__ DESDE SUPABASE
    // ----------------------------------------------------------------------
    async function syncSiteSettingsFromSupabase() {
        try {
            if (typeof initSupabase !== 'function') return;
            const sb = initSupabase();
            if (!sb) return;
            const { data } = await sb.from('games').select('description').eq('title', '__site_settings__').order('updated_at', { ascending: false }).limit(1);
            if (data && data[0] && data[0].description) {
                const parsed = JSON.parse(data[0].description);
                if (parsed && typeof parsed === 'object') {
                    window.ZD_SITE_SETTINGS = { ...DEFAULT_SITE_SETTINGS, ...parsed };
                    try { localStorage.setItem('zd_site_settings', JSON.stringify(window.ZD_SITE_SETTINGS)); } catch (_) {}
                    startOffersCountdown();
                    renderCartDrawer();
                    if (typeof window.applySeasonalEventSetting === 'function') {
                        window.applySeasonalEventSetting(window.ZD_SITE_SETTINGS.eventTheme);
                    }
                }
            }
        } catch (e) {
            console.warn('[ZONA DIGITAL] Aviso al leer __site_settings__:', e);
        }
    }
    window.syncSiteSettingsFromSupabase = syncSiteSettingsFromSupabase;

    // Inicializar todo al cargar el DOM
    function bootFeatures() {
        updateCartBadge();
        updateFavoriteChipCount();
        startOffersCountdown();
        syncSiteSettingsFromSupabase();
        setTimeout(tryOpenGameFromUrlParam, 600);
        setTimeout(tryOpenGameFromUrlParam, 2600);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootFeatures);
    } else {
        bootFeatures();
    }
})();
