/**
 * ==========================================================================
 * ZONA DIGITALARG - PANEL ADMIN: AJUSTES EN VIVO + IMPORTADOR LOCAL DE EXCEL
 * ==========================================================================
 * 1. Ajustes en vivo (__site_settings__ en Supabase):
 *    - Selector de evento estacional (Normal / Navidad / Año Nuevo)
 *    - Cuenta regresiva en Ofertas Destacadas
 *    - Descuento automático en Carrito Multi-Juego (5% OFF en 2+ juegos)
 * 2. Importador Local de Excel (.xlsx):
 *    - 100% local en el navegador (NO sube el archivo a ningún servidor)
 *    - Lee ÚNICAMENTE las columnas B y H (nombres de juegos), nunca correos ni claves
 *    - Permite elegir rango de filas (Desde fila -> Hasta fila) y ver Vista Previa
 *    - Reactiva/mantiene juegos en Disponible y, opcionalmente, oculta el resto
 *      como Sin stock + No mostrar en el catálogo (NUNCA borra juegos de /admin)
 * ==========================================================================
 */
(function initAdminToolsModule() {
    'use strict';

    const DEFAULT_ADMIN_SITE_SETTINGS = {
        eventTheme: 'christmas',
        offersCountdownEnabled: true,
        offersCountdownEnd: '2027-01-08T23:59:59-03:00',
        offersCountdownLabel: 'Ofertas vigentes hasta el 08/01/2027',
        cartDiscountEnabled: true,
        cartDiscountMinItems: 2,
        cartDiscountPercent: 5
    };

    window.ZD_ADMIN_SITE_SETTINGS = { ...DEFAULT_ADMIN_SITE_SETTINGS };
    try {
        const cached = localStorage.getItem('zd_site_settings');
        if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && typeof parsed === 'object') {
                window.ZD_ADMIN_SITE_SETTINGS = { ...DEFAULT_ADMIN_SITE_SETTINGS, ...parsed };
            }
        }
    } catch (_) {}

    // ----------------------------------------------------------------------
    // 1. BOTÓN COPIAR LINK DIRECTO POR JUEGO DESDE LA TABLA DEL ADMIN
    // ----------------------------------------------------------------------
    function getAdminGameSlug(title) {
        return String(title || '')
            .replace(/\uFE0F/g, '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    function copyAdminGameShareLink(gameId) {
        if (typeof allGames === 'undefined') return;
        const game = allGames.find(g => Number(g.id) === Number(gameId));
        if (!game) return;
        const slug = getAdminGameSlug(game.title);
        const isLocal = window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        const baseUrl = isLocal ? 'https://zonadigitalarg.com.ar/' : (window.location.origin + '/');
        const url = `${baseUrl}?juego=${encodeURIComponent(slug)}`;

        const onOk = () => {
            if (typeof showToast === 'function') {
                showToast(`Link copiado: ${game.title}`, 'success');
            }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(onOk).catch(() => {
                fallbackCopyText(url, onOk);
            });
        } else {
            fallbackCopyText(url, onOk);
        }
    }
    window.copyAdminGameShareLink = copyAdminGameShareLink;

    function fallbackCopyText(text, cb) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
        if (cb) cb();
    }

    // ----------------------------------------------------------------------
    // 2. AJUSTES EN VIVO DE LA TIENDA (__site_settings__)
    // ----------------------------------------------------------------------
    function toDatetimeLocalValue(isoStr) {
        if (!isoStr) return '2027-01-08T23:59';
        const d = new Date(isoStr);
        if (Number.isNaN(d.getTime())) return '2027-01-08T23:59';
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function renderAdminSiteSettingsForm() {
        const cfg = window.ZD_ADMIN_SITE_SETTINGS || DEFAULT_ADMIN_SITE_SETTINGS;
        const themeSel = document.getElementById('settingEventTheme');
        const cdEnabled = document.getElementById('settingCountdownEnabled');
        const cdEnd = document.getElementById('settingCountdownEnd');
        const cdLabel = document.getElementById('settingCountdownLabel');
        const cartEnabled = document.getElementById('settingCartDiscountEnabled');
        const cartPct = document.getElementById('settingCartDiscountPercent');
        const cartMin = document.getElementById('settingCartDiscountMin');

        if (themeSel) themeSel.value = cfg.eventTheme || 'christmas';
        if (cdEnabled) cdEnabled.checked = Boolean(cfg.offersCountdownEnabled);
        if (cdEnd) cdEnd.value = toDatetimeLocalValue(cfg.offersCountdownEnd);
        if (cdLabel) cdLabel.value = cfg.offersCountdownLabel || 'Ofertas vigentes hasta el 08/01/2027';
        if (cartEnabled) cartEnabled.checked = Boolean(cfg.cartDiscountEnabled);
        if (cartPct) cartPct.value = Number(cfg.cartDiscountPercent) || 5;
        if (cartMin) cartMin.value = Number(cfg.cartDiscountMinItems) || 2;
    }
    window.renderAdminSiteSettingsForm = renderAdminSiteSettingsForm;

    async function saveAdminSiteSettings(event) {
        if (event) event.preventDefault();
        const btn = document.getElementById('btnSaveSiteSettings');
        const rawEnd = document.getElementById('settingCountdownEnd')?.value || '2027-01-08T23:59';
        const endIso = rawEnd.length === 16 ? `${rawEnd}:59-03:00` : rawEnd;

        const nextCfg = {
            eventTheme: document.getElementById('settingEventTheme')?.value || 'none',
            offersCountdownEnabled: Boolean(document.getElementById('settingCountdownEnabled')?.checked),
            offersCountdownEnd: endIso,
            offersCountdownLabel: (document.getElementById('settingCountdownLabel')?.value || '').trim() || 'Ofertas por tiempo limitado',
            cartDiscountEnabled: Boolean(document.getElementById('settingCartDiscountEnabled')?.checked),
            cartDiscountPercent: Math.max(0, Math.min(50, Number(document.getElementById('settingCartDiscountPercent')?.value) || 5)),
            cartDiscountMinItems: Math.max(2, Math.min(10, Number(document.getElementById('settingCartDiscountMin')?.value) || 2))
        };

        window.ZD_ADMIN_SITE_SETTINGS = nextCfg;
        try { localStorage.setItem('zd_site_settings', JSON.stringify(nextCfg)); } catch (_) {}

        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Guardando...';
        }

        try {
            if (typeof initSupabase === 'function') {
                const sb = initSupabase();
                if (sb) {
                    const { data: existing } = await sb.from('games').select('id').eq('title', '__site_settings__');
                    const payload = {
                        title: '__site_settings__',
                        category: 'site_settings',
                        description: JSON.stringify(nextCfg),
                        image: 'zd-logo-full.png',
                        platforms: ['PS4', 'PS5'],
                        price_primary: 0,
                        availability: 'disponible',
                        updated_at: new Date().toISOString()
                    };
                    if (Array.isArray(existing) && existing.length > 0) {
                        await sb.from('games').update(payload).eq('title', '__site_settings__');
                    } else {
                        await sb.from('games').insert([payload]);
                    }
                }
            }
            if (typeof showToast === 'function') {
                showToast('Ajustes guardados y aplicados en la tienda en vivo', 'success');
            }
        } catch (err) {
            console.warn('[ADMIN TOOLS] Error al guardar __site_settings__:', err);
            if (typeof showToast === 'function') {
                showToast('Guardado localmente (revisá tu conexión con Supabase)', 'warning');
            }
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> <span>Guardar Ajustes en Vivo</span>';
            }
        }
    }
    window.saveAdminSiteSettings = saveAdminSiteSettings;

    // ----------------------------------------------------------------------
    // 3. LECTOR LOCAL PURO DE .XLSX EN EL NAVEGADOR (SIN SUBIR NINGÚN ARCHIVO)
    //    Lee ÚNICAMENTE columnas B y H en el rango de filas indicado.
    // ----------------------------------------------------------------------
    async function inflateRawBytes(u8) {
        if (typeof DecompressionStream === 'undefined') {
            throw new Error('Tu navegador no soporta DecompressionStream para leer .xlsx localmente. Usá Chrome o Edge actualizado.');
        }
        const ds = new DecompressionStream('deflate-raw');
        const writer = ds.writable.getWriter();
        writer.write(u8);
        writer.close();
        const reader = ds.readable.getReader();
        const chunks = [];
        let totalLen = 0;
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            totalLen += value.length;
        }
        const out = new Uint8Array(totalLen);
        let offset = 0;
        for (const c of chunks) {
            out.set(c, offset);
            offset += c.length;
        }
        return out;
    }

    async function extractZipEntriesFromXlsx(arrayBuffer) {
        const bytes = new Uint8Array(arrayBuffer);
        const view = new DataView(arrayBuffer);
        const decoder = new TextDecoder('utf-8');

        // Buscar firma End of Central Directory (0x06054b50)
        let eocdOffset = -1;
        const minSearch = Math.max(0, bytes.length - 65557);
        for (let i = bytes.length - 22; i >= minSearch; i--) {
            if (view.getUint32(i, true) === 0x06054b50) {
                eocdOffset = i;
                break;
            }
        }
        if (eocdOffset < 0) {
            throw new Error('El archivo seleccionado no es un Excel (.xlsx) válido.');
        }

        const cdSize = view.getUint32(eocdOffset + 12, true);
        const cdOffset = view.getUint32(eocdOffset + 16, true);
        const entries = {};

        let ptr = cdOffset;
        const cdEnd = cdOffset + cdSize;
        while (ptr < cdEnd && ptr + 46 <= bytes.length) {
            if (view.getUint32(ptr, true) !== 0x02014b50) break;
            const compressionMethod = view.getUint16(ptr + 10, true);
            const compressedSize = view.getUint32(ptr + 20, true);
            const fileNameLen = view.getUint16(ptr + 28, true);
            const extraLen = view.getUint16(ptr + 30, true);
            const commentLen = view.getUint16(ptr + 32, true);
            const localHeaderOffset = view.getUint32(ptr + 42, true);

            const name = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + fileNameLen));
            ptr += 46 + fileNameLen + extraLen + commentLen;

            // Solo descomprimir archivos XML que necesitamos (sharedStrings + hojas)
            if (
                name === 'xl/sharedStrings.xml' ||
                name === 'xl/workbook.xml' ||
                name === 'xl/_rels/workbook.xml.rels' ||
                (name.startsWith('xl/worksheets/sheet') && name.endsWith('.xml'))
            ) {
                const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
                const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
                const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
                const compSlice = bytes.subarray(dataStart, dataStart + compressedSize);
                let plainBytes;
                if (compressionMethod === 0) {
                    plainBytes = compSlice;
                } else if (compressionMethod === 8) {
                    plainBytes = await inflateRawBytes(compSlice);
                } else {
                    continue;
                }
                entries[name] = decoder.decode(plainBytes);
            }
        }
        return entries;
    }

    function parseSharedStringsXml(xmlText) {
        if (!xmlText) return [];
        const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
        const sis = Array.from(doc.getElementsByTagName('si'));
        return sis.map(si => {
            const ts = Array.from(si.getElementsByTagName('t'));
            return ts.map(t => t.textContent || '').join('');
        });
    }

    function parseGameRowsFromSheetXml(sheetXml, sharedStrings, startRow, endRow) {
        const doc = new DOMParser().parseFromString(sheetXml, 'application/xml');
        const rows = Array.from(doc.getElementsByTagName('row'));
        const extracted = [];

        for (const rowEl of rows) {
            const rowNum = Number(rowEl.getAttribute('r') || 0);
            if (!rowNum || rowNum < startRow || rowNum > endRow) continue;

            // SEGURIDAD: leer ÚNICAMENTE columnas B y H (donde están los nombres de juegos)
            // Nunca se leen columnas de correos/contraseñas.
            let colH = '';
            let colB = '';

            const cells = Array.from(rowEl.getElementsByTagName('c'));
            for (const c of cells) {
                const ref = String(c.getAttribute('r') || '').toUpperCase();
                const colLetters = ref.replace(/[0-9]/g, '');
                if (colLetters !== 'H' && colLetters !== 'B') continue;

                const type = c.getAttribute('t') || '';
                let val = '';
                if (type === 's') {
                    const vEl = c.getElementsByTagName('v')[0];
                    const idx = Number(vEl ? vEl.textContent : -1);
                    val = (idx >= 0 && sharedStrings[idx] !== undefined) ? sharedStrings[idx] : '';
                } else if (type === 'inlineStr') {
                    const ts = Array.from(c.getElementsByTagName('t'));
                    val = ts.map(t => t.textContent || '').join('');
                } else {
                    const vEl = c.getElementsByTagName('v')[0];
                    val = vEl ? (vEl.textContent || '') : '';
                }
                val = String(val).replace(/\s+/g, ' ').trim();
                if (colLetters === 'H') colH = val;
                if (colLetters === 'B') colB = val;
            }

            // Elegir nombre del juego (prioriza columna H; si está vacía o es correo/número, usa B)
            const pickValidGameText = (txt) => {
                if (!txt || txt.length < 2) return '';
                if (txt.includes('@')) return ''; // Nunca tomar un correo electrónico
                if (/^\d+([.,/ -]\d+)*$/.test(txt)) return ''; // Ignorar números puros o fechas
                const low = txt.toLowerCase();
                if (['juego', 'juegos', 'nombre', 'titulo', 'título', 'correo', 'mail', 'clave', 'contraseña', 'stock', 'vendido', 'ps4', 'ps5'].includes(low)) {
                    return '';
                }
                return txt;
            };

            const titleText = pickValidGameText(colH) || pickValidGameText(colB);
            if (titleText) {
                extracted.push({ row: rowNum, rawTitle: titleText });
            }
        }
        return extracted;
    }

    // Aliases frecuentes escritos a mano en el Excel de stock
    const EXCEL_ALIAS_MAP = {
        'fc 27': 'ea sports fc 27',
        'fc27': 'ea sports fc 27',
        'fifa 27': 'ea sports fc 27',
        'fc 26': 'ea sports fc 26',
        'fc26': 'ea sports fc 26',
        'fifa 26': 'ea sports fc 26',
        'fc 25': 'ea sports fc 25',
        'fc25': 'ea sports fc 25',
        'fifa 25': 'ea sports fc 25',
        'gta 5': 'grand theft auto v',
        'gta v': 'grand theft auto v',
        'gta 6': 'grand theft auto vi',
        'gta vi': 'grand theft auto vi',
        'rdr 2': 'red dead redemption 2',
        'rdr2': 'red dead redemption 2',
        'tlou 1': 'the last of us part i',
        'tlou 2': 'the last of us part ii',
        'gow ragnarok': 'god of war ragnarok',
        'mk 1': 'mortal kombat 1',
        'mk1': 'mortal kombat 1',
        'mk 11': 'mortal kombat 11',
        'mk11': 'mortal kombat 11',
        'cod ww2': 'call of duty wwii',
        'cod wwii': 'call of duty wwii',
        'cod bo6': 'call of duty black ops 6',
        'cod bo7': 'call of duty black ops 7',
        'gt 7': 'gran turismo 7',
        'gt7': 'gran turismo 7',
        're 4': 'resident evil 4',
        're4': 'resident evil 4',
        're 2': 'resident evil 2',
        're 3': 'resident evil 3',
        're 7': 'resident evil 7',
        're 8': 'resident evil village',
        'dbz sparking zero': 'dragon ball sparking zero',
        'sparking zero': 'dragon ball sparking zero',
        'spiderman 2': 'marvel s spider man 2',
        'spider man 2': 'marvel s spider man 2',
        'miles morales': 'marvel s spider man miles morales'
    };

    function cleanExcelTitleForMatch(raw) {
        let s = String(raw || '')
            .replace(/\b(ps4|ps5|ps4\/ps5|ps5\/ps4|primaria|secundaria|pri|sec|latino|español|espanol|subtitulado|digital|standard|edition)\b/gi, ' ')
            .replace(/[()[\]•·💎🌟🔥]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        const nk = typeof normalizeCatalogKey === 'function' ? normalizeCatalogKey(s) : s.toLowerCase();
        if (EXCEL_ALIAS_MAP[nk]) return EXCEL_ALIAS_MAP[nk];
        for (const [alias, target] of Object.entries(EXCEL_ALIAS_MAP)) {
            if (nk.includes(alias)) return target;
        }
        return nk;
    }

    function matchExcelRowToCatalogGame(rawTitle, catalogGames) {
        const normRaw = typeof normalizeCatalogKey === 'function' ? normalizeCatalogKey(rawTitle) : String(rawTitle || '').toLowerCase();
        const normClean = cleanExcelTitleForMatch(rawTitle);
        if (!normClean) return null;

        // 1. Coincidencia exacta por título normalizado
        let found = catalogGames.find(g => {
            const gk = normalizeCatalogKey(g.title);
            return gk === normRaw || gk === normClean;
        });
        if (found) return found;

        // 2. Coincidencia por inclusión directa (el más parecido en longitud)
        const containsMatches = catalogGames.filter(g => {
            const gk = normalizeCatalogKey(g.title);
            return gk.length >= 4 && normClean.length >= 4 && (gk.includes(normClean) || normClean.includes(gk));
        });
        if (containsMatches.length > 0) {
            containsMatches.sort((a, b) => Math.abs(normalizeCatalogKey(a.title).length - normClean.length) - Math.abs(normalizeCatalogKey(b.title).length - normClean.length));
            return containsMatches[0];
        }

        // 3. Coincidencia por palabras clave (>= 70% de tokens en común)
        const tokensA = normClean.split(' ').filter(t => t.length >= 2);
        if (tokensA.length >= 2) {
            let best = null;
            let bestScore = 0;
            for (const g of catalogGames) {
                const tokensB = normalizeCatalogKey(g.title).split(' ').filter(t => t.length >= 2);
                const overlap = tokensA.filter(t => tokensB.includes(t)).length;
                const score = overlap / Math.max(tokensA.length, 1);
                if (score >= 0.72 && overlap >= 2 && score > bestScore) {
                    bestScore = score;
                    best = g;
                }
            }
            if (best) return best;
        }
        return null;
    }

    let lastExcelAnalysis = null;

    async function analyzeLocalExcelFile() {
        const fileInput = document.getElementById('excelStockFileInput');
        const startInput = document.getElementById('excelStartRow');
        const endInput = document.getElementById('excelEndRow');
        const modeSelect = document.getElementById('excelApplyMode');
        const previewBox = document.getElementById('excelPreviewContainer');

        if (!fileInput || !fileInput.files || !fileInput.files[0]) {
            if (typeof showToast === 'function') showToast('Seleccioná tu archivo .xlsx primero', 'warning');
            return;
        }

        const file = fileInput.files[0];
        const startRow = Math.max(1, Number(startInput?.value) || 715);
        const endRow = Math.max(startRow, Number(endInput?.value) || 755);
        const applyMode = modeSelect?.value || 'activate_only';

        if (previewBox) {
            previewBox.style.display = 'block';
            previewBox.innerHTML = '<div style="padding: 16px; color: #FFE500;"><i class="fa-solid fa-spinner fa-spin"></i> Analizando tu Excel localmente en el navegador (solo columnas B y H)...</div>';
        }

        try {
            const buf = await file.arrayBuffer();
            const entries = await extractZipEntriesFromXlsx(buf);
            const sharedStrings = parseSharedStringsXml(entries['xl/sharedStrings.xml'] || '');

            // Elegir la primera hoja disponible
            const sheetKey = Object.keys(entries)
                .filter(k => k.startsWith('xl/worksheets/sheet') && k.endsWith('.xml'))
                .sort()[0];
            if (!sheetKey) {
                throw new Error('No se encontró ninguna hoja de cálculo dentro del archivo .xlsx.');
            }

            const excelRows = parseGameRowsFromSheetXml(entries[sheetKey], sharedStrings, startRow, endRow);
            const catalog = (typeof allGames !== 'undefined' && Array.isArray(allGames))
                ? allGames.filter(g => g && g.title && !g.title.startsWith('__'))
                : [];

            const matchedMap = new Map();
            const unmatched = [];

            for (const rowObj of excelRows) {
                const game = matchExcelRowToCatalogGame(rowObj.rawTitle, catalog);
                if (game) {
                    if (!matchedMap.has(game.id)) {
                        matchedMap.set(game.id, { game, rows: [rowObj.row], rawTitle: rowObj.rawTitle });
                    } else {
                        matchedMap.get(game.id).rows.push(rowObj.row);
                    }
                } else {
                    unmatched.push(rowObj);
                }
            }

            const matchedList = Array.from(matchedMap.values());
            const matchedIds = new Set(matchedList.map(m => Number(m.game.id)));
            const toHideList = applyMode === 'excel_only'
                ? catalog.filter(g => !matchedIds.has(Number(g.id)) && !(g.availability === 'sin_stock' && (typeof getGameOutOfStockVisibility === 'function' ? getGameOutOfStockVisibility(g) : g.out_of_stock_visibility) === 'ocultar'))
                : [];

            lastExcelAnalysis = {
                fileName: file.name,
                startRow,
                endRow,
                applyMode,
                excelRowsCount: excelRows.length,
                matchedList,
                unmatched,
                toHideList
            };

            renderExcelPreview(lastExcelAnalysis);
        } catch (err) {
            console.error('[EXCEL IMPORTER]', err);
            if (previewBox) {
                previewBox.innerHTML = `<div style="padding: 14px; border-radius: 10px; background: rgba(239,68,68,0.14); border: 1px solid rgba(239,68,68,0.45); color: #FCA5A5;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Error al leer el archivo: ${escapeHtml(err.message || String(err))}
                </div>`;
            }
        }
    }
    window.analyzeLocalExcelFile = analyzeLocalExcelFile;

    function renderExcelPreview(analysis) {
        const previewBox = document.getElementById('excelPreviewContainer');
        if (!previewBox) return;

        const esc = typeof escapeHtml === 'function' ? escapeHtml : (s => String(s || ''));
        const toReactivateCount = analysis.matchedList.filter(m => m.game.availability !== 'disponible').length;

        const matchedHtml = analysis.matchedList.length > 0
            ? analysis.matchedList.map(m => {
                const wasHidden = m.game.availability !== 'disponible';
                const badge = wasHidden
                    ? '<span style="background:rgba(16,185,129,0.2); color:#34D399; padding:2px 7px; border-radius:999px; font-size:0.72rem; font-weight:800;">Se reactiva → Disponible</span>'
                    : '<span style="background:rgba(59,130,246,0.18); color:#93C5FD; padding:2px 7px; border-radius:999px; font-size:0.72rem; font-weight:700;">Se mantiene Disponible</span>';
                return `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.06); font-size:0.84rem;">
                    <span><strong style="color:#fff;">${esc(m.game.title)}</strong> <span style="color:#94A3B8; font-size:0.76rem;">(Fila ${m.rows.join(', ')}: «${esc(m.rawTitle)}»)</span></span>
                    ${badge}
                </div>`;
            }).join('')
            : '<div style="color:#94A3B8; font-size:0.84rem;">No se encontraron coincidencias en ese rango de filas.</div>';

        const unmatchedHtml = analysis.unmatched.length > 0
            ? analysis.unmatched.map(u => `<span style="display:inline-block; background:rgba(250,204,21,0.12); border:1px solid rgba(250,204,21,0.35); color:#FDE047; padding:3px 9px; border-radius:999px; font-size:0.76rem; margin:3px;">Fila ${u.row}: ${esc(u.rawTitle)}</span>`).join('')
            : '<span style="color:#34D399; font-size:0.84rem;">¡Todos los títulos leídos coincidieron con tu catálogo!</span>';

        const hideWarningHtml = analysis.applyMode === 'excel_only' ? `
            <div style="margin-top: 12px; padding: 12px; border-radius: 10px; background: rgba(239,68,68,0.10); border: 1px solid rgba(239,68,68,0.35);">
                <div style="font-weight: 800; color: #FCA5A5; font-size: 0.86rem; margin-bottom: 4px;">
                    <i class="fa-solid fa-eye-slash"></i> Modo «Solo Stock del Excel»: ${analysis.toHideList.length} juegos pasarían a «Sin stock + No mostrar en el catálogo»
                </div>
                <div style="font-size: 0.78rem; color: #CBD5E1;">Ningún juego se borra del panel; siguen guardados en /admin para reactivarlos cuando quieras.</div>
            </div>
        ` : '';

        previewBox.style.display = 'block';
        previewBox.innerHTML = `
            <div style="background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(255, 229, 0, 0.35); border-radius: 12px; padding: 16px;">
                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom: 14px;">
                    <div>
                        <div style="font-weight: 800; color: #FFE500; font-size: 0.96rem;">
                            <i class="fa-solid fa-table-list"></i> Vista Previa: ${esc(analysis.fileName)} (Filas ${analysis.startRow} a ${analysis.endRow})
                        </div>
                        <div style="font-size: 0.8rem; color: #94A3B8;">
                            Leídos ${analysis.excelRowsCount} títulos · ${analysis.matchedList.length} encontrados en /admin (${toReactivateCount} para reactivar) · ${analysis.unmatched.length} sin ficha aún
                        </div>
                    </div>
                    <button type="button" class="btn-primary" id="btnApplyExcelChanges" onclick="applyAnalyzedExcelChanges()" style="width:auto; padding: 10px 18px; background: #10B981; border-color: #10B981; color: #04130D; font-weight: 900;">
                        <i class="fa-solid fa-check-double"></i>
                        <span>Aplicar Cambios al Catálogo</span>
                    </button>
                </div>

                <div style="max-height: 220px; overflow-y: auto; padding-right: 6px; margin-bottom: 12px;">
                    ${matchedHtml}
                </div>

                <div style="padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-size: 0.8rem; font-weight: 700; color: #FDE047; margin-bottom: 6px;">
                        <i class="fa-solid fa-circle-info"></i> Títulos del Excel que todavía no están creados en /admin (${analysis.unmatched.length}):
                    </div>
                    <div>${unmatchedHtml}</div>
                </div>
                ${hideWarningHtml}
            </div>
        `;
    }

    async function applyAnalyzedExcelChanges() {
        if (!lastExcelAnalysis || lastExcelAnalysis.matchedList.length === 0) {
            if (typeof showToast === 'function') showToast('No hay juegos coincidentes para aplicar', 'warning');
            return;
        }
        const btn = document.getElementById('btnApplyExcelChanges');
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sincronizando...';
        }

        try {
            const sb = typeof initSupabase === 'function' ? initSupabase() : null;
            if (!window.ADMIN_CUSTOM_PRICES || typeof window.ADMIN_CUSTOM_PRICES !== 'object') {
                window.ADMIN_CUSTOM_PRICES = {};
            }

            let reactivated = 0;
            let hidden = 0;
            const nowIso = new Date().toISOString();

            // 1. Poner/mantener en Disponible todos los juegos encontrados en el Excel
            for (const item of lastExcelAnalysis.matchedList) {
                const g = item.game;
                const wasHidden = g.availability !== 'disponible';
                g.availability = 'disponible';
                g.out_of_stock_visibility = 'mostrar';
                if (wasHidden) reactivated++;

                const tk = String(g.title || '').toLowerCase().trim();
                const nk = typeof normalizeCatalogKey === 'function' ? normalizeCatalogKey(g.title) : tk;
                [tk, nk].forEach(k => {
                    if (!k) return;
                    window.ADMIN_CUSTOM_PRICES[k] = {
                        ...(window.ADMIN_CUSTOM_PRICES[k] || {}),
                        availability: 'disponible',
                        out_of_stock_visibility: 'mostrar',
                        manual_after_nav26: true
                    };
                });

                if (sb && g.id) {
                    await sb.from('games').update({ availability: 'disponible', updated_at: nowIso }).eq('id', g.id);
                }
            }

            // 2. Si el usuario eligió modo "Solo stock del Excel", ocultar el resto sin borrar
            if (lastExcelAnalysis.applyMode === 'excel_only' && lastExcelAnalysis.toHideList.length > 0) {
                const hideIds = [];
                for (const g of lastExcelAnalysis.toHideList) {
                    g.availability = 'sin_stock';
                    g.out_of_stock_visibility = 'ocultar';
                    hidden++;
                    if (g.id) hideIds.push(g.id);

                    const tk = String(g.title || '').toLowerCase().trim();
                    const nk = typeof normalizeCatalogKey === 'function' ? normalizeCatalogKey(g.title) : tk;
                    [tk, nk].forEach(k => {
                        if (!k) return;
                        window.ADMIN_CUSTOM_PRICES[k] = {
                            ...(window.ADMIN_CUSTOM_PRICES[k] || {}),
                            availability: 'sin_stock',
                            out_of_stock_visibility: 'ocultar',
                            manual_after_nav26: true
                        };
                    });
                }
                if (sb && hideIds.length > 0) {
                    const chunk = 50;
                    for (let i = 0; i < hideIds.length; i += chunk) {
                        await sb.from('games').update({ availability: 'sin_stock', updated_at: nowIso }).in('id', hideIds.slice(i, i + chunk));
                    }
                }
            }

            // 3. Persistir overrides en Supabase y refrescar UI del admin
            if (typeof persistAdminOverridesToSupabase === 'function') {
                await persistAdminOverridesToSupabase(sb);
            }
            if (typeof updateStats === 'function') updateStats();
            if (typeof filterGamesList === 'function') filterGamesList();

            const msg = `Excel aplicado: ${lastExcelAnalysis.matchedList.length} disponibles (${reactivated} reactivados)` + (hidden > 0 ? ` · ${hidden} ocultados sin borrar` : '');
            if (typeof showToast === 'function') showToast(msg, 'success');
            if (btn) {
                btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> ¡Cambios Aplicados!';
            }
        } catch (err) {
            console.error('[EXCEL APPLY]', err);
            if (typeof showToast === 'function') showToast('Error al aplicar cambios del Excel', 'error');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = '<i class="fa-solid fa-check-double"></i> <span>Aplicar Cambios al Catálogo</span>';
            }
        }
    }
    window.applyAnalyzedExcelChanges = applyAnalyzedExcelChanges;

    // Exponer parser para pruebas automatizadas
    window.__ZD_EXCEL_TOOLS__ = {
        extractZipEntriesFromXlsx,
        parseSharedStringsXml,
        parseGameRowsFromSheetXml,
        matchExcelRowToCatalogGame
    };
})();
