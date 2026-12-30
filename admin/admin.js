/**
 * ==========================================================================
 * ZONA DIGITALARG - LÓGICA DEL PANEL DE ADMINISTRACIÓN (admin.js)
 * ==========================================================================
 */

let allGames = [];
let currentGameToDelete = null;
let selectedCoverFile = null;
let currentAuthenticatedUserId = null;
let isLoadingGames = false;
let currentModalEditions = [];

try {
    const savedAdminPrices = typeof localStorage !== 'undefined' ? localStorage.getItem('zd_admin_prices') : null;
    if (savedAdminPrices) {
        const parsedPrices = JSON.parse(savedAdminPrices);
        if (parsedPrices && typeof parsedPrices === 'object') {
            window.ADMIN_CUSTOM_PRICES = parsedPrices;
        }
    }
    const savedDeletedGames = typeof localStorage !== 'undefined' ? localStorage.getItem('zd_deleted_games') : null;
    if (savedDeletedGames) {
        const parsedDeleted = JSON.parse(savedDeletedGames);
        if (Array.isArray(parsedDeleted)) {
            window.DELETED_GAMES_LIST = parsedDeleted;
        }
    }
} catch (e) {}

// Fallback SVG data-URI seguro e instantáneo (nunca falla ni requiere internet)
const FALLBACK_IMAGE = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2280%22%20viewBox%3D%220%200%2080%2080%22%3E%3Crect%20fill%3D%22%23161b27%22%20width%3D%2280%22%20height%3D%2280%22%2F%3E%3Ctext%20fill%3D%22%2394A3B8%22%20font-size%3D%2230%22%20x%3D%2250%25%22%20y%3D%2255%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%3E%F0%9F%8E%AE%3C%2Ftext%3E%3C%2Fsvg%3E";

function normalizeEditionItem(item, index) {
    if (!item || typeof item !== 'object') return null;
    const name = String(item.name || '').trim();
    if (!name) return null;
    const key = String(item.key || ('ed_' + index + '_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_'))).trim();
    const pricePrimary = Number(item.pricePrimary ?? item.price_primary ?? 0) || 0;
    const rawSec = item.priceSecondary ?? item.price_secondary;
    const priceSecondary = (rawSec !== null && rawSec !== undefined && rawSec !== '') ? (Number(rawSec) || 0) : null;
    const image = String(item.image || '').trim();
    return { key, name, pricePrimary, priceSecondary, image };
}

function getGameEditionsList(game) {
    if (!game) return [];
    const override = typeof getUpdatedPriceForGame === 'function' ? (getUpdatedPriceForGame(game) || {}) : {};
    if (override.has_editions === false || game.has_editions === false) {
        return [];
    }
    if (Array.isArray(override.editions_list) && override.editions_list.length > 0) {
        return override.editions_list.map((it, idx) => normalizeEditionItem(it, idx)).filter(Boolean);
    }
    if (Array.isArray(game.editions_list) && game.editions_list.length > 0) {
        return game.editions_list.map((it, idx) => normalizeEditionItem(it, idx)).filter(Boolean);
    }
    if (Array.isArray(game.editions) && game.editions.length > 0) {
        return game.editions.map((it, idx) => normalizeEditionItem(it, idx)).filter(Boolean);
    }
    const edObj = override.editions || game.editions;
    if (edObj && typeof edObj === 'object' && !Array.isArray(edObj)) {
        const list = Object.entries(edObj).map(([k, v], idx) => normalizeEditionItem({
            key: k,
            name: v?.name || (k === 'standard' ? 'Standard Edition' : k === 'ultimate' ? 'Ultimate Edition' : k),
            pricePrimary: v?.pricePrimary ?? v?.price_primary,
            priceSecondary: v?.priceSecondary ?? v?.price_secondary
        }, idx)).filter(Boolean);
        if (list.length > 0) return list;
    }
    const t = (game.title || '').toLowerCase().trim();
    if (Number(game.id) === 1000 || t === 'grand theft auto vi' || t === 'gta 6' || t === 'gta vi') {
        const stdPrim = Number(override.price_primary ?? game.price_primary ?? game.pricePrimary) || 72000;
        const stdSec = Number(override.price_secondary ?? game.price_secondary ?? game.priceSecondary) || 50000;
        const ultPrim = Number(override.price_primary_ultimate ?? game.price_primary_ultimate ?? game.pricePrimaryUltimate ?? game.price_primary_ps4) || 92000;
        const ultSec = Number(override.price_secondary_ultimate ?? game.price_secondary_ultimate ?? game.priceSecondaryUltimate ?? game.price_secondary_ps4) || 60000;
        return [
            { key: 'standard', name: 'Standard Edition', pricePrimary: stdPrim, priceSecondary: stdSec },
            { key: 'ultimate', name: 'Ultimate Edition', pricePrimary: ultPrim, priceSecondary: ultSec }
        ];
    }
    return [];
}

function isGameWithEditions(game) {
    return getGameEditionsList(game).length > 0;
}

function getGameOutOfStockVisibility(game) {
    if (!game) return 'mostrar';
    const override = typeof getUpdatedPriceForGame === 'function' ? (getUpdatedPriceForGame(game) || {}) : {};
    if (override.out_of_stock_visibility === 'ocultar' || game.out_of_stock_visibility === 'ocultar' || game.outOfStockVisibility === 'ocultar') {
        return 'ocultar';
    }
    return 'mostrar';
}

function normalizeCatalogKey(title) {
    return String(title || '')
        .replace(/\uFE0F/g, '')
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

function buildDeletedNormSet() {
    const restoredSet = new Set((window.RESTORED_CATALOG_TITLES || []).map(t => normalizeCatalogKey(t)));
    const set = new Set([
        ...(window.DELETED_GAMES_LIST || []).map(t => normalizeCatalogKey(t)),
        ...(window.RETIRED_CATALOG_TITLES || []).map(t => normalizeCatalogKey(t))
    ]);
    restoredSet.forEach(rk => {
        const adminOv = window.ADMIN_CUSTOM_PRICES && (window.ADMIN_CUSTOM_PRICES[rk] || Object.entries(window.ADMIN_CUSTOM_PRICES).find(([k]) => normalizeCatalogKey(k) === rk)?.[1]);
        if (!(adminOv && adminOv.manual_after_nav26 === true && adminOv.deleted === true)) {
            set.delete(rk);
        }
    });
    return set;
}

function buildOfferUid(gameId, editionKey) {
    const cleanId = String(gameId ?? '').trim();
    const cleanEd = String(editionKey || 'standard').toLowerCase().trim() || 'standard';
    return `${cleanId}__${cleanEd}`;
}

function getShowcaseOfferUid(item) {
    if (!item) return '';
    if (item.offerUid) return String(item.offerUid).toLowerCase().trim();
    const baseId = (item.id !== undefined && item.id !== null && String(item.id).trim() !== '')
        ? String(item.id).trim()
        : normalizeCatalogKey(item.title || '');
    const edKey = String(item.editionKey || 'standard').toLowerCase().trim() || 'standard';
    return `${baseId}__${edKey}`.toLowerCase();
}

function isEspanolLatinoTitle(title) {
    const t = String(title || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return t.includes('espanol latino');
}

function resolveGameTitle(title, id) {
    const raw = String(title || '').replace(/\uFE0F/g, '').trim();
    if (typeof window !== 'undefined' && window.MASTER_TITLE_OVERRIDES) {
        const nk = normalizeCatalogKey(raw);
        if (nk && window.MASTER_TITLE_OVERRIDES[nk]) {
            return window.MASTER_TITLE_OVERRIDES[nk];
        }
        if (id !== undefined && id !== null && window.MASTER_TITLE_OVERRIDES['id:' + id]) {
            return window.MASTER_TITLE_OVERRIDES['id:' + id];
        }
    }
    return raw;
}

function resolveGameCover(image, title, id) {
    let p = (image || '').trim();
    const t = (title || '').toLowerCase().trim();

    if (p.includes('supabase.co/storage/')) {
        return p;
    }

    if (typeof window !== 'undefined' && window.MASTER_COVER_OVERRIDES) {
        const nk = normalizeCatalogKey(title);
        if (nk && window.MASTER_COVER_OVERRIDES[nk]) {
            return window.MASTER_COVER_OVERRIDES[nk];
        }
        if (id !== undefined && id !== null && window.MASTER_COVER_OVERRIDES['id:' + id]) {
            return window.MASTER_COVER_OVERRIDES['id:' + id];
        }
    }

    if (t === 'grand theft auto vi' || t === 'gta 6' || t === 'gta vi') {
        if (!p || p.includes('unsplash.com') || p === 'gta6-cover.png') {
            return 'gta6-rockstar-official.jpg';
        }
    }

    // Corregir errores conocidos de extensión
    if (p.toLowerCase() === 'bttle1.wedp' || p.includes('bttle1.wedp')) {
        return 'bttle1.webp';
    }

    // Si tiene un enlace genérico de Unsplash o está vacío, mapear a su portada local real
    if (!p || p.includes('unsplash.com')) {
        if (t.includes('mortal kombat 1') && !t.includes('xl')) return 'mk1.jpg';
        if (t.includes('mortal kombat xl')) return 'mkxl.webp';
        if (t.includes('battlefield 1')) return 'bttle1.webp';
        if (t.includes('battlefield 6')) return 'battle6.avif';
        if (t.includes('fc 25') || t.includes('fifa 25')) return 'fc25.jpg';
        if (t.includes('spider-man 2')) return 'spiderman2.jpg';
        if (t.includes('god of war ragnar')) return 'gow-ragnarok.jpg';
        if (t.includes('sparking')) return 'sparking-zero.jpg';
        if (t.includes('last of us')) return 'tlou-part1.jpg';
        if (t.includes('elden ring')) return 'elden-ring.jpg';
        if (t.includes('resident evil 4')) return 're4-remake.jpg';
        if (t.includes('hogwarts')) return 'hogwarts-legacy.jpg';
        if (t.includes('black ops iii') || t.includes('black ops 3')) return 'cod-bo3.jpg';
        if (t.includes('black ops ii') || t.includes('black ops 2')) return 'cod-bo2.jpg';
        if (t.includes('trilogía completa') || (t.includes('god of war') && t.includes('trilog'))) return 'gow-trilogy-ps3.jpg';
        if (t.includes('need for speed carbon') || t.includes('nfs carbon')) return 'nfs-carbon.jpg';
        if (t.includes('grand theft auto v') || t.includes('gta 5') || t.includes('gta v')) return 'gta 5.jpg';
        // 14 Nuevos juegos
        if (t.includes('arc raiders')) return 'arc-raiders.jpg';
        if (t.includes('borderlands 4')) return 'borderlands-4.jpg';
        if (t.includes('expedition 33') || t.includes('clair obscur')) return 'expedition-33.jpg';
        if (t.includes('lego') && t.includes('batman')) return 'lego-batman.jpg';
        if (t.includes('uncharted') && (t.includes('nathan drake') || t.includes('collection'))) return 'uncharted-collection.jpg';
        if (t.includes('unbound')) return 'nfs-unbound.jpg';
        if (t.includes('forza horizon 5')) return 'forza-horizon-5.jpg';
        if (t.includes('mafia') && t.includes('trilogy')) return 'mafia-trilogy.jpg';
        if (t.includes('mafia') && (t.includes('definitiva') || t.includes('definitive'))) return 'mafia-definitive.jpg';
        if (t.includes('god of war') && t.includes('deluxe')) return 'god-of-war-deluxe.jpg';
        if (t.includes('naruto') && t.includes('storm') && t.includes('trilogy')) return 'naruto-storm-trilogy.jpg';
        if (t.includes('motogp')) return 'motogp-25.jpg';
        if (t.includes('little nightmares ii') || t.includes('little nightmares 2')) return 'little-nightmares-2.jpg';
        if (t.includes('modern warfare 4') || t.includes('mw4')) return 'call of duty.jpg';
        // 27 Nuevos juegos
        if (t.includes('dirt rally')) return 'dirt-rally-2.jpg';
        if (t.includes('until dawn')) return 'until-dawn-2015.jpg';
        if (t.includes('watch dogs') && !t.includes('watch dogs 2') && !t.includes('legion')) return 'watch-dogs.jpg';
        if (t.includes('legado de ladrones') || t.includes('legacy of thieves')) return 'uncharted-legado-ladrones.jpg';
        if (t.includes('infamous')) return 'infamous-second-son.jpg';
        if (t.includes('detroit')) return 'detroit-become-human.jpg';
        if (t.includes('forbidden west')) return 'horizon-forbidden-west.jpg';
        if (t.includes('cyberpunk')) return 'cyberpunk-2077.jpg';
        if (t.includes('wwe')) return 'wwe-2k26.jpg';
        if (t.includes("no man's sky") || t.includes("no mans sky")) return 'no-mans-sky.jpg';
        if (t.includes('heat') && t.includes('speed')) return 'nfs-heat.jpg';
        if (t.includes('resident evil 6') || t.includes('re6') || t.includes('resident evil vi')) return 're6.jpg';
        if (t.includes('storm 4')) return 'naruto-storm-4.jpg';
        if (t.includes('battlefront 2') || t.includes('battlefront ii')) return 'sw-battlefront-2.jpg';
        if (t.includes('super-villains') || t.includes('supervillains')) return 'lego-dc-super-villains.jpg';
        if (t.includes('jurassic world evolution 2')) return 'jurassic-world-evolution-2.jpg';
        if (t.includes('lote') && t.includes('red dead')) return 'lote-red-dead-redemption.jpg';
        if ((t.includes('last of us') || t.includes('tlou')) && (t.includes('parte 2') || t.includes('part 2') || t.includes('part ii'))) return 'tlou-part2.jpg';
        if (t.includes('outlast trinity')) return 'outlast-trinity.jpg';
        if (t.includes('back 4 blood')) return 'back-4-blood-ultimate.jpg';
        if (t.includes('days gone')) return 'days-gone.jpg';
        if (t.includes('bloodborne')) return 'bloodborne.jpg';
        if (t.includes('mortal kombat 11') && !t.includes('injustice')) return 'mk11-ultimate.jpg';
        if (t.includes('mortal kombat 11') && t.includes('injustice')) return 'mk11-injustice2-bundle.jpg';
        if (t.includes('mortal kombat 1') && (t.includes('definitive') || t.includes('definitiva') || t.includes('edition'))) return 'mk1-definitive.jpg';
        if (t.includes('remake trilogy') || (t.includes('resident evil') && t.includes('trilogy') && !t.includes('village'))) return 're-remake-trilogy.jpg';
        if (t.includes('dead by daylight')) return 'dead-by-daylight.jpg';
        if (t.includes('silent hill 2')) return 'silent-hill-2.jpg';
        if (t.includes('fórmula 1') || t.includes('formula 1') || t.includes('f1 25') || t.includes('f1 24') || t.includes('f1 2026') || (t.includes('f1') && t.includes('pack'))) return 'formula-1-pack-2026.jpg';
    }

    return p;
}

function getUpdatedPriceForGame(game) {
    const t = (game.title || '').toLowerCase().trim();
    const nk = normalizeCatalogKey(game.title);
    const id = Number(game.id);

    // 1. Prioridad absoluta: Precios y ediciones modificados por el administrador desde el panel
    const bf2Ov = (typeof window !== 'undefined' && window.BF2_PRICE_AND_EDITION_OVERRIDES)
        ? (window.BF2_PRICE_AND_EDITION_OVERRIDES[nk] || window.BF2_PRICE_AND_EDITION_OVERRIDES[t] || null)
        : null;

    if (typeof window !== 'undefined' && window.ADMIN_CUSTOM_PRICES) {
        const adminOv = window.ADMIN_CUSTOM_PRICES[t] || (nk ? window.ADMIN_CUSTOM_PRICES[nk] : null);
        if (adminOv) {
            if (adminOv.manual_after_nav26 === true) {
                return adminOv;
            }
            if (adminOv.deleted === true && !(bf2Ov && bf2Ov.deleted === false)) {
                return adminOv;
            }
            if (!bf2Ov) {
                return adminOv;
            }
            return { ...adminOv, ...bf2Ov };
        }
    }

    // 2. Lista actualizada Black Friday 2 (Precios de lista en Primaria, Secundaria 72% y Ediciones agrupadas)
    if (bf2Ov) {
        return bf2Ov;
    }

    // GTA 6 con soporte de dos ediciones (Standard Edition y Ultimate Edition)
    if (id === 1000 || t === 'grand theft auto vi' || t === 'gta 6' || t === 'gta vi') {
        const stdPrim = Number(game.price_primary || game.pricePrimary) || 72000;
        const stdSec = Number(game.price_secondary || game.priceSecondary) || 50000;
        const ultPrim = Number(game.price_primary_ultimate || game.pricePrimaryUltimate || game.price_primary_ps4) || 92000;
        const ultSec = Number(game.price_secondary_ultimate || game.priceSecondaryUltimate || game.price_secondary_ps4) || 60000;
        return {
            price_primary: stdPrim,
            price_secondary: stdSec,
            price_primary_ps4: ultPrim,
            price_secondary_ps4: ultSec,
            price_primary_ultimate: ultPrim,
            price_secondary_ultimate: ultSec,
            editions: {
                standard: { name: 'Standard Edition', pricePrimary: stdPrim, priceSecondary: stdSec },
                ultimate: { name: 'Ultimate Edition', pricePrimary: ultPrim, priceSecondary: ultSec }
            }
        };
    }

    if (id === 32 || t.includes('witcher 3')) {
        return { price_primary: 25000, price_secondary: 18000, price_primary_ps4: 25000, price_secondary_ps4: 18000 };
    }
    if (id === 24 || t.includes('metro saga')) {
        return { price_primary: 8500, price_secondary: 6200, price_primary_ps4: 8500, price_secondary_ps4: 6200 };
    }
    if (id === 23 || t.includes('assetto corsa')) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (id === 6 || id === 4 || (t.includes('grand theft auto v') && !t.includes('trilogy'))) {
        return { price_primary: 16500, price_secondary: 9500, price_primary_ps4: 17500, price_secondary_ps4: 9500 };
    }
    if (id === 7 || (t.includes('god of war') && (t.includes('ragnarök') || t.includes('ragnarok')))) {
        return { price_primary: 25000, price_secondary: 17500, price_primary_ps4: 19000, price_secondary_ps4: 11000 };
    }
    if (id === 8 || t.includes('sparking')) {
        return { price_primary: 30000, price_secondary: 20000, price_primary_ps4: 30000, price_secondary_ps4: 20000 };
    }
    if (id === 15 || (t.includes('spider-man') && !t.includes('spider-man 2') && !t.includes('miles'))) {
        return { price_primary: 30000, price_secondary: 20000, price_primary_ps4: 30000, price_secondary_ps4: 20000 };
    }
    if (id === 33 || (t.includes('battlefield 1') && !t.includes('battlefield 6'))) {
        return { price_primary: 8900, price_secondary: 7000, price_primary_ps4: 8900, price_secondary_ps4: 7000 };
    }
    if (id === 31 || t.includes('valhalla')) {
        return { price_primary: 16500, price_secondary: 9500, price_primary_ps4: 16500, price_secondary_ps4: 9500 };
    }
    if (id === 28 || t.includes('fallout 4')) {
        return { price_primary: 9000, price_secondary: 8200, price_primary_ps4: 9000, price_secondary_ps4: 8200 };
    }
    if (id === 12 || id === 10 || (t.includes('resident evil 4') && !t.includes('raccoon'))) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (id === 9 || id === 7 || (t.includes('mortal kombat 1') && !t.includes('xl') && !t.includes('definitive'))) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (id === 13 || id === 11 || t.includes('hogwarts')) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    // 14 Nuevos juegos
    if (t.includes('arc raiders')) {
        return { price_primary: 20000, price_secondary: 12000 };
    }
    if (t.includes('borderlands 4')) {
        return { price_primary: 35000, price_secondary: 20000 };
    }
    if (t.includes('expedition 33') || t.includes('clair obscur')) {
        return { price_primary: 38000, price_secondary: 20000 };
    }
    if (t.includes('lego') && t.includes('batman') && t.includes('caballero oscuro')) {
        return { price_primary: 49000, price_secondary: 30000, price_primary_ps4: 49000, price_secondary_ps4: 30000 };
    }
    if (t.includes('uncharted') && (t.includes('nathan drake') || t.includes('collection'))) {
        return { price_primary: 8200, price_secondary: 6800, price_primary_ps4: 8200, price_secondary_ps4: 6800 };
    }
    if (t.includes('unbound')) {
        return { price_primary: 9000, price_secondary: 7000 };
    }
    if (t.includes('forza horizon 5')) {
        return { price_primary: 32000, price_secondary: 25000 };
    }
    if (t.includes('mafia') && t.includes('trilogy')) {
        return { price_primary: 12500, price_secondary: 8500, price_primary_ps4: 12500, price_secondary_ps4: 8500 };
    }
    if (t.includes('mafia') && (t.includes('definitiva') || t.includes('definitive'))) {
        return { price_primary: 8500, price_secondary: 6300, price_primary_ps4: 8500, price_secondary_ps4: 6300 };
    }
    if (t.includes('god of war') && t.includes('deluxe')) {
        return { price_primary: 16500, price_secondary: 9500, price_primary_ps4: 16500, price_secondary_ps4: 9500 };
    }
    if (t.includes('naruto') && t.includes('storm') && t.includes('trilogy')) {
        return { price_primary: 14500, price_secondary: 8000, price_primary_ps4: 14500, price_secondary_ps4: 8000 };
    }
    if (t.includes('motogp 25') || t.includes('motogp™25')) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (t.includes('little nightmares ii') || t.includes('little nightmares 2')) {
        return { price_primary: 10000, price_secondary: 7500, price_primary_ps4: 10000, price_secondary_ps4: 7500 };
    }
    if (t.includes('modern warfare 4') || t.includes('mw4')) {
        return { price_primary: 35000, price_secondary: 20000, price_primary_ps4: 35000, price_secondary_ps4: 20000 };
    }
    // 27 Nuevos juegos
    if (t.includes('dirt rally')) {
        return { price_primary: 16500, price_secondary: 9500, price_primary_ps4: 16500, price_secondary_ps4: 9500 };
    }
    if (t.includes('until dawn')) {
        return { price_primary: 7500, price_secondary: 5900, price_primary_ps4: 7500, price_secondary_ps4: 5900 };
    }
    if (t.includes('watch dogs') && !t.includes('watch dogs 2') && !t.includes('legion')) {
        return { price_primary: 7500, price_secondary: 6000, price_primary_ps4: 7500, price_secondary_ps4: 6000 };
    }
    if (t.includes('legado de ladrones') || t.includes('legacy of thieves')) {
        return { price_primary: 20000, price_secondary: 10000 };
    }
    if (t.includes('infamous')) {
        return { price_primary: 7500, price_secondary: 6000, price_primary_ps4: 7500, price_secondary_ps4: 6000 };
    }
    if (t.includes('detroit')) {
        return { price_primary: 7500, price_secondary: 6000, price_primary_ps4: 7500, price_secondary_ps4: 6000 };
    }
    if (t.includes('forbidden west')) {
        return { price_primary: 16500, price_secondary: 9500, price_primary_ps4: 16500, price_secondary_ps4: 9500 };
    }
    if (t.includes('cyberpunk')) {
        return { price_primary: 19000, price_secondary: 10000, price_primary_ps4: 19000, price_secondary_ps4: 10000 };
    }
    if (t.includes('wwe 2k26')) {
        return { price_primary: 28000, price_secondary: 17000, price_primary_ps4: 28000, price_secondary_ps4: 17000 };
    }
    if (t.includes("no man's sky") || t.includes("no mans sky")) {
        return { price_primary: 24000, price_secondary: 15000, price_primary_ps4: 24000, price_secondary_ps4: 15000 };
    }
    if (t.includes('heat') && t.includes('speed')) {
        return { price_primary: 8200, price_secondary: 6000, price_primary_ps4: 8200, price_secondary_ps4: 6000 };
    }
    if (t.includes('resident evil 6') || t.includes('re6') || t.includes('resident evil vi')) {
        return { price_primary: 7800, price_secondary: 6000, price_primary_ps4: 7800, price_secondary_ps4: 6000 };
    }
    if (t.includes('storm 4')) {
        return { price_primary: 16500, price_secondary: 9500, price_primary_ps4: 16500, price_secondary_ps4: 9500 };
    }
    if (t.includes('battlefront 2') || t.includes('battlefront ii')) {
        return { price_primary: 7800, price_secondary: 6000, price_primary_ps4: 7800, price_secondary_ps4: 6000 };
    }
    if (t.includes('super-villains') || t.includes('supervillains')) {
        return { price_primary: 8200, price_secondary: 6800, price_primary_ps4: 8200, price_secondary_ps4: 6800 };
    }
    if (t.includes('jurassic world evolution 2')) {
        return { price_primary: 16000, price_secondary: 10000, price_primary_ps4: 16000, price_secondary_ps4: 10000 };
    }
    if (t.includes('lote') && t.includes('red dead')) {
        return { price_primary: 40000, price_secondary: 28000, price_primary_ps4: 40000, price_secondary_ps4: 28000 };
    }
    if ((t.includes('last of us') || t.includes('tlou')) && (t.includes('parte 2') || t.includes('part 2') || t.includes('part ii'))) {
        return { price_primary: 22000, price_secondary: 16000, price_primary_ps4: 22000, price_secondary_ps4: 16000 };
    }
    if (t.includes('outlast trinity')) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (t.includes('back 4 blood')) {
        return { price_primary: 10000, price_secondary: 7500, price_primary_ps4: 10000, price_secondary_ps4: 7500 };
    }
    if (t.includes('days gone')) {
        return { price_primary: 27000, price_secondary: 10000, price_primary_ps4: 27000, price_secondary_ps4: 10000 };
    }
    if (t.includes('bloodborne')) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (t.includes('mortal kombat 11') && !t.includes('injustice')) {
        return { price_primary: 8200, price_secondary: 2000, price_primary_ps4: 8200, price_secondary_ps4: 2000 };
    }
    if (t.includes('mortal kombat 11') && t.includes('injustice')) {
        return { price_primary: 11000, price_secondary: 7500, price_primary_ps4: 11000, price_secondary_ps4: 7500 };
    }
    if (t.includes('mortal kombat 1') && (t.includes('definitive') || t.includes('definitiva') || t.includes('edition'))) {
        return { price_primary: 18500, price_secondary: 10000 };
    }
    if (t.includes('remake trilogy') || (t.includes('resident evil') && t.includes('trilogy') && !t.includes('village'))) {
        return { price_primary: 30000, price_secondary: 20000, price_primary_ps4: 30000, price_secondary_ps4: 20000 };
    }
    if (t.includes('dead by daylight')) {
        return { price_primary: 16000, price_secondary: 9500, price_primary_ps4: 16000, price_secondary_ps4: 9500 };
    }
    if (id === 84 || (t.includes('silent hill 2') && !t.includes('39.200'))) {
        return { price_primary: 20700, price_secondary: 14500 };
    }
    if (id === 85 || t.includes('fórmula 1') || t.includes('formula 1') || t.includes('f1 25') || t.includes('f1 24') || t.includes('f1 2026') || (t.includes('f1') && t.includes('pack'))) {
        return { price_primary: 35000, price_secondary: 20000, price_primary_ps4: 35000, price_secondary_ps4: 20000 };
    }
    return null;
}


// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', async () => {
    const sb = initSupabase();

    if (!sb) {
        showConfigAlert("Supabase no está configurado aún. Por favor completá tu URL y clave anónima en el archivo 'supabase-config.js'.");
        return;
    }

    // Escuchar cambios de sesión (login / logout)
    sb.auth.onAuthStateChange((event, session) => {
        if (session && session.user) {
            setupAuthenticatedView(session.user);
        } else {
            setupUnauthenticatedView();
        }
    });

    // Verificar si ya hay una sesión activa guardada
    try {
        const { data: { session } } = await sb.auth.getSession();
        if (session && session.user) {
            setupAuthenticatedView(session.user);
        } else {
            setupUnauthenticatedView();
        }
    } catch (err) {
        console.error("Error al obtener sesión:", err);
        setupUnauthenticatedView();
    }
});


/**
 * 1. GESTIÓN DE VISTAS (LOGIN VS DASHBOARD)
 */
function setupAuthenticatedView(user) {
    const loginScreen = document.getElementById('loginScreen');
    const adminDashboard = document.getElementById('adminDashboard');
    if (loginScreen) loginScreen.style.display = 'none';
    if (adminDashboard) adminDashboard.style.display = 'block';

    const emailEl = document.getElementById('currentAdminEmail');
    if (emailEl) emailEl.textContent = user.email || 'Administrador';

    // Evitar llamadas duplicadas concurrentes si ya se cargó la vista para este usuario
    const userId = user.id || user.email;
    if (currentAuthenticatedUserId !== userId) {
        currentAuthenticatedUserId = userId;
        loadGames();
    }
    renderAdminPsPlus();
}

function setupUnauthenticatedView() {
    currentAuthenticatedUserId = null;
    const loginScreen = document.getElementById('loginScreen');
    const adminDashboard = document.getElementById('adminDashboard');
    if (loginScreen) loginScreen.style.display = 'flex';
    if (adminDashboard) adminDashboard.style.display = 'none';
}

function showConfigAlert(msg) {
    const box = document.getElementById('loginAlertBox');
    if (box) {
        box.style.display = 'block';
        box.style.background = 'rgba(239, 68, 68, 0.15)';
        box.style.border = '1px solid rgba(239, 68, 68, 0.4)';
        box.style.color = '#FCA5A5';
        box.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <strong>Configuración requerida:</strong> ${msg}`;
    }
}


/**
let currentAuthMode = 'login'; // 'login' o 'register'

function setAuthMode(mode) {
    currentAuthMode = mode;
    const tabLogin = document.getElementById('btnTabLogin');
    const tabRegister = document.getElementById('btnTabRegister');
    const btnSubmitText = document.getElementById('btnSubmitText');
    const authHintText = document.getElementById('authHintText');
    const loginAlertBox = document.getElementById('loginAlertBox');

    if (loginAlertBox) loginAlertBox.style.display = 'none';

    if (mode === 'register') {
        if (tabRegister) {
            tabRegister.style.background = 'var(--color-primary)';
            tabRegister.style.color = '#000';
        }
        if (tabLogin) {
            tabLogin.style.background = 'transparent';
            tabLogin.style.color = 'var(--text-muted)';
        }
        if (btnSubmitText) btnSubmitText.textContent = 'Crear Administrador';
        if (authHintText) authHintText.textContent = 'Tu contraseña debe tener al menos 6 caracteres.';
    } else {
        if (tabLogin) {
            tabLogin.style.background = 'var(--color-primary)';
            tabLogin.style.color = '#000';
        }
        if (tabRegister) {
            tabRegister.style.background = 'transparent';
            tabRegister.style.color = 'var(--text-muted)';
        }
        if (btnSubmitText) btnSubmitText.textContent = 'Iniciar Sesión';
        if (authHintText) authHintText.textContent = 'Ingresá tu correo y contraseña autorizados.';
    }
}

async function handleAuthSubmit(e) {
    e.preventDefault();
    if (currentAuthMode === 'register') {
        await handleRegister(e);
    } else {
        await handleLogin(e);
    }
}

async function handleLogin(e) {
    if (e && e.preventDefault) e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const btn = document.getElementById('btnLoginSubmit');

    const sb = initSupabase();
    if (!sb) {
        showToast("Configurá 'supabase-config.js' con tu URL y clave anónima.", "error");
        return;
    }

    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Verificando...`;

    try {
        const loginPromise = sb.auth.signInWithPassword({ email, password });
        const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error("Tiempo de espera agotado. Verificá tu conexión a internet.")), 15000)
        );

        const { data, error } = await Promise.race([loginPromise, timeoutPromise]);
        if (error) {
            const isInvalid = error.message.toLowerCase().includes("invalid login") || error.message.toLowerCase().includes("invalid_grant");
            const isNotConfirmed = error.message.toLowerCase().includes("email not confirmed");
            
            if (isNotConfirmed) {
                showToast("El correo aún no ha sido confirmado. Revisá tu bandeja de entrada o confirmalo en Supabase.", "error");
            } else if (isInvalid) {
                showToast("Correo o contraseña incorrectos.", "error");
                const alertBox = document.getElementById('loginAlertBox');
                if (alertBox) {
                    alertBox.style.display = 'block';
                    alertBox.style.background = 'rgba(239, 68, 68, 0.12)';
                    alertBox.style.border = '1px solid rgba(239, 68, 68, 0.3)';
                    alertBox.style.color = '#FCA5A5';
                    alertBox.innerHTML = `<strong>¿No tenés usuario aún?</strong> Hacé clic en la pestaña <strong>"Crear Admin"</strong> para registrar tu cuenta con este correo y contraseña.`;
                }
            } else {
                showToast(error.message, "error");
            }
        } else {
            showToast("¡Bienvenido al panel de administración!", "success");
            setupAuthenticatedView(data.user);
        }
    } catch (err) {
        showToast("Error de conexión: " + err.message, "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-right-to-bracket"></i> Iniciar Sesión`;
    }
}

async function handleRegister(e) {
    if (e && e.preventDefault) e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const btn = document.getElementById('btnLoginSubmit');

    const sb = initSupabase();
    if (!sb) {
        showToast("Configurá 'supabase-config.js'.", "error");
        return;
    }

    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Creando cuenta...`;

    try {
        const { data, error } = await sb.auth.signUp({ email, password });
        if (error) {
            showToast("Error al registrar: " + error.message, "error");
        } else if (data && data.session) {
            showToast("¡Cuenta creada e inicio de sesión exitoso!", "success");
            setupAuthenticatedView(data.user);
        } else {
            showToast("¡Usuario registrado con éxito!", "success");
            const alertBox = document.getElementById('loginAlertBox');
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(16, 185, 129, 0.15)';
                alertBox.style.border = '1px solid rgba(16, 185, 129, 0.4)';
                alertBox.style.color = '#6EE7B7';
                alertBox.innerHTML = `<strong>¡Registro enviado!</strong> Si tenés la confirmación de email activada en Supabase, confirmá el correo que te llegó a <strong>${email}</strong> para poder iniciar sesión.`;
            }
        }
    } catch (err) {
        showToast("Error de conexión: " + err.message, "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-user-plus"></i> <span id="btnSubmitText">Crear Administrador</span>`;
    }
}

async function handleLogout() {
    currentAuthenticatedUserId = null;
    const sb = initSupabase();
    if (sb) {
        await sb.auth.signOut();
    }
    showToast("Sesión cerrada correctamente", "info");
    setupUnauthenticatedView();
}


/**
 * 3. CARGA DE JUEGOS DESDE SUPABASE
 */
async function loadGames() {
    if (isLoadingGames) return;
    isLoadingGames = true;

    const sb = initSupabase();
    if (!sb) {
        isLoadingGames = false;
        return;
    }

    try {
        const fetchPromise = sb
            .from('games')
            .select('*')
            .order('id', { ascending: false });

        const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error("Tiempo de espera agotado al conectar con Supabase.")), 15000)
        );

        const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);

        if (error) {
            showToast("Error al cargar juegos: " + error.message, "error");
            return;
        }

        const validDbGames = [];
        let seenPsPlusConfig = false;
        let seenAdminOverrides = false;
        let seenDeletedConfig = false;
        let seenOffersShowcase = false;
        let adminOverridesUpdatedAt = 0;
        let offersShowcaseUpdatedAt = 0;

        // PASADA 1: Procesar filas de configuración (tomando siempre la más reciente por orden id DESC)
        (data || []).forEach(g => {
            if (g.title === '__ps_plus_plans__' || g.category === 'psplus_config') {
                if (seenPsPlusConfig) return;
                seenPsPlusConfig = true;
                try {
                    const customPlans = JSON.parse(g.description);
                    if (customPlans && typeof PS_PLUS_PLANS !== 'undefined') {
                        ['PS5', 'PS4'].forEach(platform => {
                            if (customPlans[platform]) {
                                ['essential', 'extra', 'deluxe'].forEach(tier => {
                                    if (customPlans[platform][tier] && customPlans[platform][tier].prices) {
                                        PS_PLUS_PLANS[platform][tier].prices = {
                                            ...PS_PLUS_PLANS[platform][tier].prices,
                                            ...customPlans[platform][tier].prices
                                        };
                                    }
                                });
                            }
                        });
                        renderAdminPsPlus();
                    }
                } catch(e) {}
            } else if (g.title === '__admin_overrides__' || g.category === 'prices_config') {
                if (seenAdminOverrides) return;
                seenAdminOverrides = true;
                adminOverridesUpdatedAt = g.updated_at ? new Date(g.updated_at).getTime() : 0;
                try {
                    const customPrices = JSON.parse(g.description);
                    if (customPrices && typeof customPrices === 'object') {
                        window.ADMIN_CUSTOM_PRICES = {
                            ...(window.ADMIN_CUSTOM_PRICES || {}),
                            ...customPrices
                        };
                        try { localStorage.setItem('zd_admin_prices', JSON.stringify(window.ADMIN_CUSTOM_PRICES)); } catch(e) {}
                    }
                } catch(e) {}
            } else if (g.title === '__deleted_games__' || g.category === 'deleted_config') {
                if (seenDeletedConfig) return;
                seenDeletedConfig = true;
                try {
                    const deleted = JSON.parse(g.description);
                    if (Array.isArray(deleted)) {
                        const mergedSet = new Set([...(window.DELETED_GAMES_LIST || []), ...deleted]);
                        window.DELETED_GAMES_LIST = Array.from(mergedSet);
                        try { localStorage.setItem('zd_deleted_games', JSON.stringify(window.DELETED_GAMES_LIST)); } catch(e) {}
                    }
                } catch(e) {}
            } else if (g.title === '__offers_showcase__' || g.category === 'offers_config') {
                if (seenOffersShowcase) return;
                seenOffersShowcase = true;
                offersShowcaseUpdatedAt = g.updated_at ? new Date(g.updated_at).getTime() : 0;
                try {
                    const customOffers = JSON.parse(g.description);
                    if (Array.isArray(customOffers)) {
                        OFERTAS_SHOWCASE_DATA = customOffers;
                        try {
                            localStorage.setItem('zd_offers_showcase', JSON.stringify(OFERTAS_SHOWCASE_DATA));
                        } catch(e) {}
                    }
                } catch(e) {}
            } else if (g.title === '__site_settings__' || g.category === 'site_settings') {
                try {
                    const parsedCfg = JSON.parse(g.description);
                    if (parsedCfg && typeof parsedCfg === 'object') {
                        window.ZD_ADMIN_SITE_SETTINGS = { ...(window.ZD_ADMIN_SITE_SETTINGS || {}), ...parsedCfg };
                        try { localStorage.setItem('zd_site_settings', JSON.stringify(window.ZD_ADMIN_SITE_SETTINGS)); } catch(e) {}
                        if (typeof renderAdminSiteSettingsForm === 'function') renderAdminSiteSettingsForm();
                    }
                } catch(e) {}
            } else if (g.category === 'deleted_game' || g.availability === 'eliminado') {
                if (!Array.isArray(window.DELETED_GAMES_LIST)) window.DELETED_GAMES_LIST = [];
                if (g.title && !window.DELETED_GAMES_LIST.some(t => normalizeCatalogKey(t) === normalizeCatalogKey(g.title))) {
                    window.DELETED_GAMES_LIST.push(g.title);
                }
            } else {
                if (!isEspanolLatinoTitle(g.title)) {
                    validDbGames.push(g);
                }
            }
        });

        // Si __offers_showcase__ se actualizó después de __admin_overrides__, respetar is_offer: true de los juegos del carrusel
        if (offersShowcaseUpdatedAt > adminOverridesUpdatedAt && Array.isArray(OFERTAS_SHOWCASE_DATA) && window.ADMIN_CUSTOM_PRICES) {
            OFERTAS_SHOWCASE_DATA.forEach(sc => {
                if (!sc || !sc.title) return;
                const tk = sc.title.toLowerCase().trim();
                const nk = normalizeCatalogKey(sc.title);
                [tk, nk].forEach(k => {
                    if (k && window.ADMIN_CUSTOM_PRICES[k] && window.ADMIN_CUSTOM_PRICES[k].deleted !== true && window.ADMIN_CUSTOM_PRICES[k].is_offer === false) {
                        window.ADMIN_CUSTOM_PRICES[k].is_offer = true;
                        window.ADMIN_CUSTOM_PRICES[k].old_price_primary = sc.oldPrice || window.ADMIN_CUSTOM_PRICES[k].old_price_primary || null;
                        window.ADMIN_CUSTOM_PRICES[k].discount = sc.discount || window.ADMIN_CUSTOM_PRICES[k].discount || null;
                    }
                });
            });
        }

        // Incorporar juegos marcados con deleted:true en ADMIN_CUSTOM_PRICES dentro de DELETED_GAMES_LIST
        if (window.ADMIN_CUSTOM_PRICES && typeof window.ADMIN_CUSTOM_PRICES === 'object') {
            if (!Array.isArray(window.DELETED_GAMES_LIST)) window.DELETED_GAMES_LIST = [];
            Object.entries(window.ADMIN_CUSTOM_PRICES).forEach(([k, val]) => {
                if (val && val.deleted === true) {
                    const nk = normalizeCatalogKey(k);
                    if (nk && !window.DELETED_GAMES_LIST.some(t => normalizeCatalogKey(t) === nk)) {
                        window.DELETED_GAMES_LIST.push(k);
                    }
                }
            });
        }

        const showcaseKeys = new Set(
            (Array.isArray(OFERTAS_SHOWCASE_DATA) ? OFERTAS_SHOWCASE_DATA : []).map(c => normalizeCatalogKey(c.title))
        );
        const showcaseIds = new Set(
            (Array.isArray(OFERTAS_SHOWCASE_DATA) ? OFERTAS_SHOWCASE_DATA : []).map(c => String(c.id))
        );
        const legacyStaleOfferIds = new Set([296, 76, 71, 66, 64, 63, 60, 59, 35, 30]);

        const dbGames = validDbGames.map(g => {
            const resolvedTitle = resolveGameTitle(g.title, g.id);
            const resolvedImg = resolveGameCover(g.image, resolvedTitle || g.title, g.id);
            const overridePrice = getUpdatedPriceForGame({ ...g, title: resolvedTitle });
            const merged = {
                ...g,
                rawTitle: g.title || resolvedTitle,
                title: resolvedTitle,
                image: resolvedImg,
                ...(overridePrice || {})
            };
            // Reconciliar ofertas antiguas quitadas del carrusel que habían quedado con is_offer:true en la tabla
            if (
                legacyStaleOfferIds.has(Number(g.id)) &&
                (!overridePrice || overridePrice.is_offer !== true) &&
                !showcaseIds.has(String(g.id)) &&
                !showcaseKeys.has(normalizeCatalogKey(resolvedTitle))
            ) {
                merged.is_offer = false;
                merged.old_price_primary = null;
                merged.discount = null;
            }
            return merged;
        });

        // Limpiar del carrusel cualquier juego eliminado o duplicado (respetando ID único por juego + edición)
        const deletedNormSetGlobal = buildDeletedNormSet();
        if (Array.isArray(OFERTAS_SHOWCASE_DATA)) {
            if (Array.isArray(window.FEATURED_NEW_CAROUSEL_OFFERS)) {
                window.FEATURED_NEW_CAROUSEL_OFFERS.slice().reverse().forEach(feat => {
                    const fNk = normalizeCatalogKey(feat.title);
                    if (deletedNormSetGlobal.has(fNk)) return;
                    const ov = getUpdatedPriceForGame(feat);
                    if (ov && (ov.deleted === true || ov.is_offer === false || (ov.availability === 'sin_stock' && ov.out_of_stock_visibility === 'ocultar'))) return;
                    const fUid = getShowcaseOfferUid(feat);
                    const exists = OFERTAS_SHOWCASE_DATA.some(c => getShowcaseOfferUid(c) === fUid || normalizeCatalogKey(c.title) === fNk);
                    if (!exists) OFERTAS_SHOWCASE_DATA.unshift({ ...feat, offerUid: feat.offerUid || buildOfferUid(feat.id, feat.editionKey || 'standard') });
                });
            }
            const seenShowcaseUids = new Set();
            OFERTAS_SHOWCASE_DATA = OFERTAS_SHOWCASE_DATA.filter(c => {
                if (!c || !c.title) return false;
                const nk = normalizeCatalogKey(c.title);
                if (deletedNormSetGlobal.has(nk)) return false;
                if (!c.offerUid) {
                    c.offerUid = getShowcaseOfferUid(c);
                }
                const uid = getShowcaseOfferUid(c);
                if (seenShowcaseUids.has(uid)) return false;
                seenShowcaseUids.add(uid);
                return true;
            });
        }

        // Fusionar con los juegos locales de games.js (excluyendo juegos eliminados, duplicados y «Español Latino»)
        if (typeof GAMES_DATA !== 'undefined' && Array.isArray(GAMES_DATA)) {
            const deletedNormSet = deletedNormSetGlobal;
            const seenDbNormKeys = new Set();
            const filteredDbGames = dbGames.filter(g => {
                if (g.deleted === true || g.availability === 'eliminado') return false;
                if (isEspanolLatinoTitle(g.title) || isEspanolLatinoTitle(g.rawTitle)) return false;
                const gnk = normalizeCatalogKey(g.title);
                if (deletedNormSet.has(gnk) || deletedNormSet.has(normalizeCatalogKey(g.rawTitle))) return false;
                if (seenDbNormKeys.has(gnk)) return false;
                seenDbNormKeys.add(gnk);
                return true;
            });
            const dbKeys = new Set();
            filteredDbGames.forEach(g => {
                dbKeys.add(normalizeCatalogKey(g.title));
                if (g.rawTitle) dbKeys.add(normalizeCatalogKey(g.rawTitle));
            });

            const missingLocal = GAMES_DATA
                .filter(g => {
                    if (isEspanolLatinoTitle(g.title)) return false;
                    const nk = normalizeCatalogKey(g.title);
                    const ov = getUpdatedPriceForGame(g);
                    if (ov && ov.deleted === true) return false;
                    return !dbKeys.has(nk) && !deletedNormSet.has(nk);
                })
                .map(g => {
                    const override = getUpdatedPriceForGame(g);
                    const hasEditions = isGameWithEditions(g);
                    const ultPrim = override?.price_primary_ultimate ?? (g.pricePrimaryUltimate || (hasEditions ? 92000 : null));
                    const ultSec = override?.price_secondary_ultimate ?? (g.priceSecondaryUltimate || (hasEditions ? 60000 : null));
                    const isLegacyStale = legacyStaleOfferIds.has(Number(g.id)) && (!override || override.is_offer !== true);
                    return {
                        id: g.id,
                        title: g.title,
                        platforms: g.platforms || ["PS4", "PS5"],
                        category: g.category || "accion",
                        price_primary: override?.price_primary ?? (g.pricePrimary || 0),
                        price_secondary: override?.price_secondary ?? (g.priceSecondary || null),
                        price_primary_ps4: hasEditions ? ultPrim : (override?.price_primary_ps4 ?? (g.pricePrimaryPS4 || null)),
                        price_secondary_ps4: hasEditions ? ultSec : (override?.price_secondary_ps4 ?? (g.priceSecondaryPS4 || null)),
                        price_primary_ultimate: ultPrim,
                        price_secondary_ultimate: ultSec,
                        editions: g.editions || override?.editions || null,
                        price_ps3: null,
                        is_offer: isLegacyStale ? false : (override?.is_offer !== undefined ? Boolean(override.is_offer) : Boolean(g.isOffer)),
                        old_price_primary: isLegacyStale ? null : (override?.old_price_primary !== undefined ? override.old_price_primary : (g.oldPricePrimary || null)),
                        discount: isLegacyStale ? null : (override?.discount !== undefined ? override.discount : (g.discount || null)),
                        image: resolveGameCover(g.image, g.title, g.id),
                        description: g.description || "",
                        genre: g.genre || "",
                        languages: (g.languages || "Español, Inglés").replace(/Español Latino/gi, 'Español'),
                        size: g.size || "Aprox. 50 GB",
                        availability: override?.availability || g.availability || (g.inStock === false ? 'sin_stock' : 'disponible'),
                        is_featured: Boolean(g.isFeatured)
                    };
                });

            allGames = [...filteredDbGames, ...missingLocal];
            // Destacar GTA VI al inicio de la tabla del panel
            allGames.sort((a, b) => {
                const aGta = isGameWithEditions(a) ? 1 : 0;
                const bGta = isGameWithEditions(b) ? 1 : 0;
                return bGta - aGta;
            });
        } else {
            allGames = dbGames.filter(g => g.deleted !== true && g.availability !== 'eliminado' && !deletedNormSetGlobal.has(normalizeCatalogKey(g.title)));
        }

        // Sincronizar automáticamente en Supabase si el administrador está logueado
        syncRetiredGamesCleanupToSupabase(sb, data || []);
        syncFixedCoversToSupabase(sb, data || []);
        syncUpdatedPricesToSupabase(sb, data || []);
        syncMissingGamesToSupabase(sb, data || []);

        updateMetrics();
        filterGamesList();
        populateOfferGameSelect();
        renderAdminOffersView();
    } catch (err) {
        console.error("Error al obtener catálogo:", err);
        showToast("No se pudo conectar a la base de datos: " + (err.message || 'Error de red'), "error");
    } finally {
        isLoadingGames = false;
    }
}

async function syncRetiredGamesCleanupToSupabase(sb, rawData) {
    try {
        const { data: { session } } = await sb.auth.getSession();
        if (!session || !session.user) return;

        const retiredNormSet = buildDeletedNormSet();

        const idsToRemove = (rawData || [])
            .filter(g => {
                if (!g || !g.id || String(g.title || '').startsWith('__')) return false;
                const nk = normalizeCatalogKey(g.title);
                const nkRes = normalizeCatalogKey(resolveGameTitle(g.title, g.id));
                const ov = getUpdatedPriceForGame(g);
                return (
                    isEspanolLatinoTitle(g.title) ||
                    retiredNormSet.has(nk) ||
                    retiredNormSet.has(nkRes) ||
                    (ov && ov.deleted === true)
                );
            })
            .map(g => g.id);

        if (idsToRemove.length > 0) {
            console.log(`[ZONA DIGITAL] Eliminando ${idsToRemove.length} juegos retirados/eliminados en Supabase...`);
            const chunkSize = 50;
            for (let i = 0; i < idsToRemove.length; i += chunkSize) {
                const chunk = idsToRemove.slice(i, i + chunkSize);
                await sb.from('games').update({
                    availability: 'eliminado',
                    category: 'deleted_game',
                    is_offer: false,
                    old_price_primary: null,
                    discount: null,
                    updated_at: new Date().toISOString()
                }).in('id', chunk);
                await sb.from('games').delete().in('id', chunk);
            }
        }
    } catch (e) {
        console.warn("Aviso al limpiar juegos en Supabase:", e);
    }
}

async function syncMissingGamesToSupabase(sb, rawData) {
    try {
        const { data: { session } } = await sb.auth.getSession();
        if (!session || !session.user) return;

        const existingKeys = new Set();
        (rawData || []).forEach(g => {
            if (g && g.title) {
                existingKeys.add(normalizeCatalogKey(g.title));
                existingKeys.add(normalizeCatalogKey(resolveGameTitle(g.title, g.id)));
            }
        });
        const deletedNormSet = new Set((window.DELETED_GAMES_LIST || []).map(t => normalizeCatalogKey(t)));
        const toInsert = [];

        if (typeof GAMES_DATA !== 'undefined' && Array.isArray(GAMES_DATA)) {
            for (const g of GAMES_DATA) {
                if (isEspanolLatinoTitle(g.title)) continue;
                const nk = normalizeCatalogKey(g.title);
                if (!existingKeys.has(nk) && !deletedNormSet.has(nk)) {
                    const override = getUpdatedPriceForGame(g);
                    const hasEditions = isGameWithEditions(g);
                    const ultPrim = override?.price_primary_ultimate ?? (g.pricePrimaryUltimate || (hasEditions ? 92000 : null));
                    const ultSec = override?.price_secondary_ultimate ?? (g.priceSecondaryUltimate || (hasEditions ? 60000 : null));
                    toInsert.push({
                        title: g.title,
                        platforms: g.platforms || ["PS4", "PS5"],
                        category: g.category || "accion",
                        price_primary: override?.price_primary ?? (g.pricePrimary || 0),
                        price_secondary: override?.price_secondary ?? (g.priceSecondary || null),
                        price_primary_ps4: hasEditions ? ultPrim : (override?.price_primary_ps4 ?? (g.pricePrimaryPS4 || null)),
                        price_secondary_ps4: hasEditions ? ultSec : (override?.price_secondary_ps4 ?? (g.priceSecondaryPS4 || null)),
                        price_ps3: null,
                        is_offer: Boolean(g.isOffer),
                        old_price_primary: g.oldPricePrimary || null,
                        discount: g.discount || null,
                        image: resolveGameCover(g.image, g.title, g.id),
                        description: g.description || "",
                        genre: g.genre || "",
                        languages: (g.languages || "Español, Inglés").replace(/Español Latino/gi, 'Español'),
                        size: g.size || "Aprox. 50 GB",
                        availability: g.availability || (g.inStock === false ? 'sin_stock' : 'disponible'),
                        is_featured: Boolean(g.isFeatured)
                    });
                    existingKeys.add(nk);
                }
            }
        }

        if (toInsert.length > 0) {
            console.log(`[ZONA DIGITAL] Guardando automáticamente ${toInsert.length} juegos nuevos en Supabase...`);
            const chunkSize = 50;
            let hasError = false;
            for (let i = 0; i < toInsert.length; i += chunkSize) {
                const chunk = toInsert.slice(i, i + chunkSize);
                const { error } = await sb.from('games').insert(chunk);
                if (error) {
                    hasError = true;
                    console.warn(`[ZONA DIGITAL] Aviso al insertar lote ${Math.floor(i / chunkSize) + 1}:`, error.message);
                }
            }
            if (!hasError) {
                console.log(`[ZONA DIGITAL] ¡${toInsert.length} juegos nuevos sincronizados con Supabase!`);
            }
        }
    } catch (e) {
        console.warn("Aviso al auto-sincronizar nuevos juegos en Supabase:", e);
    }
}

async function syncUpdatedPricesToSupabase(sb, rawData) {
    try {
        const { data: { session } } = await sb.auth.getSession();
        if (!session || !session.user) return;

        const showcaseKeys = new Set(
            (Array.isArray(OFERTAS_SHOWCASE_DATA) ? OFERTAS_SHOWCASE_DATA : []).map(c => normalizeCatalogKey(c.title))
        );
        const showcaseIds = new Set(
            (Array.isArray(OFERTAS_SHOWCASE_DATA) ? OFERTAS_SHOWCASE_DATA : []).map(c => String(c.id))
        );
        const legacyStaleOfferIds = new Set([296, 76, 71, 66, 64, 63, 60, 59, 35, 30]);

        for (const g of rawData) {
            if (!g || !g.id || String(g.title || '').startsWith('__')) continue;
            const override = getUpdatedPriceForGame(g);
            const dbUpdatePayload = {};

            if (override) {
                if (override.price_primary !== undefined) dbUpdatePayload.price_primary = override.price_primary;
                if (override.price_secondary !== undefined) dbUpdatePayload.price_secondary = override.price_secondary;
                if (override.price_primary_ps4 !== undefined) dbUpdatePayload.price_primary_ps4 = override.price_primary_ps4;
                if (override.price_secondary_ps4 !== undefined) dbUpdatePayload.price_secondary_ps4 = override.price_secondary_ps4;
                if (override.is_offer !== undefined) dbUpdatePayload.is_offer = override.is_offer;
                if (override.old_price_primary !== undefined) dbUpdatePayload.old_price_primary = override.old_price_primary;
                if (override.discount !== undefined) dbUpdatePayload.discount = override.discount;
                if (override.availability !== undefined) dbUpdatePayload.availability = override.availability;
            }

            if (
                g.is_offer &&
                legacyStaleOfferIds.has(Number(g.id)) &&
                (!override || override.is_offer !== true) &&
                !showcaseIds.has(String(g.id)) &&
                !showcaseKeys.has(normalizeCatalogKey(g.title))
            ) {
                dbUpdatePayload.is_offer = false;
                dbUpdatePayload.old_price_primary = null;
                dbUpdatePayload.discount = null;
            }

            const diff = 
                (dbUpdatePayload.price_primary !== undefined && Number(g.price_primary) !== Number(dbUpdatePayload.price_primary)) ||
                (dbUpdatePayload.price_secondary !== undefined && Number(g.price_secondary) !== Number(dbUpdatePayload.price_secondary)) ||
                (dbUpdatePayload.price_primary_ps4 !== undefined && Number(g.price_primary_ps4) !== Number(dbUpdatePayload.price_primary_ps4)) ||
                (dbUpdatePayload.price_secondary_ps4 !== undefined && Number(g.price_secondary_ps4) !== Number(dbUpdatePayload.price_secondary_ps4)) ||
                (dbUpdatePayload.is_offer !== undefined && Boolean(g.is_offer) !== Boolean(dbUpdatePayload.is_offer)) ||
                (dbUpdatePayload.availability !== undefined && String(g.availability || 'disponible') !== String(dbUpdatePayload.availability));

            if (diff) {
                await sb.from('games').update(dbUpdatePayload).eq('id', g.id);
                console.log(`[ZONA DIGITAL] Precios/Oferta actualizados en Supabase para "${g.title}"`);
            }
        }
    } catch (e) {
        console.warn("Aviso al sincronizar precios en Supabase:", e);
    }
}

async function syncFixedCoversToSupabase(sb, rawData) {
    try {
        const { data: { session } } = await sb.auth.getSession();
        if (!session || !session.user) return;

        for (const g of rawData) {
            if (!g || !g.id || String(g.title || '').startsWith('__') || isEspanolLatinoTitle(g.title)) continue;
            const resolvedTitle = resolveGameTitle(g.title, g.id);
            const resolvedImg = resolveGameCover(g.image, resolvedTitle || g.title, g.id);
            const payload = {};
            if (resolvedImg && resolvedImg !== g.image) payload.image = resolvedImg;
            if (resolvedTitle && resolvedTitle !== g.title) payload.title = resolvedTitle;
            if (Object.keys(payload).length > 0) {
                await sb.from('games').update(payload).eq('id', g.id);
                console.log(`[ZONA DIGITAL] Actualizado en Supabase #${g.id}:`, payload);
            }
        }
    } catch (e) {
        console.warn("Aviso al auto-sincronizar portadas y nombres en Supabase:", e);
    }
}


/**
 * 4. MÉTRICAS DEL PANEL
 */
function updateMetrics() {
    const total = allGames.length;
    const available = allGames.filter(g => (g.availability || 'disponible') === 'disponible').length;
    const out = allGames.filter(g => g.availability === 'sin_stock').length;
    const upcoming = allGames.filter(g => g.availability === 'proximamente').length;

    document.getElementById('statTotalGames').textContent = total;
    document.getElementById('statAvailableGames').textContent = available;
    document.getElementById('statOutGames').textContent = out;
    document.getElementById('statUpcomingGames').textContent = upcoming;
}


/**
 * 5. FILTRADO Y BÚSQUEDA
 */
function filterGamesList() {
    const query = (document.getElementById('adminSearchInput').value || '').toLowerCase().trim();
    const platFilter = document.getElementById('adminPlatformFilter').value;
    const availFilter = document.getElementById('adminAvailabilityFilter').value;

    let filtered = [...allGames];

    // Filtro texto
    if (query) {
        filtered = filtered.filter(g => 
            (g.title && g.title.toLowerCase().includes(query)) ||
            (g.genre && g.genre.toLowerCase().includes(query)) ||
            (g.category && g.category.toLowerCase().includes(query))
        );
    }

    // Filtro plataforma
    if (platFilter !== 'all') {
        filtered = filtered.filter(g => g.platforms && g.platforms.includes(platFilter));
    }

    // Filtro disponibilidad
    if (availFilter !== 'all') {
        filtered = filtered.filter(g => (g.availability || 'disponible') === availFilter);
    }

    renderGamesTable(filtered);
}


/**
 * 6. RENDERIZADO DE LA TABLA
 */
function renderGamesTable(games) {
    const tbody = document.getElementById('gamesTableBody');
    const emptyBox = document.getElementById('emptyStateBox');

    if (!games || games.length === 0) {
        tbody.innerHTML = '';
        emptyBox.style.display = 'block';
        return;
    }

    emptyBox.style.display = 'none';

    tbody.innerHTML = games.map(game => {
        // Badges de plataformas
        const platBadges = (game.platforms || []).map(p => {
            const cls = p.toLowerCase();
            return `<span class="plat-badge ${cls}">${p}</span>`;
        }).join('');

        // Resumen de precios
        let priceSummaryHtml = '';
        if (game.platforms && game.platforms.includes('PS3') && game.price_ps3) {
            priceSummaryHtml += `<div class="price-item"><span>PS3:</span> <strong>$ ${Number(game.price_ps3).toLocaleString('es-AR')}</strong></div>`;
        }

        const editionsList = getGameEditionsList(game);
        const hasEditions = editionsList.length > 0;
        if (hasEditions) {
            const colors = ['#FFE500', '#4EFA90', '#60A5FA', '#F472B6', '#C084FC'];
            editionsList.forEach((ed, idx) => {
                const col = colors[idx % colors.length];
                const pPrim = Number(ed.pricePrimary) || 0;
                const pSec = ed.priceSecondary !== null && ed.priceSecondary !== undefined ? Number(ed.priceSecondary) : null;
                priceSummaryHtml += `<div class="price-item"><span style="color:${col}; font-weight:700;">${escapeHtml(ed.name)}:</span> Prim <strong>$ ${pPrim.toLocaleString('es-AR')}</strong>${pSec !== null ? ` / Sec $ ${pSec.toLocaleString('es-AR')}` : ''}</div>`;
            });
        } else {
            const hasDiffPS4 = (game.price_primary_ps4 && Number(game.price_primary_ps4) !== Number(game.price_primary)) ||
                               (game.price_secondary_ps4 && Number(game.price_secondary_ps4) !== Number(game.price_secondary));

            if (hasDiffPS4) {
                priceSummaryHtml += `<div class="price-item"><span style="color:#60A5FA;">PS4:</span> Prim <strong>$ ${Number(game.price_primary_ps4 || game.price_primary).toLocaleString('es-AR')}</strong> / Sec $ ${Number(game.price_secondary_ps4 || game.price_secondary).toLocaleString('es-AR')}</div>`;
                priceSummaryHtml += `<div class="price-item"><span style="color:#A78BFA;">PS5:</span> Prim <strong>$ ${Number(game.price_primary).toLocaleString('es-AR')}</strong> / Sec $ ${Number(game.price_secondary || 0).toLocaleString('es-AR')}</div>`;
            } else {
                if (game.price_primary) {
                    priceSummaryHtml += `<div class="price-item"><span>Primaria:</span> <strong>$ ${Number(game.price_primary).toLocaleString('es-AR')}</strong></div>`;
                }
                if (game.price_secondary) {
                    priceSummaryHtml += `<div class="price-item"><span>Secundaria:</span> $ ${Number(game.price_secondary).toLocaleString('es-AR')}</div>`;
                }
            }
        }

        if (!priceSummaryHtml) {
            priceSummaryHtml = `<span style="color: var(--text-dim); font-size: 0.8rem;">Sin precios definidos</span>`;
        }

        // Disponibilidad actual y visibilidad cuando está sin stock
        const currentAvail = game.availability || 'disponible';
        const outStockVis = getGameOutOfStockVisibility(game);

        // Tags adicionales
        let extraTags = `<span class="pill-tag pill-cat">${escapeHtml((game.category || 'JUEGO').toUpperCase())}</span>`;
        if (hasEditions) {
            extraTags += `<span class="pill-tag" style="background:rgba(255,229,0,0.16); color:#FFE500; border:1px solid rgba(255,229,0,0.35);"><i class="fa-solid fa-layer-group"></i> ${editionsList.length} EDICIONES</span>`;
        }
        if (currentAvail === 'sin_stock') {
            if (outStockVis === 'ocultar') {
                extraTags += `<span class="pill-tag" style="background:rgba(239,68,68,0.18); color:#FCA5A5; border:1px solid rgba(239,68,68,0.45);"><i class="fa-solid fa-eye-slash"></i> OCULTO EN CATÁLOGO</span>`;
            } else {
                extraTags += `<span class="pill-tag" style="background:rgba(253,224,71,0.14); color:#FDE047; border:1px solid rgba(253,224,71,0.35);"><i class="fa-solid fa-eye"></i> VISIBLE (SIN STOCK)</span>`;
            }
        }
        if (game.is_offer) extraTags += `<span class="pill-tag pill-offer">OFERTA ${escapeHtml(game.discount || '')}</span>`;
        if (game.is_featured) extraTags += `<span class="pill-tag pill-featured">DESTACADO</span>`;

        const sinStockVisibilitySelectHtml = currentAvail === 'sin_stock' ? `
            <select class="sin-stock-vis-select" onchange="changeOutOfStockVisibility(${game.id}, this.value, this)" title="Elegir si se muestra u oculta del catálogo público cuando está sin stock" style="margin-top: 6px; width: 100%; padding: 5px 8px; border-radius: 6px; background: rgba(15, 23, 42, 0.92); border: 1px solid ${outStockVis === 'ocultar' ? 'rgba(239,68,68,0.55)' : 'rgba(253,224,71,0.45)'}; color: ${outStockVis === 'ocultar' ? '#FCA5A5' : '#FDE047'}; font-size: 0.74rem; font-weight: 700; cursor: pointer;">
                <option value="mostrar" ${outStockVis === 'mostrar' ? 'selected' : ''}>👁️ Mostrar en el catálogo</option>
                <option value="ocultar" ${outStockVis === 'ocultar' ? 'selected' : ''}>🙈 No mostrar en el catálogo</option>
            </select>
        ` : '';

        return `
            <tr data-id="${game.id}">
                <td>
                    <img src="${getImageUrl(game.image, game.title)}" alt="${escapeHtml(game.title)}" class="game-thumb" loading="lazy" onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';">
                </td>
                <td>
                    <div class="game-title-text">${escapeHtml(game.title)}</div>
                    <div class="game-meta-tags">${extraTags}</div>
                </td>
                <td>
                    <div class="plat-badges">${platBadges}</div>
                </td>
                <td>
                    <div class="price-cell-box">${priceSummaryHtml}</div>
                </td>
                <td>
                    <select class="availability-select ${currentAvail}" onchange="changeAvailability(${game.id}, this.value, this)">
                        <option value="disponible" ${currentAvail === 'disponible' ? 'selected' : ''}>🟢 Disponible</option>
                        <option value="sin_stock" ${currentAvail === 'sin_stock' ? 'selected' : ''}>🔴 Sin Stock</option>
                        <option value="proximamente" ${currentAvail === 'proximamente' ? 'selected' : ''}>🟣 Próximamente</option>
                    </select>
                    ${sinStockVisibilitySelectHtml}
                </td>
                <td style="text-align: right;">
                    <div class="action-buttons" style="justify-content: flex-end;">
                        <button type="button" class="btn-action-icon" onclick="copyAdminGameShareLink(${game.id})" title="Copiar link directo de este juego" style="color: #38BDF8;">
                            <i class="fa-solid fa-link"></i>
                        </button>
                        <button type="button" class="btn-action-icon edit" onclick="openGameModal(${game.id})" title="Editar juego">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button type="button" class="btn-action-icon delete" onclick="confirmDeleteGame(${game.id})" title="Eliminar juego">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}


/**
 * 7. CAMBIO RÁPIDO DE DISPONIBILIDAD Y VISIBILIDAD SIN STOCK DIRECTO DESDE LA TABLA
 */
async function persistAdminOverridesToSupabase(sb) {
    try {
        try { localStorage.setItem('zd_admin_prices', JSON.stringify(window.ADMIN_CUSTOM_PRICES || {})); } catch (e) {}
        if (!sb) return;
        const { data: existingPrices } = await sb
            .from('games')
            .select('id')
            .eq('title', '__admin_overrides__');

        const payload = {
            title: '__admin_overrides__',
            category: 'prices_config',
            description: JSON.stringify(window.ADMIN_CUSTOM_PRICES || {}),
            image: 'zd-logo-full.png',
            platforms: ['PS4', 'PS5'],
            price_primary: 0,
            availability: 'disponible',
            updated_at: new Date().toISOString()
        };

        if (Array.isArray(existingPrices) && existingPrices.length > 0) {
            await sb.from('games').update(payload).eq('title', '__admin_overrides__');
        } else {
            await sb.from('games').insert([payload]);
        }
    } catch (e) {
        console.warn("Aviso al persistir overrides de admin:", e);
    }
}

async function changeAvailability(gameId, newStatus, selectElement) {
    const sb = initSupabase();
    if (!sb) return;

    if (selectElement) selectElement.disabled = true;

    try {
        const game = allGames.find(g => Number(g.id) === Number(gameId));
        let { data: updatedRows, error } = await sb
            .from('games')
            .update({ availability: newStatus, updated_at: new Date().toISOString() })
            .eq('id', gameId)
            .select('id');

        if (!error && (!updatedRows || updatedRows.length === 0) && game && game.title) {
            const resByTitle = await sb
                .from('games')
                .update({ availability: newStatus, updated_at: new Date().toISOString() })
                .ilike('title', game.title)
                .select('id');
            error = resByTitle.error;
        }

        // Actualizar datos en memoria y en ADMIN_CUSTOM_PRICES
        if (game) {
            game.availability = newStatus;
            if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
            const titleKey = (game.title || '').toLowerCase().trim();
            const normKeyVal = normalizeCatalogKey(game.title || '');
            const existingOverride = window.ADMIN_CUSTOM_PRICES[titleKey] || (normKeyVal ? window.ADMIN_CUSTOM_PRICES[normKeyVal] : null) || getUpdatedPriceForGame(game) || {};
            const updatedEntry = {
                ...existingOverride,
                availability: newStatus,
                out_of_stock_visibility: existingOverride.out_of_stock_visibility || game.out_of_stock_visibility || 'mostrar',
                manual_after_nav26: true
            };
            window.ADMIN_CUSTOM_PRICES[titleKey] = updatedEntry;
            if (normKeyVal) window.ADMIN_CUSTOM_PRICES[normKeyVal] = updatedEntry;
            await persistAdminOverridesToSupabase(sb);
        }

        updateMetrics();
        filterGamesList();
        showToast(`Estado de "${game ? game.title : 'juego'}" actualizado a ${newStatus.replace('_', ' ').toUpperCase()}`, "success");
    } catch (err) {
        showToast("Error de conexión al actualizar estado", "error");
    } finally {
        if (selectElement) selectElement.disabled = false;
    }
}

async function changeOutOfStockVisibility(gameId, visibilityMode, selectElement) {
    const sb = initSupabase();
    if (selectElement) selectElement.disabled = true;

    try {
        const game = allGames.find(g => Number(g.id) === Number(gameId));
        if (!game) return;

        const mode = visibilityMode === 'ocultar' ? 'ocultar' : 'mostrar';
        game.out_of_stock_visibility = mode;

        if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
        const titleKey = (game.title || '').toLowerCase().trim();
        const normKeyVal = normalizeCatalogKey(game.title || '');
        const existingOverride = window.ADMIN_CUSTOM_PRICES[titleKey] || (normKeyVal ? window.ADMIN_CUSTOM_PRICES[normKeyVal] : null) || getUpdatedPriceForGame(game) || {};
        const updatedEntry = {
            ...existingOverride,
            availability: game.availability || 'sin_stock',
            out_of_stock_visibility: mode,
            manual_after_nav26: true
        };
        window.ADMIN_CUSTOM_PRICES[titleKey] = updatedEntry;
        if (normKeyVal) window.ADMIN_CUSTOM_PRICES[normKeyVal] = updatedEntry;

        await persistAdminOverridesToSupabase(sb);
        filterGamesList();
        showToast(
            mode === 'ocultar'
                ? `"${game.title}" se ocultó del catálogo público (sigue disponible en el panel)`
                : `"${game.title}" ahora se muestra en el catálogo con el aviso «Sin stock»`,
            "success"
        );
    } catch (err) {
        showToast("Error al actualizar visibilidad sin stock", "error");
    } finally {
        if (selectElement) selectElement.disabled = false;
    }
}


/**
 * 8. MODAL DE CREACIÓN / EDICIÓN Y GESTOR DINÁMICO DE EDICIONES
 */
function syncModalEditionsFromInputs() {
    const container = document.getElementById('editionsRowsContainer');
    if (!container) return currentModalEditions;
    const rows = Array.from(container.querySelectorAll('.admin-edition-row'));
    if (rows.length === 0) return currentModalEditions;

    currentModalEditions = rows.map((row, idx) => {
        const nameInput = row.querySelector('.ed-name-input');
        const primInput = row.querySelector('.ed-prim-input');
        const secInput = row.querySelector('.ed-sec-input');
        const imgInput = row.querySelector('.ed-img-input');
        const name = (nameInput ? nameInput.value : '').trim();
        const key = row.getAttribute('data-ed-key') || ('ed_' + idx + '_' + name.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
        const primVal = primInput && primInput.value !== '' ? Number(primInput.value) : '';
        const secVal = secInput && secInput.value !== '' ? Number(secInput.value) : '';
        const imgVal = imgInput ? imgInput.value.trim() : '';
        return {
            key,
            name,
            pricePrimary: primVal,
            priceSecondary: secVal,
            image: imgVal
        };
    });
    return currentModalEditions;
}

function renderAdminEditionRows() {
    const container = document.getElementById('editionsRowsContainer');
    if (!container) return;

    if (!Array.isArray(currentModalEditions) || currentModalEditions.length === 0) {
        currentModalEditions = [
            { key: 'standard', name: 'Standard Edition', pricePrimary: '', priceSecondary: '', image: '' },
            { key: 'deluxe', name: 'Deluxe Edition', pricePrimary: '', priceSecondary: '', image: '' }
        ];
    }

    container.innerHTML = currentModalEditions.map((ed, idx) => `
        <div class="admin-edition-row" data-ed-key="${escapeHtml(ed.key || ('ed_' + idx))}" style="display: flex; flex-direction: column; gap: 8px; background: rgba(15, 23, 42, 0.75); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 10px;">
            <div style="display: grid; grid-template-columns: 1.4fr 1fr 1fr auto; gap: 8px; align-items: end;">
                <div>
                    <label class="form-label" style="font-size: 0.74rem; margin-bottom: 4px; color: var(--color-primary);">Nombre de la Edición #${idx + 1}</label>
                    <input type="text" class="form-control ed-name-input" value="${escapeHtml(ed.name || '')}" placeholder="Ej: Standard Edition, Deluxe Edition..." style="padding: 8px 10px; font-size: 0.85rem;">
                </div>
                <div>
                    <label class="form-label" style="font-size: 0.74rem; margin-bottom: 4px;">Primaria ($)</label>
                    <input type="number" class="form-control ed-prim-input" value="${ed.pricePrimary !== null && ed.pricePrimary !== undefined && ed.pricePrimary !== '' ? ed.pricePrimary : ''}" placeholder="Ej: 45000" min="0" style="padding: 8px 10px; font-size: 0.85rem;">
                </div>
                <div>
                    <label class="form-label" style="font-size: 0.74rem; margin-bottom: 4px;">Secundaria ($)</label>
                    <input type="number" class="form-control ed-sec-input" value="${ed.priceSecondary !== null && ed.priceSecondary !== undefined && ed.priceSecondary !== '' ? ed.priceSecondary : ''}" placeholder="Ej: 31500" min="0" style="padding: 8px 10px; font-size: 0.85rem;">
                </div>
                <div>
                    <button type="button" class="btn-action-icon delete" onclick="removeAdminEditionRow(${idx})" title="Quitar esta edición" style="height: 36px; width: 36px;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <div style="flex: 1;">
                    <label class="form-label" style="font-size: 0.72rem; margin-bottom: 3px; color: var(--text-dim);"><i class="fa-regular fa-image"></i> Portada propia de esta edición (opcional — si queda vacío usa la portada general)</label>
                    <input type="text" class="form-control ed-img-input" value="${escapeHtml(ed.image || '')}" placeholder="Pegá la URL oficial de la portada de esta edición..." style="padding: 6px 10px; font-size: 0.8rem;"
                        oninput="const p = this.closest('.admin-edition-row').querySelector('.ed-img-preview'); if (p) { p.src = this.value.trim() || '${FALLBACK_IMAGE}'; p.style.display = this.value.trim() ? 'block' : 'none'; }">
                </div>
                <img class="ed-img-preview" src="${ed.image ? escapeHtml(getImageUrl(ed.image, ed.name)) : FALLBACK_IMAGE}" alt="" style="width: 56px; height: 36px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(255,255,255,0.15); display: ${ed.image ? 'block' : 'none'}; margin-top: 16px;" onerror="this.style.display='none'">
            </div>
        </div>
    `).join('');
}

function addAdminEditionRow(defaultName = '', defaultPrim = '', defaultSec = '') {
    syncModalEditionsFromInputs();
    const nextNum = currentModalEditions.length + 1;
    const suggestedNames = ['Standard Edition', 'Deluxe Edition', 'Ultimate Edition', 'Gold Edition'];
    const nameToUse = defaultName || suggestedNames[nextNum - 1] || `Edición ${nextNum}`;
    currentModalEditions.push({
        key: 'ed_' + Date.now() + '_' + nextNum,
        name: nameToUse,
        pricePrimary: defaultPrim,
        priceSecondary: defaultSec
    });
    renderAdminEditionRows();
}

function removeAdminEditionRow(index) {
    syncModalEditionsFromInputs();
    if (currentModalEditions.length <= 1) {
        showToast("Debe haber al menos una edición mientras el modo de ediciones esté activo, o podés desactivar la casilla de ediciones.", "error");
        return;
    }
    currentModalEditions.splice(index, 1);
    renderAdminEditionRows();
}

function toggleEditionsMode(enabled, syncInputsFirst = true) {
    const chk = document.getElementById('formHasEditions');
    if (chk) chk.checked = Boolean(enabled);

    if (syncInputsFirst) {
        syncModalEditionsFromInputs();
    }

    const editionsManager = document.getElementById('editionsManagerSection');
    const ps5Section = document.getElementById('pricesPS5Section');
    const ps4Section = document.getElementById('pricesPS4Section');
    const ultSection = document.getElementById('pricesUltimateEditionSection');

    if (editionsManager) {
        editionsManager.style.display = enabled ? 'block' : 'none';
    }
    if (ultSection) {
        ultSection.style.display = 'none';
    }
    if (ps5Section) {
        ps5Section.style.display = enabled ? 'none' : '';
    }
    if (ps4Section) {
        ps4Section.style.display = enabled ? 'none' : '';
    }

    if (enabled) {
        const primVal = document.getElementById('formPricePrimary')?.value;
        const secVal = document.getElementById('formPriceSecondary')?.value;
        if ((!currentModalEditions || currentModalEditions.length === 0) || (currentModalEditions.length === 2 && !currentModalEditions[0].pricePrimary && primVal)) {
            currentModalEditions = [
                { key: 'standard', name: 'Standard Edition', pricePrimary: primVal || '', priceSecondary: secVal || '' },
                { key: 'deluxe', name: 'Deluxe Edition', pricePrimary: '', priceSecondary: '' }
            ];
        }
        renderAdminEditionRows();
    }
}

function setSinStockVisibilityRadio(mode) {
    const val = mode === 'ocultar' ? 'ocultar' : 'mostrar';
    const radios = document.querySelectorAll('input[name="formSinStockVisibility"]');
    radios.forEach(r => {
        r.checked = (r.value === val);
    });
    updateSinStockVisibilityUi();
}

function updateSinStockVisibilityUi() {
    const selected = document.querySelector('input[name="formSinStockVisibility"]:checked');
    const val = selected ? selected.value : 'mostrar';
    const optMostrar = document.getElementById('optSinStockMostrar');
    const optOcultar = document.getElementById('optSinStockOcultar');
    if (optMostrar) optMostrar.classList.toggle('selected', val === 'mostrar');
    if (optOcultar) optOcultar.classList.toggle('selected', val === 'ocultar');
}

function openGameModal(gameId = null) {
    const form = document.getElementById('gameForm');
    form.reset();
    selectedCoverFile = null;
    document.getElementById('uploadFileNameHint').textContent = '';

    const titleEl = document.getElementById('modalFormTitle');
    const idInput = document.getElementById('formGameId');
    let editingEditionsGame = false;

    if (gameId) {
        const game = allGames.find(g => Number(g.id) === Number(gameId));
        if (!game) return;

        const existingEditions = getGameEditionsList(game);
        editingEditionsGame = existingEditions.length > 0;
        titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Editar: ${escapeHtml(game.title)}`;
        idInput.value = game.id;

        document.getElementById('formTitle').value = game.title || '';
        document.getElementById('formCategory').value = game.category || 'accion';
        
        // Plataformas
        const plats = game.platforms || [];
        setCheckbox('checkPS5', plats.includes('PS5'));
        setCheckbox('checkPS4', plats.includes('PS4'));
        setCheckbox('checkPS3', plats.includes('PS3'));

        // Disponibilidad y comportamiento sin stock
        setAvailabilityRadio(game.availability || 'disponible');
        setSinStockVisibilityRadio(getGameOutOfStockVisibility(game));

        // Precios y Ediciones
        document.getElementById('formPricePrimary').value = game.price_primary || '';
        document.getElementById('formPriceSecondary').value = game.price_secondary || '';
        document.getElementById('formPricePrimaryPS4').value = game.price_primary_ps4 || '';
        document.getElementById('formPriceSecondaryPS4').value = game.price_secondary_ps4 || '';
        document.getElementById('formPricePS3').value = game.price_ps3 || '';

        if (editingEditionsGame) {
            currentModalEditions = existingEditions.map(ed => ({ ...ed }));
        } else {
            currentModalEditions = [
                { key: 'standard', name: 'Standard Edition', pricePrimary: game.price_primary || '', priceSecondary: game.price_secondary || '' },
                { key: 'deluxe', name: 'Deluxe Edition', pricePrimary: '', priceSecondary: '' }
            ];
        }
        renderAdminEditionRows();
        toggleEditionsMode(editingEditionsGame, false);

        // Oferta
        const isOffer = Boolean(game.is_offer);
        document.getElementById('formIsOffer').checked = isOffer;
        toggleOfferInputs(isOffer);
        document.getElementById('formOldPricePrimary').value = game.old_price_primary || '';
        document.getElementById('formDiscount').value = game.discount || '';

        // Destacado
        document.getElementById('formIsFeatured').checked = Boolean(game.is_featured);

        // Portada
        const resolvedCover = resolveGameCover(game.image, game.title, game.id);
        document.getElementById('formImageUrl').value = resolvedCover || '';
        updateCoverPreview(resolvedCover || '', game.title);

        // Detalles
        document.getElementById('formGenre').value = game.genre || '';
        document.getElementById('formLanguages').value = game.languages || 'Español, Inglés';
        document.getElementById('formSize').value = game.size || '';
        document.getElementById('formDescription').value = game.description || '';

    } else {
        titleEl.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Agregar Nuevo Juego`;
        idInput.value = '';

        // Valores por defecto
        setCheckbox('checkPS5', true);
        setCheckbox('checkPS4', true);
        setCheckbox('checkPS3', false);
        setAvailabilityRadio('disponible');
        setSinStockVisibilityRadio('mostrar');
        currentModalEditions = [
            { key: 'standard', name: 'Standard Edition', pricePrimary: '', priceSecondary: '' },
            { key: 'deluxe', name: 'Deluxe Edition', pricePrimary: '', priceSecondary: '' }
        ];
        renderAdminEditionRows();
        toggleEditionsMode(false, false);
        toggleOfferInputs(false);
        updateCoverPreview('');
    }

    updatePriceInputsVisibility(editingEditionsGame);
    document.getElementById('gameEditModal').classList.add('active');
}

function closeGameModal() {
    document.getElementById('gameEditModal').classList.remove('active');
}

function setCheckbox(id, checked) {
    const el = document.getElementById(id);
    if (el) {
        el.checked = checked;
        togglePlatformChip(el);
    }
}

function togglePlatformChip(input) {
    const parent = input.closest('.platform-chip');
    if (parent) {
        if (input.checked) parent.classList.add('checked');
        else parent.classList.remove('checked');
    }
}

function updatePriceInputsVisibility(forceEditionsMode = null) {
    const ps3Checked = document.getElementById('checkPS3').checked;
    const ps3Section = document.getElementById('pricesPS3Section');
    if (ps3Section) {
        ps3Section.style.display = ps3Checked ? 'block' : 'none';
    }
    const hasEditionsChecked = forceEditionsMode !== null
        ? Boolean(forceEditionsMode)
        : Boolean(document.getElementById('formHasEditions')?.checked);
    toggleEditionsMode(hasEditionsChecked, false);
}

function setAvailabilityRadio(val) {
    const radios = document.querySelectorAll('input[name="formAvailability"]');
    radios.forEach(r => {
        r.checked = (r.value === val);
    });
    updateAvailabilityRadioUi();
}

function updateAvailabilityRadioUi() {
    const selected = document.querySelector('input[name="formAvailability"]:checked');
    const val = selected ? selected.value : 'disponible';
    
    document.querySelectorAll('#optDispo, #optStock, #optProxi').forEach(opt => opt.classList.remove('selected'));
    
    if (val === 'disponible') document.getElementById('optDispo')?.classList.add('selected');
    if (val === 'sin_stock') document.getElementById('optStock')?.classList.add('selected');
    if (val === 'proximamente') document.getElementById('optProxi')?.classList.add('selected');

    const sinStockBox = document.getElementById('sinStockVisibilityBox');
    if (sinStockBox) {
        sinStockBox.style.display = (val === 'sin_stock') ? 'block' : 'none';
    }
}

function toggleOfferInputs(isOffer) {
    const box = document.getElementById('offerInputsBox');
    if (box) {
        box.style.display = isOffer ? 'flex' : 'none';
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        selectedCoverFile = file;
        document.getElementById('uploadFileNameHint').textContent = file.name;
        
        // Vista previa con FileReader local
        const reader = new FileReader();
        reader.onload = (event) => {
            updateCoverPreview(event.target.result);
        };
        reader.readAsDataURL(file);
    }
}

function updateCoverPreview(src, title) {
    const img = document.getElementById('coverPreviewImg');
    const icon = document.getElementById('coverPlaceholderIcon');

    const resolved = resolveGameCover(src, title);
    if (resolved && resolved.trim() !== '') {
        img.onerror = () => {
            img.onerror = null;
            img.src = FALLBACK_IMAGE;
        };
        img.src = getImageUrl(resolved, title);
        img.style.display = 'block';
        icon.style.display = 'none';
    } else {
        img.style.display = 'none';
        icon.style.display = 'block';
    }
}


/**
 * 9. GUARDAR / ACTUALIZAR JUEGO
 */
async function saveGame(e) {
    e.preventDefault();
    const sb = initSupabase();
    if (!sb) return;

    const btn = document.getElementById('btnSaveGame');
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Guardando...`;

    try {
        const gameId = document.getElementById('formGameId').value;
        const title = document.getElementById('formTitle').value.trim();

        // Plataformas seleccionadas
        const platforms = [];
        if (document.getElementById('checkPS5').checked) platforms.push('PS5');
        if (document.getElementById('checkPS4').checked) platforms.push('PS4');
        if (document.getElementById('checkPS3').checked) platforms.push('PS3');

        if (platforms.length === 0) {
            showToast("Seleccioná al menos una plataforma (PS5, PS4 o PS3)", "error");
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Guardar Cambios`;
            return;
        }

        // Estado de disponibilidad y visibilidad cuando está Sin Stock
        const availRadio = document.querySelector('input[name="formAvailability"]:checked');
        const availability = availRadio ? availRadio.value : 'disponible';
        const sinStockVisRadio = document.querySelector('input[name="formSinStockVisibility"]:checked');
        const outOfStockVisibility = sinStockVisRadio ? sinStockVisRadio.value : 'mostrar';

        // Ediciones configuradas desde el gestor dinámico
        const hasEditions = Boolean(document.getElementById('formHasEditions')?.checked);
        let validatedEditions = [];
        if (hasEditions) {
            syncModalEditionsFromInputs();
            validatedEditions = currentModalEditions
                .map((ed, idx) => normalizeEditionItem(ed, idx))
                .filter(Boolean);
            if (validatedEditions.length === 0) {
                showToast("Agregá al menos una edición con su nombre y precio, o desactivá la opción de ediciones.", "error");
                btn.disabled = false;
                btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Guardar Cambios`;
                return;
            }
        }

        // Manejo de la imagen: si el usuario subió un archivo, lo guardamos en Supabase Storage
        let imageUrl = document.getElementById('formImageUrl').value.trim();

        if (selectedCoverFile) {
            btn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up fa-spin"></i> Subiendo imagen...`;
            const fileExt = selectedCoverFile.name.split('.').pop();
            const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
            const filePath = `covers/${fileName}`;

            const { data: uploadData, error: uploadError } = await sb.storage
                .from(SUPABASE_CONFIG.storageBucket)
                .upload(filePath, selectedCoverFile, { upsert: true });

            if (uploadError) {
                console.error("Error al subir portada:", uploadError);
                showToast("No se pudo subir la portada: " + uploadError.message, "error");
            } else {
                const { data: publicUrlData } = sb.storage
                    .from(SUPABASE_CONFIG.storageBucket)
                    .getPublicUrl(filePath);
                
                if (publicUrlData && publicUrlData.publicUrl) {
                    imageUrl = publicUrlData.publicUrl;
                }
            }
        }

        if (!imageUrl) {
            imageUrl = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80';
        }

        const primaryPriceVal = hasEditions
            ? (Number(validatedEditions[0].pricePrimary) || 0)
            : (parseNumber(document.getElementById('formPricePrimary').value) || 0);
        const secondaryPriceVal = hasEditions
            ? (validatedEditions[0].priceSecondary !== null ? Number(validatedEditions[0].priceSecondary) : null)
            : parseNumber(document.getElementById('formPriceSecondary').value);
        const ps4PrimaryVal = hasEditions
            ? (validatedEditions[1] ? Number(validatedEditions[1].pricePrimary) : null)
            : parseNumber(document.getElementById('formPricePrimaryPS4').value);
        const ps4SecondaryVal = hasEditions
            ? (validatedEditions[1] && validatedEditions[1].priceSecondary !== null ? Number(validatedEditions[1].priceSecondary) : null)
            : parseNumber(document.getElementById('formPriceSecondaryPS4').value);

        // Construcción del objeto de juego
        const gamePayload = {
            title: title,
            platforms: platforms,
            category: document.getElementById('formCategory').value,
            availability: availability,
            price_primary: primaryPriceVal,
            price_secondary: secondaryPriceVal,
            price_primary_ps4: ps4PrimaryVal,
            price_secondary_ps4: ps4SecondaryVal,
            price_ps3: parseNumber(document.getElementById('formPricePS3').value),
            is_offer: document.getElementById('formIsOffer').checked,
            old_price_primary: parseNumber(document.getElementById('formOldPricePrimary').value),
            discount: document.getElementById('formDiscount').value.trim() || null,
            is_featured: document.getElementById('formIsFeatured').checked,
            image: imageUrl,
            genre: document.getElementById('formGenre').value.trim(),
            languages: document.getElementById('formLanguages').value.trim(),
            size: document.getElementById('formSize').value.trim(),
            description: document.getElementById('formDescription').value.trim(),
            updated_at: new Date().toISOString()
        };

        let resultError = null;

        if (gameId) {
            const { data: updatedById, error } = await sb
                .from('games')
                .update(gamePayload)
                .eq('id', gameId)
                .select('id');
            resultError = error;

            if (!resultError && (!updatedById || updatedById.length === 0)) {
                const { data: updatedByTitle, error: titleErr } = await sb
                    .from('games')
                    .update(gamePayload)
                    .ilike('title', title)
                    .select('id');
                if (!titleErr && (!updatedByTitle || updatedByTitle.length === 0)) {
                    const { error: insErr } = await sb.from('games').insert([gamePayload]);
                    resultError = insErr;
                } else {
                    resultError = titleErr;
                }
            }
        } else {
            const { error } = await sb
                .from('games')
                .insert([gamePayload]);
            resultError = error;
        }

        // Guardar precios, ediciones y visibilidad sin stock en ADMIN_CUSTOM_PRICES (y en __admin_overrides__ en Supabase)
        if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
        const titleKey = (gamePayload.title || '').toLowerCase().trim();
        const normKeyVal = normalizeCatalogKey(gamePayload.title);
        const customPriceEntry = {
            price_primary: gamePayload.price_primary,
            price_secondary: gamePayload.price_secondary,
            price_primary_ps4: hasEditions ? null : gamePayload.price_primary_ps4,
            price_secondary_ps4: hasEditions ? null : gamePayload.price_secondary_ps4,
            is_offer: gamePayload.is_offer,
            old_price_primary: gamePayload.old_price_primary,
            discount: gamePayload.discount,
            availability: gamePayload.availability,
            out_of_stock_visibility: outOfStockVisibility,
            has_editions: hasEditions,
            editions_list: hasEditions ? validatedEditions : [],
            deleted: false,
            manual_after_nav26: true
        };
        if (hasEditions && validatedEditions.length >= 2) {
            customPriceEntry.price_primary_ultimate = validatedEditions[1].pricePrimary;
            customPriceEntry.price_secondary_ultimate = validatedEditions[1].priceSecondary;
        }
        window.ADMIN_CUSTOM_PRICES[titleKey] = customPriceEntry;
        if (normKeyVal) window.ADMIN_CUSTOM_PRICES[normKeyVal] = customPriceEntry;

        await persistAdminOverridesToSupabase(sb);

        // Si el juego dejó de estar en oferta desde el modal, quitarlo también de OFERTAS_SHOWCASE_DATA
        if (!gamePayload.is_offer && typeof OFERTAS_SHOWCASE_DATA !== 'undefined' && Array.isArray(OFERTAS_SHOWCASE_DATA)) {
            const beforeLen = OFERTAS_SHOWCASE_DATA.length;
            OFERTAS_SHOWCASE_DATA = OFERTAS_SHOWCASE_DATA.filter(c => {
                if (gameId && String(c.id) === String(gameId)) return false;
                const cTitle = (c.title || '').toLowerCase().trim();
                const cNorm = normalizeCatalogKey(c.title || '');
                if (cTitle && cTitle === titleKey) return false;
                if (cNorm && normKeyVal && cNorm === normKeyVal) return false;
                return true;
            });
            if (OFERTAS_SHOWCASE_DATA.length !== beforeLen) {
                try { localStorage.setItem('zd_offers_showcase', JSON.stringify(OFERTAS_SHOWCASE_DATA)); } catch (e) {}
                try {
                    await sb.from('games').update({
                        description: JSON.stringify(OFERTAS_SHOWCASE_DATA),
                        updated_at: new Date().toISOString()
                    }).eq('title', '__offers_showcase__');
                } catch (e) {}
            }
        }

        if (resultError) {
            showToast("Error al guardar en tabla principal: " + resultError.message, "error");
        } else {
            const savedTitleNorm = (gamePayload.title || '').toLowerCase().trim();
            if (window.DELETED_GAMES_LIST && window.DELETED_GAMES_LIST.length > 0) {
                const hadDeleted = window.DELETED_GAMES_LIST.some(t => {
                    const tn = String(t || '').toLowerCase().trim();
                    return tn === savedTitleNorm || (normKeyVal && normalizeCatalogKey(tn) === normKeyVal);
                });
                if (hadDeleted) {
                    window.DELETED_GAMES_LIST = window.DELETED_GAMES_LIST.filter(t => {
                        const tn = String(t || '').toLowerCase().trim();
                        return tn !== savedTitleNorm && (!normKeyVal || normalizeCatalogKey(tn) !== normKeyVal);
                    });
                    try { localStorage.setItem('zd_deleted_games', JSON.stringify(window.DELETED_GAMES_LIST)); } catch(e) {}
                    try {
                        await sb.from('games').update({
                            description: JSON.stringify(window.DELETED_GAMES_LIST),
                            updated_at: new Date().toISOString()
                        }).eq('title', '__deleted_games__');
                    } catch(e) {}
                }
            }

            showToast(gameId ? "¡Juego actualizado con éxito!" : "¡Juego agregado al catálogo con éxito!", "success");
            closeGameModal();
            await loadGames();
        }

    } catch (err) {
        showToast("Error inesperado: " + err.message, "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Guardar Cambios`;
    }
}


/**
 * 10. ELIMINAR JUEGO (CON CONFIRMACIÓN OBLIGATORIA)
 */
function confirmDeleteGame(id, title) {
    currentGameToDelete = id;
    let resolvedTitle = title;
    if (!resolvedTitle) {
        const found = allGames.find(g => String(g.id) === String(id));
        resolvedTitle = found ? found.title : `ID #${id}`;
    }
    document.getElementById('deleteGameTitle').textContent = `"${resolvedTitle}"`;
    document.getElementById('deleteConfirmModal').classList.add('active');
}

function closeDeleteModal() {
    currentGameToDelete = null;
    document.getElementById('deleteConfirmModal').classList.remove('active');
}

async function executeDeleteGame() {
    if (!currentGameToDelete) return;
    const sb = initSupabase();
    if (!sb) return;

    const btn = document.getElementById('btnConfirmDelete');
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Eliminando...`;

    try {
        const targetIdStr = String(currentGameToDelete);
        const targetGame = allGames.find(g => String(g.id) === targetIdStr);
        const targetTitle = targetGame ? (targetGame.title || '').trim() : null;
        const targetRawTitle = targetGame ? (targetGame.rawTitle || '').trim() : null;
        const targetNormKey = targetTitle ? normalizeCatalogKey(targetTitle) : '';

        // Identificar todas las filas en memoria que correspondan al mismo juego (por ID o clave normalizada)
        const matchingGames = allGames.filter(g => {
            if (String(g.id) === targetIdStr) return true;
            if (targetTitle && (g.title || '').toLowerCase().trim() === targetTitle.toLowerCase()) return true;
            if (targetNormKey && normalizeCatalogKey(g.title || '') === targetNormKey) return true;
            return false;
        });

        const idsToDelete = Array.from(new Set([
            currentGameToDelete,
            ...matchingGames.map(g => g.id).filter(Boolean)
        ]));

        // 1. Marcar como eliminado (UPDATE siempre permitido por RLS) y borrar de Supabase por todos los IDs coincidentes
        for (const delId of idsToDelete) {
            if (delId !== undefined && delId !== null && String(delId).trim() !== '') {
                await sb.from('games').update({
                    availability: 'eliminado',
                    category: 'deleted_game',
                    is_offer: false,
                    old_price_primary: null,
                    discount: null,
                    updated_at: new Date().toISOString()
                }).eq('id', delId);
                await sb.from('games').delete().eq('id', delId);
            }
        }

        // 2. Si tiene título, asegurar actualización/borrado en Supabase y persistir en __deleted_games__ y __admin_overrides__
        if (targetTitle) {
            await sb.from('games').update({
                availability: 'eliminado',
                category: 'deleted_game',
                is_offer: false,
                old_price_primary: null,
                discount: null,
                updated_at: new Date().toISOString()
            }).ilike('title', targetTitle);
            await sb.from('games').delete().ilike('title', targetTitle);
            if (targetRawTitle && targetRawTitle.toLowerCase() !== targetTitle.toLowerCase()) {
                await sb.from('games').update({
                    availability: 'eliminado',
                    category: 'deleted_game',
                    is_offer: false,
                    old_price_primary: null,
                    discount: null,
                    updated_at: new Date().toISOString()
                }).ilike('title', targetRawTitle);
                await sb.from('games').delete().ilike('title', targetRawTitle);
            }

            if (!window.DELETED_GAMES_LIST) window.DELETED_GAMES_LIST = [];
            const normTitle = targetTitle.toLowerCase().trim();
            const titlesToRecord = [targetTitle];
            if (targetRawTitle && targetRawTitle.toLowerCase().trim() !== normTitle) {
                titlesToRecord.push(targetRawTitle);
            }
            titlesToRecord.forEach(tToRec => {
                const low = tToRec.toLowerCase().trim();
                if (low && !window.DELETED_GAMES_LIST.some(t => String(t || '').toLowerCase().trim() === low)) {
                    window.DELETED_GAMES_LIST.push(tToRec);
                }
            });
            try { localStorage.setItem('zd_deleted_games', JSON.stringify(window.DELETED_GAMES_LIST)); } catch(e) {}

            // Marcar también como deleted: true e is_offer: false en ADMIN_CUSTOM_PRICES (__admin_overrides__)
            if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
            const prevOverride = window.ADMIN_CUSTOM_PRICES[normTitle] || (targetNormKey ? window.ADMIN_CUSTOM_PRICES[targetNormKey] : {}) || {};
            const deletedOverrideEntry = {
                ...prevOverride,
                deleted: true,
                is_offer: false,
                old_price_primary: null,
                discount: null
            };
            window.ADMIN_CUSTOM_PRICES[normTitle] = deletedOverrideEntry;
            if (targetNormKey) window.ADMIN_CUSTOM_PRICES[targetNormKey] = deletedOverrideEntry;
            if (targetRawTitle) window.ADMIN_CUSTOM_PRICES[targetRawTitle.toLowerCase().trim()] = deletedOverrideEntry;

            await persistAdminOverridesToSupabase(sb);

            // Persistir __deleted_games__ en Supabase
            try {
                const { data: existingDeleted } = await sb
                    .from('games')
                    .select('id')
                    .eq('title', '__deleted_games__');

                const payload = {
                    title: '__deleted_games__',
                    category: 'deleted_config',
                    description: JSON.stringify(window.DELETED_GAMES_LIST),
                    image: 'zd-logo-full.png',
                    platforms: ['PS4', 'PS5'],
                    price_primary: 0,
                    availability: 'disponible',
                    updated_at: new Date().toISOString()
                };

                if (Array.isArray(existingDeleted) && existingDeleted.length > 0) {
                    await sb.from('games').update(payload).eq('title', '__deleted_games__');
                } else {
                    await sb.from('games').insert([payload]);
                }
            } catch(e) {
                console.warn("Aviso al guardar lista de eliminados en Supabase:", e);
            }

            // Quitar de OFERTAS_SHOWCASE_DATA si estaba en el carrusel
            if (typeof OFERTAS_SHOWCASE_DATA !== 'undefined' && Array.isArray(OFERTAS_SHOWCASE_DATA)) {
                OFERTAS_SHOWCASE_DATA = OFERTAS_SHOWCASE_DATA.filter(c => {
                    if (idsToDelete.some(idVal => String(c.id) === String(idVal))) return false;
                    const cTitle = (c.title || '').toLowerCase().trim();
                    const cNorm = normalizeCatalogKey(c.title || '');
                    if (cTitle === normTitle) return false;
                    if (targetNormKey && cNorm === targetNormKey) return false;
                    return true;
                });
                await saveAllOffersChanges();
            }
        }

        // 3. Quitar inmediatamente de allGames en memoria
        allGames = allGames.filter(g => {
            if (idsToDelete.some(idVal => String(g.id) === String(idVal))) return false;
            if (targetTitle && (g.title || '').toLowerCase().trim() === targetTitle.toLowerCase()) return false;
            if (targetNormKey && normalizeCatalogKey(g.title || '') === targetNormKey) return false;
            return true;
        });

        showToast("Juego eliminado permanentemente del catálogo", "success");
        closeDeleteModal();
        updateMetrics();
        filterGamesList();
        populateOfferGameSelect();
        renderAdminOffersView();
    } catch (err) {
        showToast("Error al eliminar juego: " + err.message, "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-trash"></i> Eliminar`;
    }
}


/**
 * 11. MIGRACIÓN INICIAL SEGURA (Regla 5: Sin duplicar ni perder productos)
 * Importa los juegos existentes en games.js directo a Supabase con un solo clic.
 */
async function migrateInitialCatalog() {
    const sb = initSupabase();
    if (!sb) return;

    const btn = document.getElementById('btnMigrateData');
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Verificando catálogo...`;

    try {
        // 1. Obtener juegos que ya existen en la base para no duplicar
        const { data: existingGames, error: fetchErr } = await sb
            .from('games')
            .select('title');

        if (fetchErr) {
            showToast("Error al verificar base de datos: " + fetchErr.message, "error");
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up"></i> Migrar Catálogo Actual`;
            return;
        }

        const existingTitles = new Set((existingGames || []).map(g => (g.title || '').trim().toLowerCase()));

        // 2. Preparar lista de juegos locales de games.js
        const toInsert = [];

        // Juegos PS4 / PS5 (GAMES_DATA)
        if (typeof GAMES_DATA !== 'undefined' && Array.isArray(GAMES_DATA)) {
            for (const g of GAMES_DATA) {
                if (!existingTitles.has((g.title || '').trim().toLowerCase())) {
                    toInsert.push({
                        title: g.title,
                        platforms: g.platforms || ["PS4", "PS5"],
                        category: g.category || "accion",
                        price_primary: g.pricePrimary || 0,
                        price_secondary: g.priceSecondary || null,
                        price_primary_ps4: g.pricePrimaryPS4 || null,
                        price_secondary_ps4: g.priceSecondaryPS4 || null,
                        price_ps3: null,
                        is_offer: Boolean(g.isOffer),
                        old_price_primary: g.oldPricePrimary || null,
                        discount: g.discount || null,
                        image: g.image || "",
                        description: g.description || "",
                        genre: g.genre || "",
                        languages: g.languages || "Español Latino, Inglés",
                        size: g.size || "Aprox. 50 GB",
                        availability: g.availability || ((g.inStock === false) ? 'sin_stock' : 'disponible'),
                        is_featured: Boolean(g.isFeatured)
                    });
                    existingTitles.add((g.title || '').trim().toLowerCase());
                }
            }
        }

        // Juegos PS3 (PS3_GAMES_DATA)
        if (typeof PS3_GAMES_DATA !== 'undefined' && Array.isArray(PS3_GAMES_DATA)) {
            for (const g of PS3_GAMES_DATA) {
                if (!existingTitles.has((g.title || '').trim().toLowerCase())) {
                    toInsert.push({
                        title: g.title,
                        platforms: ["PS3"],
                        category: "accion",
                        price_primary: null,
                        price_secondary: null,
                        price_ps3: g.price || 0,
                        is_offer: false,
                        image: g.image || "",
                        description: g.description || "",
                        genre: "PlayStation 3",
                        languages: "Español, Inglés",
                        size: "Digital",
                        availability: 'disponible',
                        is_featured: false,
                        is_bundle: Boolean(g.isBundle),
                        bundle_games: g.bundleGames || []
                    });
                    existingTitles.add((g.title || '').trim().toLowerCase());
                }
            }
        }

        if (toInsert.length === 0) {
            showToast("Todos los juegos actuales ya se encuentran en la base de datos.", "info");
        } else {
            btn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up fa-spin"></i> Subiendo ${toInsert.length} juegos...`;
            
            const { error: insertErr } = await sb
                .from('games')
                .insert(toInsert);

            if (insertErr) {
                showToast("Error al importar: " + insertErr.message, "error");
            } else {
                showToast(`¡Excelente! Se migraron ${toInsert.length} juegos sin duplicar nada.`, "success");
                loadGames();
            }
        }

    } catch (err) {
        showToast("Error durante la migración: " + err.message, "error");
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-cloud-arrow-up"></i> Migrar Catálogo Actual`;
    }
}


/**
 * 12. UTILIDADES
 */
function getImageUrl(imgPath, title) {
    let p = (imgPath || '').trim();
    const t = (title || '').toLowerCase().trim();

    if (p.toLowerCase() === 'bttle1.wedp' || p.includes('bttle1.wedp')) {
        p = 'bttle1.webp';
    }

    if (!p || p.includes('unsplash.com')) {
        if (t.includes('mortal kombat 1') && !t.includes('xl')) p = 'mk1.jpg';
        else if (t.includes('mortal kombat xl')) p = 'mkxl.webp';
        else if (t.includes('battlefield 1')) p = 'bttle1.webp';
        else if (t.includes('battlefield 6')) p = 'battle6.avif';
        else if (t.includes('fc 25') || t.includes('fifa 25')) p = 'fc25.jpg';
        else if (t.includes('spider-man 2')) p = 'spiderman2.jpg';
        else if (t.includes('god of war ragnar')) p = 'gow-ragnarok.jpg';
        else if (t.includes('sparking')) p = 'sparking-zero.jpg';
        else if (t.includes('last of us')) p = 'tlou-part1.jpg';
        else if (t.includes('elden ring')) p = 'elden-ring.jpg';
        else if (t.includes('resident evil 4')) p = 're4-remake.jpg';
        else if (t.includes('hogwarts')) p = 'hogwarts-legacy.jpg';
        else if (t.includes('black ops iii') || t.includes('black ops 3')) p = 'cod-bo3.jpg';
        else if (t.includes('black ops ii') || t.includes('black ops 2')) p = 'cod-bo2.jpg';
        else if (t.includes('trilogía completa') || (t.includes('god of war') && t.includes('trilog'))) p = 'gow-trilogy-ps3.jpg';
        else if (t.includes('need for speed carbon') || t.includes('nfs carbon')) p = 'nfs-carbon.jpg';
        else if (t.includes('grand theft auto v') || t.includes('gta 5') || t.includes('gta v')) p = 'gta 5.jpg';
        // 14 Nuevos juegos
        else if (t.includes('arc raiders')) p = 'arc-raiders.jpg';
        else if (t.includes('borderlands 4')) p = 'borderlands-4.jpg';
        else if (t.includes('expedition 33') || t.includes('clair obscur')) p = 'expedition-33.jpg';
        else if (t.includes('lego') && t.includes('batman')) p = 'lego-batman.jpg';
        else if (t.includes('uncharted') && (t.includes('nathan drake') || t.includes('collection'))) p = 'uncharted-collection.jpg';
        else if (t.includes('unbound')) p = 'nfs-unbound.jpg';
        else if (t.includes('forza horizon 5')) p = 'forza-horizon-5.jpg';
        else if (t.includes('mafia') && t.includes('trilogy')) p = 'mafia-trilogy.jpg';
        else if (t.includes('mafia') && (t.includes('definitiva') || t.includes('definitive'))) p = 'mafia-definitive.jpg';
        else if (t.includes('god of war') && t.includes('deluxe')) p = 'god-of-war-deluxe.jpg';
        else if (t.includes('naruto') && t.includes('storm')) p = 'naruto-storm-trilogy.jpg';
        else if (t.includes('motogp')) p = 'motogp-25.jpg';
        else if (t.includes('little nightmares')) p = 'little-nightmares-2.jpg';
        else if (t.includes('modern warfare 4') || t.includes('mw4')) p = 'call of duty.jpg';
        // 27 Nuevos juegos
        else if (t.includes('dirt rally')) p = 'dirt-rally-2.jpg';
        else if (t.includes('until dawn')) p = 'until-dawn-2015.jpg';
        else if (t.includes('watch dogs') && !t.includes('watch dogs 2') && !t.includes('legion')) p = 'watch-dogs.jpg';
        else if (t.includes('legado de ladrones') || t.includes('legacy of thieves')) p = 'uncharted-legado-ladrones.jpg';
        else if (t.includes('infamous')) p = 'infamous-second-son.jpg';
        else if (t.includes('detroit')) p = 'detroit-become-human.jpg';
        else if (t.includes('forbidden west')) p = 'horizon-forbidden-west.jpg';
        else if (t.includes('cyberpunk')) p = 'cyberpunk-2077.jpg';
        else if (t.includes('wwe')) p = 'wwe-2k26.jpg';
        else if (t.includes("no man's sky") || t.includes("no mans sky")) p = 'no-mans-sky.jpg';
        else if (t.includes('heat') && t.includes('speed')) p = 'nfs-heat.jpg';
        else if (t.includes('resident evil 6') || t.includes('re6') || t.includes('resident evil vi')) p = 're6.jpg';
        else if (t.includes('storm 4')) p = 'naruto-storm-4.jpg';
        else if (t.includes('battlefront 2') || t.includes('battlefront ii')) p = 'sw-battlefront-2.jpg';
        else if (t.includes('super-villains') || t.includes('supervillains')) p = 'lego-dc-super-villains.jpg';
        else if (t.includes('jurassic')) p = 'jurassic-world-evolution-2.jpg';
        else if (t.includes('lote') && t.includes('red dead')) p = 'lote-red-dead-redemption.jpg';
        else if ((t.includes('last of us') || t.includes('tlou')) && (t.includes('parte 2') || t.includes('part 2') || t.includes('part ii'))) p = 'tlou-part2.jpg';
        else if (t.includes('outlast')) p = 'outlast-trinity.jpg';
        else if (t.includes('back 4 blood')) p = 'back-4-blood-ultimate.jpg';
        else if (t.includes('days gone')) p = 'days-gone.jpg';
        else if (t.includes('bloodborne')) p = 'bloodborne.jpg';
        else if (t.includes('mortal kombat 11') && !t.includes('injustice')) p = 'mk11-ultimate.jpg';
        else if (t.includes('mortal kombat 11') && t.includes('injustice')) p = 'mk11-injustice2-bundle.jpg';
        else if (t.includes('mortal kombat 1') && (t.includes('definitive') || t.includes('definitiva') || t.includes('edition'))) p = 'mk1-definitive.jpg';
        else if (t.includes('remake trilogy') || (t.includes('resident evil') && t.includes('trilogy') && !t.includes('village'))) p = 're-remake-trilogy.jpg';
        else if (t.includes('dead by daylight')) p = 'dead-by-daylight.jpg';
        else if (t.includes('silent hill')) p = 'silent-hill-2.jpg';
        else if (t.includes('fórmula 1') || t.includes('formula 1') || t.includes('f1 25') || t.includes('f1 24') || t.includes('f1 2026') || (t.includes('f1') && t.includes('pack'))) p = 'formula-1-pack-2026.jpg';
    }

    if (!p) return FALLBACK_IMAGE;
    if (p.startsWith('data:') || p.startsWith('http://') || p.startsWith('https://')) return p;
    if (p.startsWith('../')) return encodeURI(p);
    return encodeURI(`../${p}`);
}

function parseNumber(val) {
    if (val === '' || val === null || val === undefined) return null;
    const num = Number(val);
    return isNaN(num) ? null : num;
}

function escapeHtml(text) {
    if (!text) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'circle-info';
    if (type === 'success') icon = 'circle-check';
    if (type === 'error') icon = 'circle-exclamation';

    toast.innerHTML = `<i class="fa-solid fa-${icon}"></i> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}


/**
 * ==========================================================================
 * GESTOR DE PRECIOS DE PLAYSTATION PLUS EN EL ADMIN PANEL
 * ==========================================================================
 */
let adminPsPlusConsole = 'PS5';

function switchAdminSection(tabName) {
    const tabCat = document.getElementById('btnTabCatalog');
    const tabOffers = document.getElementById('btnTabOffers');
    const tabPs = document.getElementById('btnTabPsPlus');
    const tabTools = document.getElementById('btnTabTools');
    const viewCat = document.getElementById('sectionCatalogView');
    const viewOffers = document.getElementById('sectionOffersView');
    const viewPs = document.getElementById('sectionPsPlusView');
    const viewTools = document.getElementById('sectionToolsView');

    if (tabCat) tabCat.classList.remove('active');
    if (tabOffers) tabOffers.classList.remove('active');
    if (tabPs) tabPs.classList.remove('active');
    if (tabTools) tabTools.classList.remove('active');

    if (viewCat) viewCat.style.display = 'none';
    if (viewOffers) viewOffers.style.display = 'none';
    if (viewPs) viewPs.style.display = 'none';
    if (viewTools) viewTools.style.display = 'none';

    if (tabName === 'offers') {
        if (tabOffers) tabOffers.classList.add('active');
        if (viewOffers) viewOffers.style.display = 'block';
        populateOfferGameSelect();
        renderAdminOffersView();
    } else if (tabName === 'psplus') {
        if (tabPs) tabPs.classList.add('active');
        if (viewPs) viewPs.style.display = 'block';
        renderAdminPsPlus();
    } else if (tabName === 'tools') {
        if (tabTools) tabTools.classList.add('active');
        if (viewTools) viewTools.style.display = 'block';
        if (typeof renderAdminSiteSettingsForm === 'function') renderAdminSiteSettingsForm();
    } else {
        if (tabCat) tabCat.classList.add('active');
        if (viewCat) viewCat.style.display = 'block';
    }
}

/**
 * ==========================================================================
 * GESTOR DE OFERTAS Y CARRUSEL EN EL ADMIN PANEL
 * ==========================================================================
 */

function populateOfferGameSelect(filterTerm = '') {
    const select = document.getElementById('adminOfferSelectGame');
    if (!select) return;

    const currentVal = select.value;
    const normFilter = normalizeCatalogKey(filterTerm || '');
    select.innerHTML = '<option value="">-- Seleccioná un juego del catálogo --</option>';

    // Ordenar juegos alfabéticamente y filtrar si hay búsqueda manual
    const sorted = [...allGames]
        .filter(g => {
            if (!g.title || g.title.startsWith('__')) return false;
            if (!normFilter) return true;
            const tNorm = normalizeCatalogKey(g.title);
            const eds = getGameEditionsList(g);
            const edMatch = eds.some(ed => normalizeCatalogKey(ed.name).includes(normFilter));
            return tNorm.includes(normFilter) || edMatch;
        })
        .sort((a, b) => (a.title || '').localeCompare(b.title || ''));

    sorted.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.id;
        const eds = getGameEditionsList(g);
        const edsHint = eds.length > 0 ? ` [${eds.map(e => e.name).join(' / ')}]` : '';
        const offerTag = g.is_offer ? ' 🔥 (En Oferta)' : '';
        opt.textContent = `${g.title}${edsHint}${offerTag}`;
        select.appendChild(opt);
    });

    if (currentVal && sorted.some(g => String(g.id) === String(currentVal))) {
        select.value = currentVal;
    }
}

function filterOfferGameSearch() {
    const input = document.getElementById('adminOfferGameSearch');
    const resultsBox = document.getElementById('adminOfferSearchResults');
    const countLabel = document.getElementById('adminOfferSearchCount');
    const clearBtn = document.getElementById('btnClearOfferSearch');
    if (!input || !resultsBox) return;

    const rawQuery = (input.value || '').trim();
    const normQuery = normalizeCatalogKey(rawQuery);
    if (clearBtn) clearBtn.style.display = rawQuery ? 'block' : 'none';

    populateOfferGameSelect(rawQuery);

    if (!normQuery) {
        resultsBox.style.display = 'none';
        resultsBox.innerHTML = '';
        if (countLabel) countLabel.textContent = `Escribí para filtrar entre ${allGames.length} juegos`;
        return;
    }

    const matches = allGames
        .filter(g => {
            if (!g.title || g.title.startsWith('__')) return false;
            const tNorm = normalizeCatalogKey(g.title);
            const eds = getGameEditionsList(g);
            const edMatch = eds.some(ed => normalizeCatalogKey(ed.name).includes(normQuery));
            return tNorm.includes(normQuery) || edMatch;
        })
        .sort((a, b) => {
            const aStarts = normalizeCatalogKey(a.title).startsWith(normQuery) ? 1 : 0;
            const bStarts = normalizeCatalogKey(b.title).startsWith(normQuery) ? 1 : 0;
            if (bStarts !== aStarts) return bStarts - aStarts;
            return (a.title || '').localeCompare(b.title || '');
        })
        .slice(0, 25);

    if (countLabel) {
        countLabel.textContent = matches.length === 0
            ? 'Sin resultados'
            : `${matches.length}${matches.length === 25 ? '+' : ''} ${matches.length === 1 ? 'resultado' : 'resultados'}`;
    }

    if (matches.length === 0) {
        resultsBox.innerHTML = `<div style="padding: 14px 16px; color: var(--text-dim); font-size: 0.86rem; text-align: center;">No se encontraron juegos que coincidan con "${escapeHtml(rawQuery)}".</div>`;
        resultsBox.style.display = 'block';
        return;
    }

    resultsBox.innerHTML = matches.map(g => {
        const img = getImageUrl(g.image, g.title);
        const eds = getGameEditionsList(g);
        const editionsHtml = eds.length > 0
            ? `<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;">
                ${eds.map(ed => `
                    <button type="button"
                        onclick="event.stopPropagation(); selectOfferGameFromSearch('${g.id}', '${escapeHtml(ed.key)}')"
                        style="background: rgba(192, 132, 252, 0.16); border: 1px solid rgba(192, 132, 252, 0.45); color: #E9D5FF; border-radius: 6px; padding: 3px 8px; font-size: 0.74rem; font-weight: 700; cursor: pointer;">
                        <i class="fa-solid fa-gem" style="font-size: 0.68rem;"></i> ${escapeHtml(ed.name)} ($${Number(ed.pricePrimary || 0).toLocaleString('es-AR')})
                    </button>
                `).join('')}
               </div>`
            : `<div style="font-size: 0.75rem; color: var(--text-dim); margin-top: 2px;">${(g.platforms || []).join(' / ')} • Primaria $${Number(g.price_primary || 0).toLocaleString('es-AR')}</div>`;

        return `
            <div onclick="selectOfferGameFromSearch('${g.id}')"
                style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.06); cursor: pointer; transition: background 0.15s;"
                onmouseover="this.style.background='rgba(255, 94, 0, 0.12)'"
                onmouseout="this.style.background='transparent'">
                <img src="${img}" alt="" style="width: 48px; height: 32px; object-fit: cover; border-radius: 6px; flex-shrink: 0;" onerror="this.src='${FALLBACK_IMAGE}'">
                <div style="flex: 1; min-width: 0;">
                    <div style="color: #fff; font-weight: 700; font-size: 0.88rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${escapeHtml(g.title)} ${g.is_offer ? '<span style="color:#FF5E00; font-size:0.75rem;">🔥 En oferta</span>' : ''}
                    </div>
                    ${editionsHtml}
                </div>
            </div>
        `;
    }).join('');
    resultsBox.style.display = 'block';
}

function clearOfferGameSearch() {
    const input = document.getElementById('adminOfferGameSearch');
    const resultsBox = document.getElementById('adminOfferSearchResults');
    const clearBtn = document.getElementById('btnClearOfferSearch');
    const countLabel = document.getElementById('adminOfferSearchCount');
    if (input) input.value = '';
    if (resultsBox) {
        resultsBox.style.display = 'none';
        resultsBox.innerHTML = '';
    }
    if (clearBtn) clearBtn.style.display = 'none';
    if (countLabel) countLabel.textContent = 'Escribí para filtrar al instante';
    populateOfferGameSelect('');
}

function selectOfferGameFromSearch(gameId, editionKey = '') {
    const select = document.getElementById('adminOfferSelectGame');
    const input = document.getElementById('adminOfferGameSearch');
    const resultsBox = document.getElementById('adminOfferSearchResults');
    const clearBtn = document.getElementById('btnClearOfferSearch');

    populateOfferGameSelect('');
    if (select) select.value = String(gameId);

    const game = allGames.find(g => String(g.id) === String(gameId));
    if (input && game) input.value = game.title;
    if (clearBtn) clearBtn.style.display = 'block';
    if (resultsBox) resultsBox.style.display = 'none';

    onAdminSelectGameForOffer(editionKey);
}

// Cerrar el desplegable de búsqueda al hacer clic fuera
document.addEventListener('click', (ev) => {
    const resultsBox = document.getElementById('adminOfferSearchResults');
    const searchInput = document.getElementById('adminOfferGameSearch');
    if (resultsBox && resultsBox.style.display === 'block') {
        if (!resultsBox.contains(ev.target) && ev.target !== searchInput) {
            resultsBox.style.display = 'none';
        }
    }
});

function populateOfferEditionSelect(game, preferredEditionKey = '') {
    const edSelect = document.getElementById('adminOfferSelectEdition');
    if (!edSelect) return;

    const editions = game ? getGameEditionsList(game) : [];
    edSelect.innerHTML = '';

    if (editions.length > 0) {
        editions.forEach(ed => {
            const opt = document.createElement('option');
            opt.value = ed.key;
            opt.dataset.editionName = ed.name;
            opt.dataset.pricePrimary = ed.pricePrimary || 0;
            opt.textContent = `${ed.name} ($${Number(ed.pricePrimary || 0).toLocaleString('es-AR')})`;
            edSelect.appendChild(opt);
        });
        if (preferredEditionKey && editions.some(e => e.key === preferredEditionKey)) {
            edSelect.value = preferredEditionKey;
        }
    } else {
        const opt = document.createElement('option');
        opt.value = 'standard';
        opt.dataset.editionName = 'Standard Edition';
        opt.dataset.pricePrimary = game ? (game.price_primary || 0) : 0;
        opt.textContent = game ? `Standard Edition ($${Number(game.price_primary || 0).toLocaleString('es-AR')})` : 'Standard Edition / Única';
        edSelect.appendChild(opt);
    }
}

function onAdminSelectOfferEdition() {
    const select = document.getElementById('adminOfferSelectGame');
    const edSelect = document.getElementById('adminOfferSelectEdition');
    if (!select || !select.value || !edSelect) return;

    const game = allGames.find(g => String(g.id) === String(select.value));
    if (!game) return;

    const selectedOpt = edSelect.options[edSelect.selectedIndex];
    const edPrice = Number(selectedOpt?.dataset?.pricePrimary) || Number(game.price_primary) || 0;

    const newPriceInput = document.getElementById('adminOfferNewPrice');
    const oldPriceInput = document.getElementById('adminOfferOldPrice');

    if (oldPriceInput) oldPriceInput.value = edPrice > 0 ? edPrice : '';
    if (newPriceInput) newPriceInput.value = edPrice > 0 ? Math.round(edPrice * 0.8) : '';
    calculateOfferDiscount();
}

function onAdminSelectGameForOffer(preferredEditionKey = '') {
    const select = document.getElementById('adminOfferSelectGame');
    if (!select || !select.value) return;

    const gameId = select.value;
    const game = allGames.find(g => String(g.id) === String(gameId));
    if (!game) return;

    populateOfferEditionSelect(game, preferredEditionKey);

    const edSelect = document.getElementById('adminOfferSelectEdition');
    const selectedOpt = edSelect ? edSelect.options[edSelect.selectedIndex] : null;
    const editionPrice = Number(selectedOpt?.dataset?.pricePrimary) || Number(game.price_primary) || 0;

    const newPriceInput = document.getElementById('adminOfferNewPrice');
    const oldPriceInput = document.getElementById('adminOfferOldPrice');
    const discountInput = document.getElementById('adminOfferDiscount');
    const carouselCheckbox = document.getElementById('adminOfferInCarousel');

    if (game.is_offer && !preferredEditionKey && getGameEditionsList(game).length === 0) {
        if (newPriceInput) newPriceInput.value = game.price_primary || '';
        if (oldPriceInput) oldPriceInput.value = game.old_price_primary || '';
        if (discountInput) discountInput.value = game.discount || '';
    } else {
        if (oldPriceInput) oldPriceInput.value = editionPrice > 0 ? editionPrice : '';
        if (newPriceInput) newPriceInput.value = editionPrice > 0 ? Math.round(editionPrice * 0.8) : '';
    }

    const inCarousel = Array.isArray(OFERTAS_SHOWCASE_DATA) && OFERTAS_SHOWCASE_DATA.some(c => 
        String(c.id) === String(game.id) || (c.title && c.title.toLowerCase().trim() === (game.title || '').toLowerCase().trim())
    );
    if (carouselCheckbox) carouselCheckbox.checked = inCarousel || true;

    calculateOfferDiscount();
}

function calculateOfferDiscount() {
    const newPrice = Number(document.getElementById('adminOfferNewPrice')?.value) || 0;
    const oldPrice = Number(document.getElementById('adminOfferOldPrice')?.value) || 0;
    const discountInput = document.getElementById('adminOfferDiscount');
    if (!discountInput) return;

    if (oldPrice > 0 && newPrice > 0 && newPrice < oldPrice) {
        const pct = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
        discountInput.value = `-${pct}%`;
    }
}

function findGameForOfferEntry(offerUidOrId, fallbackTitle) {
    const raw = String(offerUidOrId || '').trim();
    const gameIdPart = raw.includes('__') ? raw.split('__')[0] : raw;
    let game = allGames.find(g => String(g.id) === String(gameIdPart));
    if (!game && fallbackTitle) {
        const nk = normalizeCatalogKey(fallbackTitle);
        game = allGames.find(g => normalizeCatalogKey(g.title) === nk);
    }
    return game || null;
}

function buildAdminOfferEntries() {
    const entries = [];
    const seenUids = new Set();
    const gamesWithCarouselEntry = new Set();

    // 1. Cada entrada del Carrusel tiene su propio ID único (offerUid = gameId__editionKey)
    if (Array.isArray(OFERTAS_SHOWCASE_DATA)) {
        OFERTAS_SHOWCASE_DATA.forEach(item => {
            if (!item || !item.title) return;
            const matchedGame = findGameForOfferEntry(item.offerUid || item.id, item.title);
            const resolvedGameId = matchedGame ? matchedGame.id : (item.id || normalizeCatalogKey(item.title));
            const edKey = String(item.editionKey || 'standard').toLowerCase().trim() || 'standard';
            const offerUid = buildOfferUid(resolvedGameId, edKey);
            item.offerUid = offerUid;
            item.id = resolvedGameId;

            if (seenUids.has(offerUid)) return;
            seenUids.add(offerUid);
            if (matchedGame) gamesWithCarouselEntry.add(String(matchedGame.id));

            const eds = matchedGame ? getGameEditionsList(matchedGame) : [];
            const matchedEd = eds.find(e => String(e.key).toLowerCase() === edKey);
            const edName = item.editionName || (matchedEd ? matchedEd.name : '');
            const cover = (item.editionKey && item.image)
                ? item.image
                : ((matchedEd && matchedEd.image) ? matchedEd.image : getImageUrl(item.image || (matchedGame ? matchedGame.image : ''), item.title));

            entries.push({
                offerUid,
                gameId: resolvedGameId,
                editionKey: edKey,
                editionName: edName,
                title: matchedGame ? matchedGame.title : item.title,
                platforms: (matchedGame && matchedGame.platforms) || item.platforms || ['PS4', 'PS5'],
                category: (matchedGame && matchedGame.category) || 'General',
                image: cover,
                price: Number(item.newPrice ?? item.price ?? (matchedGame ? matchedGame.price_primary : 0)) || 0,
                oldPrice: Number(item.oldPrice ?? (matchedGame ? matchedGame.old_price_primary : 0)) || '',
                discount: item.discount || (matchedGame ? matchedGame.discount : '') || '-',
                inCarousel: true,
                game: matchedGame
            });
        });
    }

    // 2. Juegos marcados con is_offer: true que todavía no están en el carrusel
    allGames.forEach(g => {
        if (!g || !g.is_offer || (g.title && g.title.startsWith('__'))) return;
        if (gamesWithCarouselEntry.has(String(g.id))) return;
        const edKey = String(g.offer_edition_key || 'standard').toLowerCase().trim() || 'standard';
        const offerUid = buildOfferUid(g.id, edKey);
        if (seenUids.has(offerUid)) return;
        seenUids.add(offerUid);

        const eds = getGameEditionsList(g);
        const matchedEd = eds.find(e => String(e.key).toLowerCase() === edKey);
        const edName = g.offer_edition_name || (matchedEd ? matchedEd.name : '');
        const cover = (matchedEd && matchedEd.image) ? matchedEd.image : getImageUrl(g.image, g.title);

        entries.push({
            offerUid,
            gameId: g.id,
            editionKey: edKey,
            editionName: edName,
            title: g.title,
            platforms: g.platforms || ['PS4', 'PS5'],
            category: g.category || 'General',
            image: cover,
            price: Number(g.price_primary) || 0,
            oldPrice: g.old_price_primary || '',
            discount: g.discount || '-',
            inCarousel: false,
            game: g
        });
    });

    return entries;
}

function renderAdminOffersView() {
    const tbody = document.getElementById('offersTableBody');
    const badgeCount = document.getElementById('badgeOffersCount');
    const activeCounter = document.getElementById('activeOffersCounter');
    if (!tbody) return;

    const offerEntries = buildAdminOfferEntries();
    const count = offerEntries.length;
    if (badgeCount) badgeCount.textContent = count;
    if (activeCounter) activeCounter.textContent = `${count} ${count === 1 ? 'oferta' : 'ofertas'}`;

    if (offerEntries.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 36px 20px; color: var(--text-dim);">
                    <i class="fa-solid fa-fire" style="font-size: 2rem; color: rgba(255, 94, 0, 0.4); margin-bottom: 12px; display: block;"></i>
                    No hay juegos en oferta actualmente.<br>
                    <span style="font-size: 0.85rem;">Utilizá el formulario superior para poner un juego en oferta.</span>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = offerEntries.map(entry => {
        const uidEsc = escapeHtml(entry.offerUid).replace(/'/g, "\\'");
        const editionBadgesHtml = entry.editionName
            ? `<span style="display:inline-block; background: rgba(192,132,252,0.18); color:#E9D5FF; border:1px solid rgba(192,132,252,0.4); border-radius:4px; padding:1px 6px; font-size:0.7rem; font-weight:700; margin-left:6px;"><i class="fa-solid fa-gem"></i> ${escapeHtml(entry.editionName)}</span>`
            : '';
        const uidPillHtml = `<span style="display:inline-block; background: rgba(56,189,248,0.12); color:#7DD3FC; border:1px solid rgba(56,189,248,0.3); border-radius:4px; padding:1px 5px; font-size:0.68rem; font-family: monospace; margin-right:6px;" title="ID único independiente de esta oferta">ID: ${escapeHtml(entry.offerUid)}</span>`;

        return `
            <tr data-offer-uid="${escapeHtml(entry.offerUid)}">
                <td>
                    <img src="${entry.image}" alt="${escapeHtml(entry.title)}" class="game-thumb" onerror="this.src='${FALLBACK_IMAGE}'">
                </td>
                <td>
                    <strong style="color: var(--text-white); font-size: 0.95rem;">${escapeHtml(entry.title)}</strong>${editionBadgesHtml}
                    <div style="font-size: 0.78rem; color: var(--text-dim); margin-top: 4px;">
                        ${uidPillHtml}${(entry.platforms || []).join(' / ')} • ${escapeHtml(entry.category || 'General')}
                    </div>
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: 4px;">
                        <span style="color: #FF5E00; font-weight: 700;">$</span>
                        <input type="number" class="offer-inline-price-input" value="${entry.price || 0}" 
                            onchange="updateOfferInlinePrice('${uidEsc}', 'price_primary', this.value)"
                            title="Precio de oferta">
                    </div>
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: 4px;">
                        <span style="color: var(--text-dim); font-weight: 700;">$</span>
                        <input type="number" class="offer-inline-price-input" value="${entry.oldPrice || ''}" 
                            placeholder="Sin tachado"
                            onchange="updateOfferInlinePrice('${uidEsc}', 'old_price_primary', this.value)"
                            title="Precio tachado anterior">
                    </div>
                </td>
                <td>
                    <span class="badge" style="background: rgba(255, 94, 0, 0.15); color: #FF5E00; font-weight: 800; border: 1px solid rgba(255, 94, 0, 0.3);">
                        ${escapeHtml(entry.discount || '-')}
                    </span>
                </td>
                <td style="text-align: center;">
                    <button type="button" class="btn-star-carousel ${entry.inCarousel ? 'active' : ''}" 
                        onclick="toggleCarouselOffer('${uidEsc}')" 
                        title="${entry.inCarousel ? 'Quitar esta edición del carrusel' : 'Mostrar esta edición en el carrusel'}">
                        <i class="fa-${entry.inCarousel ? 'solid' : 'regular'} fa-star"></i>
                        <span>${entry.inCarousel ? 'En Carrusel' : 'No en carrusel'}</span>
                    </button>
                </td>
                <td style="text-align: right;">
                    <button type="button" class="btn-remove-offer" onclick="removeGameFromOffers('${uidEsc}')" title="Quitar únicamente esta oferta (ID: ${escapeHtml(entry.offerUid)})">
                        <i class="fa-solid fa-trash-can"></i>
                        <span>Quitar</span>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

async function addGameToOffers() {
    const select = document.getElementById('adminOfferSelectGame');
    const newPriceInput = document.getElementById('adminOfferNewPrice');
    const oldPriceInput = document.getElementById('adminOfferOldPrice');
    const discountInput = document.getElementById('adminOfferDiscount');
    const carouselCheckbox = document.getElementById('adminOfferInCarousel');

    if (!select || !select.value) {
        showToast("Por favor seleccioná un juego de la lista para ponerlo en oferta.", "error");
        return;
    }

    const gameId = select.value;
    const game = allGames.find(g => String(g.id) === String(gameId));
    if (!game) {
        showToast("No se encontró el juego seleccionado.", "error");
        return;
    }

    const newPrice = Number(newPriceInput?.value) || 0;
    const oldPrice = Number(oldPriceInput?.value) || null;
    let discount = (discountInput?.value || '').trim();

    if (!discount && oldPrice && newPrice && newPrice < oldPrice) {
        const pct = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
        discount = `-${pct}%`;
    }

    // Edición seleccionada para la oferta / carrusel (cada edición tiene su propio ID único independiente)
    const edSelect = document.getElementById('adminOfferSelectEdition');
    const selectedEdOpt = edSelect && edSelect.selectedIndex >= 0 ? edSelect.options[edSelect.selectedIndex] : null;
    const gameEditions = getGameEditionsList(game);
    const chosenEditionKey = (gameEditions.length > 0 && selectedEdOpt && selectedEdOpt.value) ? selectedEdOpt.value : 'standard';
    const chosenEditionName = (gameEditions.length > 0 && selectedEdOpt?.dataset?.editionName) ? selectedEdOpt.dataset.editionName : '';
    const offerUid = buildOfferUid(game.id, chosenEditionKey);

    // Actualizar juego en memoria
    game.is_offer = true;
    game.offer_edition_key = chosenEditionKey || 'standard';
    game.offer_edition_name = chosenEditionName || null;
    if (newPrice > 0 && gameEditions.length === 0) game.price_primary = newPrice;
    game.old_price_primary = oldPrice;
    game.discount = discount || null;

    // Persistir también en ADMIN_CUSTOM_PRICES (__admin_overrides__)
    if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
    const titleKey = (game.title || '').toLowerCase().trim();
    const normKeyVal = normalizeCatalogKey(game.title || '');
    const existingOverride = window.ADMIN_CUSTOM_PRICES[titleKey] || (normKeyVal ? window.ADMIN_CUSTOM_PRICES[normKeyVal] : null) || getUpdatedPriceForGame(game) || {};
    const updatedOfferOverride = {
        ...existingOverride,
        price_primary: game.price_primary,
        price_secondary: game.price_secondary,
        is_offer: true,
        offer_edition_key: chosenEditionKey || 'standard',
        offer_edition_name: chosenEditionName || null,
        old_price_primary: game.old_price_primary,
        discount: game.discount,
        manual_after_nav26: true
    };
    window.ADMIN_CUSTOM_PRICES[titleKey] = updatedOfferOverride;
    if (normKeyVal) window.ADMIN_CUSTOM_PRICES[normKeyVal] = updatedOfferOverride;

    // Actualizar Carrusel por ID único (offerUid = gameId__editionKey):
    // reemplaza SOLO la misma edición si ya existía, sin borrar ni pisar otras ediciones del mismo juego
    if (typeof OFERTAS_SHOWCASE_DATA !== 'undefined' && Array.isArray(OFERTAS_SHOWCASE_DATA)) {
        OFERTAS_SHOWCASE_DATA = OFERTAS_SHOWCASE_DATA.filter(c => {
            if (!c) return false;
            return getShowcaseOfferUid(c) !== offerUid.toLowerCase();
        });

        if (carouselCheckbox && carouselCheckbox.checked) {
            const effectiveOfferPrice = newPrice > 0 ? newPrice : (game.price_primary || 0);
            const chosenEdObj = chosenEditionKey ? gameEditions.find(e => e.key === chosenEditionKey) : null;
            const showcaseCover = (chosenEdObj && chosenEdObj.image) ? chosenEdObj.image : resolveGameCover(game.image, game.title, game.id);
            const showcaseItem = {
                offerUid: offerUid,
                id: game.id,
                title: game.title,
                editionKey: gameEditions.length > 0 ? chosenEditionKey : null,
                editionName: chosenEditionName || null,
                image: showcaseCover,
                price: effectiveOfferPrice,
                newPrice: effectiveOfferPrice,
                oldPrice: oldPrice || (effectiveOfferPrice ? Math.round(effectiveOfferPrice * 1.3) : 0),
                discount: discount || '-25%',
                platforms: game.platforms || ["PS4", "PS5"],
                description: game.description || "Oferta digital exclusiva",
                tag: "OFERTA DESTACADA"
            };

            OFERTAS_SHOWCASE_DATA.unshift(showcaseItem);
        }
    }

    // Guardar cambios en Supabase y localStorage
    const sb = initSupabase();
    if (sb) {
        await persistAdminOverridesToSupabase(sb);
    }
    await saveAllOffersChanges();

    // Actualizar vista
    renderAdminOffersView();
    filterGamesList();
    updateMetrics();
    showToast(`¡"${game.title}${chosenEditionName ? ' (' + chosenEditionName + ')' : ''}" agregado con ID único ${offerUid}!`, "success");

    // Limpiar formulario rápido
    select.value = '';
    clearOfferGameSearch();
    populateOfferEditionSelect(null);
    if (newPriceInput) newPriceInput.value = '';
    if (oldPriceInput) oldPriceInput.value = '';
    if (discountInput) discountInput.value = '';
}

async function removeGameFromOffers(offerUidOrGameId) {
    const targetRaw = String(offerUidOrGameId || '').trim();
    const targetLower = targetRaw.toLowerCase();
    const targetShowcaseItem = Array.isArray(OFERTAS_SHOWCASE_DATA)
        ? OFERTAS_SHOWCASE_DATA.find(c => getShowcaseOfferUid(c) === targetLower || String(c.id) === targetRaw)
        : null;

    const game = findGameForOfferEntry(targetRaw, targetShowcaseItem ? targetShowcaseItem.title : '');
    const displayLabel = targetShowcaseItem
        ? `${targetShowcaseItem.title}${targetShowcaseItem.editionName ? ' (' + targetShowcaseItem.editionName + ')' : ''}`
        : (game ? game.title : targetRaw);

    if (!confirm(`¿Querés quitar únicamente "${displayLabel}" (ID: ${targetRaw}) de la sección de ofertas?\n(El juego y sus demás ediciones NO se borrarán)`)) {
        return;
    }

    // 1. Quitar ÚNICAMENTE esta entrada específica por su offerUid del Carrusel
    if (typeof OFERTAS_SHOWCASE_DATA !== 'undefined' && Array.isArray(OFERTAS_SHOWCASE_DATA)) {
        OFERTAS_SHOWCASE_DATA = OFERTAS_SHOWCASE_DATA.filter(c => {
            if (!c) return false;
            const cUid = getShowcaseOfferUid(c);
            if (targetRaw.includes('__')) {
                return cUid !== targetLower;
            }
            return String(c.id) !== targetRaw;
        });
    }

    // 2. Comprobar si todavía quedan OTRAS ediciones de este mismo juego en el Carrusel
    const stillHasOtherOfferEntries = game && Array.isArray(OFERTAS_SHOWCASE_DATA) && OFERTAS_SHOWCASE_DATA.some(c => {
        if (!c) return false;
        return String(c.id) === String(game.id) || normalizeCatalogKey(c.title) === normalizeCatalogKey(game.title);
    });

    const sb = initSupabase();

    if (game && !stillHasOtherOfferEntries) {
        const titleKey = (game.title || '').toLowerCase().trim();
        const rawKey = (game.rawTitle || '').toLowerCase().trim();
        const normKeyVal = normalizeCatalogKey(game.title || '');

        game.is_offer = false;
        game.offer_edition_key = null;
        game.offer_edition_name = null;
        game.old_price_primary = null;
        game.discount = null;

        if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
        const existingOverride = window.ADMIN_CUSTOM_PRICES[titleKey] || (normKeyVal ? window.ADMIN_CUSTOM_PRICES[normKeyVal] : null) || getUpdatedPriceForGame(game) || {};
        const nonOfferOverride = {
            ...existingOverride,
            price_primary: game.price_primary,
            price_secondary: game.price_secondary,
            is_offer: false,
            offer_edition_key: null,
            offer_edition_name: null,
            old_price_primary: null,
            discount: null,
            manual_after_nav26: true
        };
        if (titleKey) window.ADMIN_CUSTOM_PRICES[titleKey] = nonOfferOverride;
        if (rawKey) window.ADMIN_CUSTOM_PRICES[rawKey] = nonOfferOverride;
        if (normKeyVal) window.ADMIN_CUSTOM_PRICES[normKeyVal] = nonOfferOverride;

        if (sb) {
            try {
                if (game.id !== undefined && game.id !== null) {
                    await sb.from('games').update({
                        is_offer: false,
                        old_price_primary: null,
                        discount: null,
                        updated_at: new Date().toISOString()
                    }).eq('id', game.id);
                }
            } catch (err) {
                console.warn("Aviso al desactivar oferta en tabla games:", err);
            }
            await persistAdminOverridesToSupabase(sb);
        }
    }

    await saveAllOffersChanges();
    renderAdminOffersView();
    filterGamesList();
    updateMetrics();
    showToast(`Se quitó únicamente "${displayLabel}" (ID: ${targetRaw}) sin afectar otras ediciones`, "info");
}

async function toggleCarouselOffer(offerUidOrGameId) {
    const targetRaw = String(offerUidOrGameId || '').trim();
    const targetLower = targetRaw.toLowerCase();

    if (typeof OFERTAS_SHOWCASE_DATA === 'undefined' || !Array.isArray(OFERTAS_SHOWCASE_DATA)) {
        window.OFERTAS_SHOWCASE_DATA = [];
    }

    const idx = OFERTAS_SHOWCASE_DATA.findIndex(c => getShowcaseOfferUid(c) === targetLower);
    const game = findGameForOfferEntry(targetRaw, idx >= 0 ? OFERTAS_SHOWCASE_DATA[idx].title : '');

    if (idx >= 0) {
        const removed = OFERTAS_SHOWCASE_DATA.splice(idx, 1)[0];
        showToast(`"${removed.title}${removed.editionName ? ' (' + removed.editionName + ')' : ''}" quitado del carrusel`, "info");
    } else if (game) {
        const edKey = targetRaw.includes('__') ? targetRaw.split('__')[1] : (game.offer_edition_key || 'standard');
        const eds = getGameEditionsList(game);
        const edObj = eds.find(e => String(e.key).toLowerCase() === edKey);
        const offerUid = buildOfferUid(game.id, edKey);
        const priceVal = (edObj && edObj.pricePrimary) ? edObj.pricePrimary : (game.price_primary || 0);
        OFERTAS_SHOWCASE_DATA.push({
            offerUid,
            id: game.id,
            title: game.title,
            editionKey: edObj ? edObj.key : null,
            editionName: edObj ? edObj.name : null,
            image: (edObj && edObj.image) ? edObj.image : resolveGameCover(game.image, game.title, game.id),
            price: priceVal,
            newPrice: priceVal,
            oldPrice: game.old_price_primary || (priceVal ? Math.round(priceVal * 1.3) : 0),
            discount: game.discount || '-25%',
            platforms: game.platforms || ["PS4", "PS5"],
            description: game.description || "Oferta digital exclusiva",
            tag: "OFERTA DESTACADA"
        });
        showToast(`"${game.title}${edObj ? ' (' + edObj.name + ')' : ''}" añadido al carrusel`, "success");
    }

    await saveAllOffersChanges();
    renderAdminOffersView();
}

async function updateOfferInlinePrice(offerUidOrGameId, field, value) {
    const targetRaw = String(offerUidOrGameId || '').trim();
    const targetLower = targetRaw.toLowerCase();
    const numVal = parseNumber(value);

    const item = Array.isArray(OFERTAS_SHOWCASE_DATA)
        ? OFERTAS_SHOWCASE_DATA.find(c => getShowcaseOfferUid(c) === targetLower)
        : null;
    const game = findGameForOfferEntry(targetRaw, item ? item.title : '');

    if (item) {
        if (field === 'price_primary') {
            item.price = numVal;
            item.newPrice = numVal;
        }
        if (field === 'old_price_primary') {
            item.oldPrice = numVal;
        }
        if (item.newPrice && item.oldPrice && item.newPrice < item.oldPrice) {
            const pct = Math.round(((item.oldPrice - item.newPrice) / item.oldPrice) * 100);
            item.discount = `-${pct}%`;
        }
    }

    if (game) {
        const isPrimarySingle = !item || !item.editionKey || item.editionKey === 'standard';
        if (isPrimarySingle) {
            game[field] = numVal;
            if (game.price_primary && game.old_price_primary && game.price_primary < game.old_price_primary) {
                const pct = Math.round(((game.old_price_primary - game.price_primary) / game.old_price_primary) * 100);
                game.discount = `-${pct}%`;
            }
            const titleKey = (game.title || '').toLowerCase().trim();
            const normKeyVal = normalizeCatalogKey(game.title || '');
            if (!window.ADMIN_CUSTOM_PRICES) window.ADMIN_CUSTOM_PRICES = {};
            const existingOverride = window.ADMIN_CUSTOM_PRICES[titleKey] || (normKeyVal ? window.ADMIN_CUSTOM_PRICES[normKeyVal] : null) || getUpdatedPriceForGame(game) || {};
            const updatedOfferOverride = {
                ...existingOverride,
                price_primary: game.price_primary,
                price_secondary: game.price_secondary,
                is_offer: Boolean(game.is_offer),
                old_price_primary: game.old_price_primary,
                discount: game.discount,
                manual_after_nav26: true
            };
            if (titleKey) window.ADMIN_CUSTOM_PRICES[titleKey] = updatedOfferOverride;
            if (normKeyVal) window.ADMIN_CUSTOM_PRICES[normKeyVal] = updatedOfferOverride;
        }
    }

    const sb = initSupabase();
    if (sb) {
        await persistAdminOverridesToSupabase(sb);
    }
    await saveAllOffersChanges();
    renderAdminOffersView();
}

async function saveAllOffersChanges(e) {
    if (e && e.preventDefault) e.preventDefault();
    const btn = document.getElementById('btnSaveAllOffers');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Guardando...`;
    }

    try {
        // 1. Guardar Carrusel en localStorage para acceso instantáneo
        if (typeof OFERTAS_SHOWCASE_DATA !== 'undefined') {
            try {
                localStorage.setItem('zd_offers_showcase', JSON.stringify(OFERTAS_SHOWCASE_DATA));
            } catch (err) {
                console.warn("Aviso al guardar zd_offers_showcase en localStorage:", err);
            }
        }

        // 2. Sincronizar en Supabase
        const sb = initSupabase();
        if (sb) {
            // Sincronizar configuración del carrusel de ofertas
            try {
                const { data: existing } = await sb
                    .from('games')
                    .select('id')
                    .eq('title', '__offers_showcase__');

                const payload = {
                    title: '__offers_showcase__',
                    category: 'offers_config',
                    description: JSON.stringify(OFERTAS_SHOWCASE_DATA || []),
                    image: 'logo.png',
                    platforms: ['PS4', 'PS5'],
                    price_primary: 0,
                    availability: 'disponible',
                    updated_at: new Date().toISOString()
                };

                if (Array.isArray(existing) && existing.length > 0) {
                    await sb.from('games').update(payload).eq('title', '__offers_showcase__');
                } else {
                    await sb.from('games').insert([payload]);
                }
            } catch (err) {
                console.warn("Aviso al sincronizar ofertas carrusel en Supabase:", err);
            }

            // Sincronizar juegos en oferta en la tabla games
            try {
                const gamesToSync = allGames.filter(g => 
                    g.id && typeof g.id === 'number' && (g.is_offer || g.old_price_primary || g.discount)
                );

                for (const g of gamesToSync) {
                    await sb.from('games').update({
                        is_offer: Boolean(g.is_offer),
                        price_primary: g.price_primary,
                        old_price_primary: g.old_price_primary,
                        discount: g.discount
                    }).eq('id', g.id);
                }
            } catch (err) {
                console.warn("Aviso al sincronizar juegos de oferta en Supabase:", err);
            }
        }

        showToast("¡Ofertas y Carrusel guardados y sincronizados correctamente!", "success");
    } catch (err) {
        showToast("Error al guardar ofertas: " + err.message, "error");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> <span>Guardar Cambios de Ofertas</span>`;
        }
    }
}

function setAdminPsPlusConsole(consoleType) {
    adminPsPlusConsole = consoleType;
    const btn5 = document.getElementById('btnPsPlusPS5');
    const btn4 = document.getElementById('btnPsPlusPS4');

    if (consoleType === 'PS4') {
        if (btn5) btn5.classList.remove('active');
        if (btn4) btn4.classList.add('active');
    } else {
        if (btn4) btn4.classList.remove('active');
        if (btn5) btn5.classList.add('active');
    }

    renderAdminPsPlus();
}

function renderAdminPsPlus() {
    if (typeof PS_PLUS_PLANS === 'undefined') return;
    const plans = PS_PLUS_PLANS[adminPsPlusConsole] || PS_PLUS_PLANS.PS5;
    if (!plans) return;

    ['essential', 'extra', 'deluxe'].forEach(tierKey => {
        const tier = plans[tierKey];
        if (tier && tier.prices) {
            [1, 3, 6, 12].forEach(dur => {
                const input = document.getElementById(`psplus_${tierKey}_${dur}`);
                if (input) {
                    input.value = tier.prices[dur] || 0;
                }
            });
        }
    });
}

async function saveAdminPsPlusPrices(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (typeof PS_PLUS_PLANS === 'undefined') return;

    const btn = document.getElementById('btnSavePsPlus');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Guardando...`;
    }

    try {
        // Leemos los precios del formulario para la consola actual
        ['essential', 'extra', 'deluxe'].forEach(tierKey => {
            if (!PS_PLUS_PLANS[adminPsPlusConsole][tierKey].prices) {
                PS_PLUS_PLANS[adminPsPlusConsole][tierKey].prices = {};
            }
            [1, 3, 6, 12].forEach(dur => {
                const input = document.getElementById(`psplus_${tierKey}_${dur}`);
                if (input && input.value !== '') {
                    PS_PLUS_PLANS[adminPsPlusConsole][tierKey].prices[dur] = Number(input.value);
                }
            });
        });

        // 1. Guardar en localStorage para disponibilidad inmediata en la web
        try {
            localStorage.setItem('zd_ps_plus_plans', JSON.stringify(PS_PLUS_PLANS));
        } catch (err) {
            console.warn("Aviso al guardar en localStorage:", err);
        }

        // 2. Guardar en Supabase para sincronizar con todos los dispositivos y visitantes
        const sb = initSupabase();
        if (sb) {
            try {
                const { data: existing } = await sb
                    .from('games')
                    .select('id')
                    .eq('title', '__ps_plus_plans__')
                    .maybeSingle();

                const payload = {
                    title: '__ps_plus_plans__',
                    category: 'psplus_config',
                    description: JSON.stringify(PS_PLUS_PLANS),
                    image: 'ps-plus-logo.svg',
                    platforms: ['PS4', 'PS5'],
                    price_primary: 0,
                    availability: 'disponible',
                    updated_at: new Date().toISOString()
                };

                if (existing && existing.id) {
                    await sb.from('games').update(payload).eq('id', existing.id);
                } else {
                    await sb.from('games').insert([payload]);
                }
            } catch (err) {
                console.warn("Aviso al sincronizar PS Plus en Supabase:", err);
            }
        }

        showToast(`¡Precios de PlayStation Plus (${adminPsPlusConsole}) actualizados correctamente!`, "success");
    } catch (err) {
        showToast("Error al guardar precios: " + err.message, "error");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> <span>Guardar Precios de PlayStation Plus</span>`;
        }
    }
}

function resetAdminPsPlusPrices() {
    if (typeof DEFAULT_PS_PLUS_PLANS === 'undefined') return;
    if (!confirm(`¿Restablecer los precios de PlayStation Plus (${adminPsPlusConsole}) a los valores predeterminados?`)) return;

    if (PS_PLUS_PLANS && DEFAULT_PS_PLUS_PLANS[adminPsPlusConsole]) {
        PS_PLUS_PLANS[adminPsPlusConsole] = JSON.parse(JSON.stringify(DEFAULT_PS_PLUS_PLANS[adminPsPlusConsole]));
        renderAdminPsPlus();
        showToast(`Precios de ${adminPsPlusConsole} restablecidos. Hacé clic en "Guardar" para aplicar.`, "info");
    }
}

