(() => {
  'use strict';

  const LEAGUES = [10, 12, 14, 15, 16, 18, 20, 22, 24, 30];
  const POLL_SEC = 60;

  const MODES = {
    oransal: {
      badge: 'OR',
      title: 'Oransal Konuma Göre Sıralamalar',
      subtitle: 'Oransal Konum · 5 Bant (1.60–1.70 → 1.20–1.30) · Canlı Nesine & Bet365',
      tiers: [
        {
          id: 'tier-0', label: 'Bant 1',
          fav: { min: 1.60, max: 1.70, text: '1.60 – 1.70' },
          draw: { min: 3.00, max: 3.50, text: '3.00 – 3.50' },
          opp: { min: 3.00, max: 3.50, text: '3.00 – 3.50' },
          diffs: { 10: [1, 2], 12: [2, 3], 14: [3, 4], 15: [4, 4], 16: [4, 5], 18: [5, 6], 20: [6, 7], 22: [7, 8], 24: [8, 9], 30: [11, 12] },
        },
        {
          id: 'tier-1', label: 'Bant 2',
          fav: { min: 1.50, max: 1.60, text: '1.50 – 1.60' },
          draw: { min: 3.20, max: 4.00, text: '3.20 – 4.00' },
          opp: { min: 3.30, max: 4.00, text: '3.30 – 4.00' },
          diffs: { 10: [3, 4], 12: [4, 5], 14: [5, 6], 15: [6, 6], 16: [6, 7], 18: [7, 8], 20: [8, 9], 22: [9, 10], 24: [10, 11], 30: [13, 14] },
        },
        {
          id: 'tier-2', label: 'Bant 3',
          fav: { min: 1.40, max: 1.50, text: '1.40 – 1.50' },
          draw: { min: 3.20, max: 4.00, text: '3.20 – 4.00' },
          opp: { min: 3.30, max: 4.30, text: '3.30 – 4.30' },
          diffs: { 10: [5, 6], 12: [6, 7], 14: [7, 8], 15: [8, 8], 16: [8, 9], 18: [9, 10], 20: [10, 11], 22: [11, 12], 24: [12, 13], 30: [15, 16] },
        },
        {
          id: 'tier-3', label: 'Bant 4',
          fav: { min: 1.30, max: 1.40, text: '1.30 – 1.40' },
          draw: { min: 3.20, max: 4.50, text: '3.20 – 4.50' },
          opp: { min: 4.00, max: 5.20, text: '4.00 – 5.20' },
          diffs: { 10: [7, 7], 12: [8, 9], 14: [9, 10], 15: [10, 10], 16: [10, 11], 18: [11, 12], 20: [12, 13], 22: [13, 14], 24: [14, 15], 30: [17, 18] },
        },
        {
          id: 'tier-4', label: 'Bant 5',
          fav: { min: 1.20, max: 1.30, text: '1.20 – 1.30' },
          draw: { min: 4.00, max: 5.00, text: '4.00 – 5.00' },
          opp: { min: 4.00, max: 7.00, text: '4.00 – 7.00' },
          diffs: { 10: [8, 8], 12: [10, 10], 14: [11, 12], 15: [12, 12], 16: [12, 13], 18: [13, 14], 20: [14, 15], 22: [15, 16], 24: [16, 17], 30: [19, 20] },
        },
      ],
    },
    sistemsel: {
      badge: 'SS',
      title: 'Sistemsel — Sıralamaya Göre Oranlar',
      subtitle: 'Sıralama & Geçiş Kuralları · 4 Bant · Canlı Nesine & Bet365',
      tiers: [
        {
          id: 'tier-1', label: 'Bant 1',
          fav: { min: 1.50, max: 1.60, text: '1.50 – 1.60' },
          draw: { min: 3.20, max: 4.00, text: '3.20 – 4.00' },
          opp: { min: 3.30, max: 4.00, text: '3.30 – 4.00' },
          diffs: { 10: [3, 4], 12: [4, 5], 14: [5, 6], 15: [6, 6], 16: [6, 7], 18: [7, 8], 20: [8, 9], 22: [9, 10], 24: [10, 11], 30: [13, 14] },
          bridgeFav: { min: 1.45, max: 1.55, text: '1.45 – 1.55' },
          bridgeDiff: { 10: 5, 12: 6, 14: 7, 16: 8, 18: 9, 20: 10, 22: 11, 24: 12, 30: 15 },
        },
        {
          id: 'tier-2', label: 'Bant 2',
          fav: { min: 1.40, max: 1.50, text: '1.40 – 1.50' },
          draw: { min: 3.20, max: 4.00, text: '3.20 – 4.00' },
          opp: { min: 3.30, max: 4.30, text: '3.30 – 4.30' },
          diffs: { 10: [4, 5], 12: [5, 6], 14: [6, 7], 15: [7, 7], 16: [7, 8], 18: [8, 9], 20: [9, 10], 22: [10, 11], 24: [11, 12], 30: [14, 15] },
          bridgeFav: { min: 1.35, max: 1.45, text: '1.35 – 1.45' },
          bridgeDiff: { 10: 6, 12: 7, 14: 8, 16: 9, 18: 10, 20: 11, 22: 12, 24: 13, 30: 16 },
        },
        {
          id: 'tier-3', label: 'Bant 3',
          fav: { min: 1.30, max: 1.40, text: '1.30 – 1.40' },
          draw: { min: 3.20, max: 4.50, text: '3.20 – 4.50' },
          opp: { min: 4.00, max: 5.20, text: '4.00 – 5.20' },
          diffs: { 10: [5, 6], 12: [6, 7], 14: [7, 8], 15: [8, 8], 16: [8, 9], 18: [9, 10], 20: [10, 11], 22: [11, 12], 24: [12, 13], 30: [15, 16] },
          bridgeFav: { min: 1.25, max: 1.35, text: '1.25 – 1.35' },
          bridgeDiff: { 10: 7, 12: 8, 14: 9, 16: 10, 18: 11, 20: 12, 22: 13, 24: 14, 30: 17 },
        },
        {
          id: 'tier-4', label: 'Bant 4',
          fav: { min: 1.20, max: 1.30, text: '1.20 – 1.30' },
          draw: { min: 4.00, max: 5.00, text: '4.00 – 5.00' },
          opp: { min: 4.00, max: 7.00, text: '4.00 – 7.00' },
          diffs: { 10: [6, 7], 12: [7, 8], 14: [8, 9], 15: [9, 9], 16: [9, 10], 18: [10, 11], 20: [11, 12], 22: [12, 13], 24: [13, 14], 30: [16, 17] },
          bridgeFav: { min: 1.20, max: 1.25, text: '1.20 – 1.25' },
          bridgeDiff: { 10: 8, 12: 9, 14: 10, 16: 11, 18: 12, 20: 13, 22: 14, 24: 15, 30: 18 },
        },
      ],
    },
  };

  const DRIVE_MATCHES = [
    {
      id: 'drive-1', home: 'Solihull', away: 'Carlisle', leagueName: 'İngiltere National League', leagueSize: 24,
      homeRank: 22, awayRank: 8, favSide: 'away', scoreMs: '1 - 2', scoreHt: 'İY 1 - 0', pattern: '1/2 = 19.20',
      odds: { home: 3.88, draw: 3.66, away: 1.42, ustVar: 1.53, iyms12: 19.20 }, winner: 'away',
      screenshots: [
        { label: 'Canlı Puan Durumu (IMG_1373)', src: 'assets/IMG_1373.PNG' },
        { label: 'İddaa / Nesine Oranları (IMG_1374)', src: 'assets/IMG_1374.PNG' },
        { label: 'Üst & Var: 1.53 · 1/2: 19.20', src: 'assets/solihull_ustvar_12.jpg' },
      ],
    },
    {
      id: 'drive-2', home: 'Kidderminster', away: 'Carlisle', leagueName: 'İngiltere National League', leagueSize: 24,
      homeRank: 17, awayRank: 4, favSide: 'away', scoreMs: '1 - 3', scoreHt: 'İY 1 - 0', pattern: '1/2 = 21.45',
      odds: { home: 3.70, draw: 3.35, away: 1.47, ustVar: 1.80, iyms12: 21.45 }, winner: 'away',
      screenshots: [
        { label: 'Canlı Puan Durumu (IMG_1382)', src: 'assets/IMG_1382.PNG' },
        { label: 'İddaa / Nesine Oranları (IMG_1381)', src: 'assets/IMG_1381.PNG' },
        { label: 'Üst & Var: 1.80 · 1/2: 21.45', src: 'assets/kidderminster_ustvar_12.jpg' },
      ],
    },
    {
      id: 'drive-3', home: 'Bandırmaspor', away: 'Kayserispor', leagueName: 'TFF 1. Lig', leagueSize: 20,
      homeRank: 15, awayRank: 3, favSide: 'away', scoreMs: '2 - 4', scoreHt: 'İY 2 - 1', pattern: '1/2 = 21.30',
      odds: { home: 4.03, draw: 3.40, away: 1.41, ustVar: 1.80, iyms12: 21.30 }, winner: 'away',
      screenshots: [
        { label: 'Canlı Puan Durumu (IMG_1378)', src: 'assets/IMG_1378.PNG' },
        { label: 'İddaa / Nesine Oranları (IMG_1389)', src: 'assets/IMG_1389.png' },
        { label: 'Üst & Var: 1.80 · 1/2: 21.30', src: 'assets/bandirma_ustvar_12.jpg' },
      ],
    },
    {
      id: 'drive-4', home: 'Ç. Rizespor', away: 'Trabzonspor', leagueName: 'Trendyol Süper Lig', leagueSize: 18,
      homeRank: 12, awayRank: 4, favSide: 'away', scoreMs: '3 - 4', scoreHt: 'İY 2 - 0', pattern: '1/2 = 20.30',
      odds: { home: 3.50, draw: 3.54, away: 1.60, ustVar: 1.57, iyms12: 20.30 }, winner: 'away',
      screenshots: [
        { label: 'Maç Öncesi Puan Durumu (IMG_1503)', src: 'assets/IMG_1503.PNG' },
        { label: 'İddaa / Nesine Oranları (1.60)', src: 'assets/rize_nesine_160.jpg' },
        { label: 'Üst & Var: 1.57 · 1/2: 20.30', src: 'assets/rize_ustvar_12.jpg' },
      ],
    },
  ];

  const state = {
    mode: localStorage.getItem('os-active-tab') === 'sistemsel' ? 'sistemsel' : 'oransal',
    leagueSize: 18,
    favRank: 4,
    oppRank: 12,
    favOdd: 1.60,
    drawOdd: 3.54,
    oppOdd: 3.50,
    selectedTierId: null,
    cardLeagueFilter: 'all',
    matchTierFilter: 'all',
    live: {
      loading: false,
      error: null,
      data: null,
      statusFilter: 'matched',
      tierFilter: 'all',
      search: '',
      countdown: POLL_SEC,
      slip: JSON.parse(localStorage.getItem('os-nesine-slip') || '[]'),
      stake: 100,
    },
  };

  // DOM refs
  const brandBadge = document.getElementById('brandBadge');
  const siteTitle = document.getElementById('siteTitle');
  const siteSubtitle = document.getElementById('siteSubtitle');
  const tabOransal = document.getElementById('tabOransal');
  const tabSistemsel = document.getElementById('tabSistemsel');
  const tabCountOransal = document.getElementById('tabCountOransal');
  const tabCountSistemsel = document.getElementById('tabCountSistemsel');
  const liveRadarRoot = document.getElementById('liveRadarRoot');
  const leagueSelect = document.getElementById('leagueSize');
  const favRankInput = document.getElementById('favRank');
  const oppRankInput = document.getElementById('oppRank');
  const favOddInput = document.getElementById('favOdd');
  const drawOddInput = document.getElementById('drawOdd');
  const oppOddInput = document.getElementById('oppOdd');
  const resetBtn = document.getElementById('resetBtn');
  const rankSummaryText = document.getElementById('rankSummaryText');
  const favPosPct = document.getElementById('favPosPct');
  const oppPosPct = document.getElementById('oppPosPct');
  const rankPctText = document.getElementById('rankPctText');
  const rankTrack = document.getElementById('rankTrack');
  const analyzerResult = document.getElementById('analyzerResult');
  const matchTierFilter = document.getElementById('matchTierFilter');
  const matchesGrid = document.getElementById('matchesGrid');
  const cardLeagueSelect = document.getElementById('cardLeagueSelect');
  const tierCards = document.getElementById('tierCards');
  const matrixHead = document.getElementById('matrixHead');
  const matrixBody = document.getElementById('matrixBody');
  const screenshotDialog = document.getElementById('screenshotDialog');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogSubtitle = document.getElementById('dialogSubtitle');
  const dialogImages = document.getElementById('dialogImages');
  const closeDialogBtn = document.getElementById('closeDialogBtn');
  const themeToggle = document.getElementById('themeToggle');

  function getTiers() {
    return MODES[state.mode].tiers;
  }

  function betweenTeams(a, b) {
    return Math.max(0, Math.abs(b - a) - 1);
  }

  function formatDiff([min, max]) {
    return min === max ? `${min} takım` : `${min}–${max} takım`;
  }

  function inRange(v, r) {
    return v >= r.min - 1e-9 && v <= r.max + 1e-9;
  }

  function fmtOdd(v) {
    return typeof v === 'number' && Number.isFinite(v) ? v.toFixed(2) : '—';
  }

  function parseOptFloat(s) {
    if (!s || !String(s).trim()) return null;
    const n = Number(String(s).replace(',', '.'));
    return Number.isFinite(n) && n > 1 ? n : null;
  }

  function saveSlip() {
    try { localStorage.setItem('os-nesine-slip', JSON.stringify(state.live.slip)); } catch {}
  }

  function switchMode(nextMode) {
    state.mode = nextMode;
    state.selectedTierId = null;
    state.matchTierFilter = 'all';
    state.live.tierFilter = 'all';
    localStorage.setItem('os-active-tab', nextMode);
    document.body.dataset.tab = nextMode;
    renderAll();
  }

  function renderHeader() {
    const cfg = MODES[state.mode];
    brandBadge.textContent = cfg.badge;
    siteTitle.textContent = cfg.title;
    siteSubtitle.textContent = cfg.subtitle;

    tabOransal.classList.toggle('is-active', state.mode === 'oransal');
    tabOransal.setAttribute('aria-selected', String(state.mode === 'oransal'));
    tabSistemsel.classList.toggle('is-active', state.mode === 'sistemsel');
    tabSistemsel.setAttribute('aria-selected', String(state.mode === 'sistemsel'));

    if (state.live.data?.summaries) {
      const so = state.live.data.summaries.oransal;
      const ss = state.live.data.summaries.sistemsel;
      tabCountOransal.textContent = `${so.gold_count + so.strong_count}`;
      tabCountSistemsel.textContent = `${ss.gold_count + ss.strong_count}`;
    }
  }

  // === LIVE RADAR ===
  function moveArrow(moves, key) {
    const mv = moves && moves[key];
    if (!mv) return '';
    return mv.dir === 'down'
      ? `<span class="mv-down" title="Açılış: ${mv.from} → Güncel: ${mv.to}">▼</span>`
      : `<span class="mv-up" title="Açılış: ${mv.from} → Güncel: ${mv.to}">▲</span>`;
  }

  function statusBadge(status) {
    if (status === 'gold') return '<span class="badge badge-ok">★ TAM UYUM</span>';
    if (status === 'strong') return '<span class="badge badge-ok">✓ GÜÇLÜ</span>';
    if (status === 'near') return '<span class="badge badge-warn">≈ YAKIN (±1)</span>';
    if (status === 'odds_only') return '<span class="badge badge-info">● ORAN</span>';
    return '<span class="badge badge-muted">—</span>';
  }

  function renderLiveRadar() {
    const lv = state.live;
    const mode = state.mode;
    const tiers = getTiers();
    const s = lv.data?.summaries?.[mode];
    const syncedAt = lv.data?.synced_at || '—';

    let body = '';
    if (lv.loading && !lv.data) {
      body = `
        <div class="live-loading">
          <div class="spinner" aria-hidden="true"></div>
          <div>
            <strong>Canlı Nesine Bülteni, Puan Durumları, Üst &amp; Var ve Bet365 Oranları çekiliyor...</strong>
            <p class="panel-desc">Veriler her 60 saniyede bir otomatik güncellenir.</p>
          </div>
        </div>
      `;
    } else if (lv.error && !lv.data) {
      body = `<div class="result-box is-warn"><strong>Bağlantı Hatası:</strong> ${lv.error}</div>`;
    } else if (lv.data && s) {
      const coupons = lv.data.coupons?.[mode] || [];
      const q = lv.search.trim().toLowerCase();
      const filtered = (lv.data.matches || [])
        .filter((m) => {
          const ev = m.evals[mode];
          if (lv.statusFilter === 'matched' && ev.status === 'none') return false;
          if (lv.statusFilter === 'top' && !['gold', 'strong', 'near'].includes(ev.status)) return false;
          if (lv.statusFilter === 'ustvar' && !ev.ust_var_match) return false;
          if (lv.statusFilter === 'b365' && !m.bet365) return false;
          if (lv.statusFilter === 'moved' && !Object.keys(m.nesine_movements || {}).length && !Object.keys(m.bet365?.movements || {}).length) return false;
          if (lv.statusFilter === 'away' && (ev.fav_side !== 'away' || ev.status === 'none')) return false;
          if (lv.tierFilter !== 'all' && ev.tier_id !== lv.tierFilter) return false;
          if (q && !`${m.home} ${m.away} ${m.league} ${m.iddaa_code}`.toLowerCase().includes(q)) return false;
          return true;
        })
        .sort((a, b) => b.evals[mode].score - a.evals[mode].score || a.utc_ms - b.utc_ms);

      const slipTotal = lv.slip.reduce((acc, x) => acc * x.nesine_odd, 1);

      body = `
        <div class="kpi-strip">
          <div class="kpi-card"><span class="kpi-label">Nesine Bülteni</span><span class="kpi-value">${s.total_nesine} Maç</span></div>
          <div class="kpi-card"><span class="kpi-label">Canlı Puan Durumu</span><span class="kpi-value">${s.with_standings} Maç</span></div>
          <div class="kpi-card"><span class="kpi-label">Bet365 (Açılış/Kapanış)</span><span class="kpi-value">${s.with_bet365} Maç</span></div>
          <div class="kpi-card"><span class="kpi-label">Üst &amp; Var (1.50–1.80)</span><span class="kpi-value">${s.ust_var_matched} Maç</span></div>
          <div class="kpi-card"><span class="kpi-label">Tam / Güçlü Uyum</span><span class="kpi-value">${s.gold_count + s.strong_count} Maç</span></div>
        </div>

        <div class="coupons-block">
          <div class="sub-head">
            <h3>Otomatik 2/1 – 1/2 Nesine Kuponları (${mode === 'oransal' ? 'Oransal' : 'Sistemsel'})</h3>
            <span class="muted-small">Ev Favori → <strong>2/1</strong> · Deplasman Favori → <strong>1/2</strong> · Resmi Nesine oranlarından hesaplanır</span>
          </div>
          ${
            coupons.length
              ? `<div class="coupons-grid">${coupons
                  .map(
                    (c) => `
                  <article class="coupon-card">
                    <div class="coupon-top">
                      <div><span class="badge badge-ok">${c.badge}</span><h4>${c.title}</h4></div>
                      <div class="coupon-total"><span>${c.has_takla_odds ? 'Toplam 2/1-1/2' : 'Toplam MS'}</span><strong>${c.total_nesine_odd.toFixed(2)}</strong></div>
                    </div>
                    <p class="panel-desc">${c.subtitle}</p>
                    <ul class="coupon-legs">
                      ${c.legs
                        .map(
                          (leg) => `
                        <li>
                          <div>
                            <span class="leg-teams">${leg.home} – ${leg.away}</span>
                            <span class="leg-sub">
                              ${leg.time} · #${leg.iddaa_code} · MBS ${leg.mbs}
                              ${leg.league_size ? ` · Arada: ${leg.rank_diff} (${leg.league_size}T)` : ''}
                              · Nes: ${fmtOdd(leg.nesine.ms1)}/${fmtOdd(leg.nesine.msX)}/${fmtOdd(leg.nesine.ms2)}
                              ${leg.nesine.ust_var ? ` · Ü&V: ${fmtOdd(leg.nesine.ust_var)}` : ''}
                              ${leg.bet365?.live ? ` · B365: ${fmtOdd(leg.bet365.live.ms1)}/${fmtOdd(leg.bet365.live.msX)}/${fmtOdd(leg.bet365.live.ms2)}` : ''}
                            </span>
                          </div>
                          <div class="leg-pick">
                            <span class="pick-tag">${leg.pick}</span>
                            <strong>${leg.takla_odd ? leg.takla_odd.toFixed(2) : 'İY/MS Kapalı'}</strong>
                          </div>
                        </li>`
                        )
                        .join('')}
                    </ul>
                    <button type="button" class="btn btn-subtle coupon-load-btn" data-coupon-id="${c.id}">
                      Kuponu Sepete Aktar (${c.leg_count} Maç · ${c.total_nesine_odd.toFixed(2)})
                    </button>
                  </article>`
                  )
                  .join('')}</div>`
              : `<p class="panel-desc">Bu sekmede şu an kupon kriterine uyan maç bulunamadı.</p>`
          }
        </div>

        ${
          lv.slip.length
            ? `<div id="customSlipBox" class="slip-box">
                <div class="slip-head">
                  <div>
                    <strong>Kupon Sepetim (Nesine 2/1 – 1/2) · ${lv.slip.length} Maç</strong>
                    <span class="muted-small">Toplam: <strong>${slipTotal.toFixed(2)}</strong> · ${lv.stake} TL → <strong>${(slipTotal * lv.stake).toFixed(2)} TL</strong></span>
                  </div>
                  <div class="slip-controls">
                    <label class="slip-stake">Misli: <input type="number" id="slipStakeInput" min="10" step="10" value="${lv.stake}" /></label>
                    <button type="button" id="clearSlipBtn" class="btn btn-subtle">Temizle</button>
                  </div>
                </div>
                <div class="slip-items">
                  ${lv.slip.map((x) => `<span class="slip-chip"><strong>${x.pick} (${x.nesine_odd.toFixed(2)})</strong> ${x.home} – ${x.away}<button type="button" class="slip-remove" data-remove-code="${x.iddaa_code}">×</button></span>`).join('')}
                </div>
              </div>`
            : ''
        }

        <div class="live-filters">
          <select id="liveStatusFilter" class="compact-select">
            <option value="matched" ${lv.statusFilter === 'matched' ? 'selected' : ''}>Bant Uyumlu (${s.band_matched})</option>
            <option value="top" ${lv.statusFilter === 'top' ? 'selected' : ''}>Tam / Güçlü / Yakın (${s.gold_count + s.strong_count + s.near_count})</option>
            <option value="ustvar" ${lv.statusFilter === 'ustvar' ? 'selected' : ''}>Üst &amp; Var 1.50–1.80 (${s.ust_var_matched})</option>
            <option value="b365" ${lv.statusFilter === 'b365' ? 'selected' : ''}>Bet365 Olanlar (${s.with_bet365})</option>
            <option value="moved" ${lv.statusFilter === 'moved' ? 'selected' : ''}>Oranı Hareket Edenler (${s.moved_nesine + s.moved_bet365})</option>
            <option value="away" ${lv.statusFilter === 'away' ? 'selected' : ''}>Deplasman Favoriler (1/2)</option>
            <option value="all" ${lv.statusFilter === 'all' ? 'selected' : ''}>Tüm Bülten (${s.total_nesine})</option>
          </select>

          <select id="liveTierFilter" class="compact-select">
            <option value="all">Tüm Bantlar</option>
            ${tiers.map((t) => `<option value="${t.id}" ${lv.tierFilter === t.id ? 'selected' : ''}>${t.label} (${t.fav.text})</option>`).join('')}
          </select>

          <input type="search" id="liveSearchInput" class="compact-select live-search" placeholder="Takım, lig veya kod ara..." value="${lv.search}" />
        </div>

        <div tabindex="0" role="region" aria-label="Canlı Bülten" class="table-wrapper">
          <table class="live-table">
            <thead>
              <tr>
                <th>Saat / Kod</th>
                <th>Karşılaşma &amp; Lig</th>
                <th>Puan Durumu</th>
                <th>Nesine (Güncel &amp; Açılış)</th>
                <th>Üst &amp; Var</th>
                <th>2/1 – 1/2</th>
                <th>Bet365 (Kapanış &amp; Açılış)</th>
                <th>Uyum</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              ${
                filtered.length
                  ? filtered
                      .slice(0, 80)
                      .map((m) => {
                        const ev = m.evals[mode];
                        const st = m.standings;
                        const c = m.nesine_close || m.nesine;
                        const o = m.nesine_open || c;
                        const mv = m.nesine_movements || {};
                        const b3 = m.bet365;
                        const inSlip = lv.slip.some((x) => x.iddaa_code === m.iddaa_code);
                        return `
                          <tr class="${ev.status === 'gold' || ev.status === 'strong' ? 'row-highlight' : ''}">
                            <td><strong>${m.time}</strong><span class="sub-line">${m.date} · #${m.iddaa_code}</span></td>
                            <td><div class="match-name">${m.home} – ${m.away}</div><span class="sub-line">${m.league} · MBS ${m.mbs}</span></td>
                            <td>${st ? `<strong>${st.home_rank}. vs ${st.away_rank}.</strong><span class="sub-line">${st.league_size}T · Arada: <strong>${ev.rank_diff}</strong> (%${ev.prop_pct})</span>` : '<span class="muted-small">—</span>'}</td>
                            <td>
                              <div class="oc-stack">
                                <div class="nes-odds-inline">
                                  <span class="oc-label">Güncel</span>
                                  <span class="${ev.fav_side === 'home' ? 'odd-fav' : ''}">${fmtOdd(c.ms1)}${moveArrow(mv, 'ms1')}</span>
                                  <span>${fmtOdd(c.msX)}${moveArrow(mv, 'msX')}</span>
                                  <span class="${ev.fav_side === 'away' ? 'odd-fav' : ''}">${fmtOdd(c.ms2)}${moveArrow(mv, 'ms2')}</span>
                                </div>
                                <div class="b365-row b365-open"><span class="b365-tag">Açılış</span><span>${fmtOdd(o.ms1)}</span>/<span>${fmtOdd(o.msX)}</span>/<span>${fmtOdd(o.ms2)}</span></div>
                              </div>
                            </td>
                            <td>${ev.ust_var_odd ? `<span class="badge ${ev.ust_var_match ? 'badge-ok' : 'badge-muted'}">${ev.ust_var_odd.toFixed(2)}${ev.ust_var_match ? ' ✓' : ''}</span>` : '<span class="muted-small">—</span>'}</td>
                            <td><span class="badge badge-warn">${ev.takla_pick}</span><span class="sub-line">${ev.takla_odd ? `<strong>${ev.takla_odd.toFixed(2)}</strong>` : 'Kapalı'}</span></td>
                            <td>${
                              b3?.live
                                ? `<div class="b365-cell">
                                     <div class="b365-row"><span class="b365-tag b365-tag-live">Kapanış</span><span>${fmtOdd(b3.live.ms1)}${moveArrow(b3.movements, 'ms1')}</span>/<span>${fmtOdd(b3.live.msX)}${moveArrow(b3.movements, 'msX')}</span>/<span>${fmtOdd(b3.live.ms2)}${moveArrow(b3.movements, 'ms2')}</span></div>
                                     <div class="b365-row b365-open"><span class="b365-tag">Açılış</span><span>${fmtOdd(b3.open.ms1)}</span>/<span>${fmtOdd(b3.open.msX)}</span>/<span>${fmtOdd(b3.open.ms2)}</span></div>
                                   </div>`
                                : '<span class="muted-small">—</span>'
                            }</td>
                            <td>${statusBadge(ev.status)}</td>
                            <td>
                              <div class="row-actions">
                                <button type="button" class="btn btn-subtle btn-xs" data-live-load="${m.iddaa_code}">Analiz</button>
                                <button type="button" class="btn ${inSlip ? 'btn-active-slip' : 'btn-subtle'} btn-xs" data-live-slip="${m.iddaa_code}">${inSlip ? '✓' : '+ Kupon'}</button>
                              </div>
                            </td>
                          </tr>`;
                      })
                      .join('')
                  : `<tr><td colspan="9" style="text-align:center;padding:1.4rem;color:var(--muted)">Filtreye uyan maç yok.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      `;
    }

    liveRadarRoot.innerHTML = `
      <div class="panel-header">
        <div>
          <h2 id="live-radar-title">Canlı Nesine + Bet365 Radarı — ${mode === 'oransal' ? 'Oransal' : 'Sistemsel'}</h2>
          <p class="panel-desc">Açılış &amp; Kapanış takibi (KV Kilitli) · Son senkron: <strong>${syncedAt}</strong></p>
        </div>
        <div class="live-head-actions">
          <span class="badge badge-ok"><span class="live-dot" aria-hidden="true"></span> CANLI · <span id="liveCountdown">${lv.countdown}</span>sn</span>
          <button type="button" id="refreshLiveBtn" class="btn btn-subtle" ${lv.loading ? 'disabled' : ''}>${lv.loading ? '⏳ Taranıyor...' : '↻ Şimdi Yenile'}</button>
        </div>
      </div>
      ${body}
    `;

    bindLiveEvents();
  }

  function bindLiveEvents() {
    document.getElementById('refreshLiveBtn')?.addEventListener('click', () => fetchLive(true));
    document.getElementById('liveStatusFilter')?.addEventListener('change', (e) => { state.live.statusFilter = e.target.value; renderLiveRadar(); });
    document.getElementById('liveTierFilter')?.addEventListener('change', (e) => { state.live.tierFilter = e.target.value; renderLiveRadar(); });
    document.getElementById('liveSearchInput')?.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.live.search = e.target.value;
      renderLiveRadar();
      const inp = document.getElementById('liveSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    document.getElementById('slipStakeInput')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      if (Number.isFinite(v) && v > 0) { state.live.stake = v; renderLiveRadar(); }
    });
    document.getElementById('clearSlipBtn')?.addEventListener('click', () => { state.live.slip = []; saveSlip(); renderLiveRadar(); });

    liveRadarRoot.querySelectorAll('[data-coupon-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = (state.live.data?.coupons?.[state.mode] || []).find((x) => x.id === btn.dataset.couponId);
        if (!c) return;
        state.live.slip = c.legs.map((l) => ({ iddaa_code: l.iddaa_code, home: l.home, away: l.away, pick: l.pick, nesine_odd: l.takla_odd || l.nesine_odd }));
        saveSlip();
        renderLiveRadar();
      });
    });

    liveRadarRoot.querySelectorAll('[data-remove-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.live.slip = state.live.slip.filter((x) => x.iddaa_code !== btn.dataset.removeCode);
        saveSlip();
        renderLiveRadar();
      });
    });

    liveRadarRoot.querySelectorAll('[data-live-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = (state.live.data?.matches || []).find((x) => x.iddaa_code === btn.dataset.liveLoad);
        if (!m) return;
        const ev = m.evals[state.mode];
        if (ev.mapped_league) { state.leagueSize = ev.mapped_league; leagueSelect.value = String(ev.mapped_league); }
        if (ev.fav_rank) { state.favRank = Math.min(state.leagueSize, ev.fav_rank); favRankInput.value = String(state.favRank); }
        if (ev.opp_rank) { state.oppRank = Math.min(state.leagueSize, ev.opp_rank); oppRankInput.value = String(state.oppRank); }
        state.favOdd = ev.fav_odd; favOddInput.value = ev.fav_odd.toFixed(2);
        state.drawOdd = ev.draw_odd; drawOddInput.value = ev.draw_odd.toFixed(2);
        state.oppOdd = ev.opp_odd; oppOddInput.value = ev.opp_odd.toFixed(2);
        renderAnalyzer();
        document.getElementById('analyzer-title').scrollIntoView({ behavior: 'smooth' });
      });
    });

    liveRadarRoot.querySelectorAll('[data-live-slip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = (state.live.data?.matches || []).find((x) => x.iddaa_code === btn.dataset.liveSlip);
        if (!m) return;
        const idx = state.live.slip.findIndex((x) => x.iddaa_code === m.iddaa_code);
        if (idx >= 0) state.live.slip.splice(idx, 1);
        else {
          const ev = m.evals[state.mode];
          state.live.slip.push({ iddaa_code: m.iddaa_code, home: m.home, away: m.away, pick: ev.takla_pick, nesine_odd: ev.takla_odd || ev.fav_odd });
        }
        saveSlip();
        renderLiveRadar();
      });
    });
  }

  async function enrichBet365InBatches() {
    const matches = state.live.data?.matches || [];
    const targets = matches
      .filter((m) => m.fs_id && !m.bet365 && Math.max(m.evals.oransal.score, m.evals.sistemsel.score) >= 40)
      .sort((a, b) => Math.max(b.evals.oransal.score, b.evals.sistemsel.score) - Math.max(a.evals.oransal.score, a.evals.sistemsel.score))
      .slice(0, 12);

    for (let i = 0; i < targets.length; i += 3) {
      const chunk = targets.slice(i, i + 3);
      const q = chunk.map((m) => `${m.fs_id}:${m.fs_home_pid || ''}:${m.fs_away_pid || ''}:${m.iddaa_code}`).join(',');
      try {
        const res = await fetch(`/api/bet365?q=${encodeURIComponent(q)}`);
        if (!res.ok) continue;
        const map = await res.json();
        let updated = false;
        for (const m of chunk) {
          if (map[m.iddaa_code]) {
            m.bet365 = map[m.iddaa_code];
            updated = true;
          }
        }
        if (updated && state.live.data?.summaries) {
          const cnt = matches.filter((x) => x.bet365).length;
          const mvCnt = matches.filter((x) => Object.keys(x.bet365?.movements || {}).length > 0).length;
          state.live.data.summaries.oransal.with_bet365 = cnt;
          state.live.data.summaries.sistemsel.with_bet365 = cnt;
          state.live.data.summaries.oransal.moved_bet365 = mvCnt;
          state.live.data.summaries.sistemsel.moved_bet365 = mvCnt;
          renderLiveRadar();
        }
      } catch {
        // ignore single batch failure
      }
    }
  }

  async function fetchLive(force = false, silent = false) {
    if (!silent) { state.live.loading = true; state.live.error = null; renderLiveRadar(); }
    try {
      const res = await fetch(`/api/live${force ? '?refresh=1' : ''}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      state.live.data = json;
      state.live.countdown = POLL_SEC;
      renderHeader();
      renderLiveRadar();
      enrichBet365InBatches();
    } catch (err) {
      if (!silent) state.live.error = err.message || 'Bağlantı hatası';
    } finally {
      state.live.loading = false;
      renderHeader();
      renderLiveRadar();
    }
  }

  // === ANALYZER, REFERENCE MATCHES, CARDS & MATRIX ===
  function renderAnalyzer() {
    const tiers = getTiers();
    const n = state.leagueSize;
    const fav = Math.max(1, Math.min(n, state.favRank));
    const opp = Math.max(1, Math.min(n, state.oppRank));
    const diff = betweenTeams(fav, opp);

    rankSummaryText.innerHTML = `Aradaki Takım Sayısı: <strong>${diff} takım</strong> (${n} takımlı lig · ${fav}. vs ${opp}.)`;
    favPosPct.textContent = `Favori: %${((fav / n) * 100).toFixed(1)}`;
    oppPosPct.textContent = `Rakip: %${((opp / n) * 100).toFixed(1)}`;
    rankPctText.textContent = `Oransal Fark: %${((diff / n) * 100).toFixed(1)}`;

    const lo = Math.min(fav, opp), hi = Math.max(fav, opp);
    rankTrack.innerHTML = '';
    for (let i = 1; i <= n; i++) {
      const slot = document.createElement('div');
      slot.className = 'rank-slot' + (i === fav ? ' is-fav' : i === opp ? ' is-opp' : i > lo && i < hi ? ' is-between' : '');
      slot.textContent = n <= 24 || i === fav || i === opp ? String(i) : '';
      rankTrack.appendChild(slot);
    }

    const matches = tiers.filter((t) => {
      const [min, max] = t.diffs[n];
      const bDiff = t.bridgeDiff?.[n];
      return (diff >= min && diff <= max) || (bDiff !== undefined && diff === bDiff);
    });

    analyzerResult.className = 'result-box';
    if (fav === opp) {
      analyzerResult.classList.add('is-warn');
      analyzerResult.innerHTML = '<strong>Farklı iki takım sırası girin.</strong>';
    } else if (matches.length) {
      analyzerResult.classList.add('is-match');
      analyzerResult.innerHTML = matches
        .map((tier, idx) => {
          const isBridge = tier.bridgeDiff?.[n] === diff;
          const activeFav = isBridge && tier.bridgeFav ? tier.bridgeFav : tier.fav;
          const checks = [];
          if (state.favOdd !== null) checks.push({ label: `Favori ${state.favOdd.toFixed(2)}`, ok: inRange(state.favOdd, activeFav), exp: activeFav.text });
          if (state.drawOdd !== null) checks.push({ label: `Beraberlik ${state.drawOdd.toFixed(2)}`, ok: inRange(state.drawOdd, tier.draw), exp: tier.draw.text });
          if (state.oppOdd !== null) checks.push({ label: `Rakip ${state.oppOdd.toFixed(2)}`, ok: inRange(state.oppOdd, tier.opp), exp: tier.opp.text });
          return `
            <div ${idx > 0 ? 'style="margin-top:0.8rem;padding-top:0.8rem;border-top:1px solid var(--border)"' : ''}>
              <div class="result-head">
                <strong>${tier.label} ${isBridge ? '(Geçiş Kuralı)' : '— Eşleşme'}</strong>
                <span class="badge badge-ok">✓ ${n}T · ${isBridge ? `${diff} takım geçişi` : formatDiff(tier.diffs[n])}</span>
              </div>
              <div class="odds-pills">
                <span class="odd-chip">Favori: <strong>${activeFav.text}</strong></span>
                <span class="odd-chip">Beraberlik: <strong>${tier.draw.text}</strong></span>
                <span class="odd-chip">Rakip: <strong>${tier.opp.text}</strong></span>
                <span class="odd-chip">Üst &amp; Var: <strong>1.50 – 1.80</strong></span>
              </div>
              ${checks.length ? `<div class="odd-check-list">${checks.map((c) => `<span class="badge ${c.ok ? 'badge-ok' : 'badge-warn'}">${c.ok ? '✓' : '!'} ${c.label} ${c.ok ? 'uyumlu' : `(hedef: ${c.exp})`}</span>`).join('')}</div>` : ''}
            </div>`;
        })
        .join('');
    } else {
      analyzerResult.classList.add('is-warn');
      analyzerResult.innerHTML = `<strong>Bant Dışı (${diff} takım)</strong><p class="panel-desc">${n} takımlı ligde aradaki ${diff} takım doğrudan banda düşmüyor.</p>`;
    }

    renderMatrix();
    renderTierCards();
  }

  function renderDriveMatches() {
    const tiers = getTiers();
    matchTierFilter.innerHTML = `<option value="all">Tüm Maçlar</option>` + tiers.map((t) => `<option value="${t.id}" ${state.matchTierFilter === t.id ? 'selected' : ''}>${t.label} (${t.fav.text})</option>`).join('');

    const filtered = DRIVE_MATCHES.filter((m) => {
      if (state.matchTierFilter === 'all') return true;
      const t = tiers.find((x) => inRange(m.odds[m.favSide], x.fav));
      return t && t.id === state.matchTierFilter;
    });

    matchesGrid.innerHTML = filtered
      .map((m) => {
        const diff = betweenTeams(m.homeRank, m.awayRank);
        const favOdd = m.odds[m.favSide];
        const oddTier = tiers.find((t) => inRange(favOdd, t.fav));
        const bDiff = oddTier?.bridgeDiff?.[m.leagueSize];
        const bridgeOk = Boolean(oddTier && bDiff !== undefined && diff === bDiff && oddTier.bridgeFav && inRange(favOdd, oddTier.bridgeFav));
        const rankOk = oddTier ? (diff >= oddTier.diffs[m.leagueSize][0] && diff <= oddTier.diffs[m.leagueSize][1]) || bridgeOk : false;
        return `
          <article class="match-card">
            <div class="match-top"><span>${m.leagueName} · <strong>${m.leagueSize}T</strong></span><span class="badge badge-info">${m.pattern}</span></div>
            <div class="match-teams">
              <div class="team-col"><span class="team-name">${m.home}</span><span class="team-rank">${m.homeRank}. sıra</span></div>
              <div class="score-pill"><span class="score-ms">${m.scoreMs}</span><span class="score-ht">${m.scoreHt}</span></div>
              <div class="team-col" style="text-align:right"><span class="team-name">${m.away}</span><span class="team-rank">${m.awayRank}. sıra</span></div>
            </div>
            <div class="nesine-odds">
              <div class="odd-box"><span class="odd-code">1 (Ev)</span><span class="odd-val">${m.odds.home.toFixed(2)}</span></div>
              <div class="odd-box"><span class="odd-code">X (Ber.)</span><span class="odd-val">${m.odds.draw.toFixed(2)}</span></div>
              <div class="odd-box is-winner"><span class="odd-code">2 (Favori)</span><span class="odd-val">${m.odds.away.toFixed(2)}</span></div>
            </div>
            <div class="match-meta">
              <span class="badge badge-info">Arada: ${diff} takım</span>
              ${oddTier ? `<span class="badge ${rankOk ? 'badge-ok' : 'badge-warn'}">${oddTier.label} ${rankOk ? '· Tam Uyum' : `· Hedef ${formatDiff(oddTier.diffs[m.leagueSize])}`}</span>` : ''}
              <span class="badge badge-ok">Üst &amp; Var: ${m.odds.ustVar.toFixed(2)} ✓</span>
              <span class="badge badge-warn">1/2: ${m.odds.iyms12.toFixed(2)}</span>
            </div>
            <div class="match-actions">
              <button type="button" class="btn btn-primary" data-drive-load="${m.id}">Analizöre Aktar</button>
              <button type="button" class="btn btn-subtle" data-drive-screens="${m.id}">Ekran Görüntüsü</button>
            </div>
          </article>`;
      })
      .join('');
  }

  function renderTierCards() {
    const tiers = getTiers();
    const lgs = state.cardLeagueFilter === 'all' ? LEAGUES : [Number(state.cardLeagueFilter)];
    tierCards.innerHTML = tiers
      .map((t) => {
        const isSel = state.selectedTierId === t.id;
        return `
          <article class="tier-card ${isSel ? 'is-selected' : ''}" data-tier="${t.id}">
            <div class="tier-card-top"><span class="tier-tag">${t.label}</span><span class="tier-fav">${t.fav.text}</span></div>
            <div class="tier-odds-row">
              <div><span>Beraberlik</span><strong>${t.draw.text}</strong></div>
              <div><span>Rakip</span><strong>${t.opp.text}</strong></div>
            </div>
            <div class="tier-leagues">
              ${lgs.map((lg) => `<div class="tier-league-item ${lg === state.leagueSize ? 'is-highlight' : ''}"><span>${lg}T</span><span>${formatDiff(t.diffs[lg])}</span></div>`).join('')}
            </div>
          </article>`;
      })
      .join('');
  }

  function renderMatrix() {
    const tiers = getTiers();
    const diff = betweenTeams(state.favRank, state.oppRank);
    matrixHead.innerHTML = `<tr><th scope="col">Lig</th>${tiers
      .map(
        (t) => `<th scope="col"><span class="th-tier">${t.label}</span><span class="th-odds">${t.fav.text}</span><span class="th-sub">X: ${t.draw.text} · R: ${t.opp.text}</span></th>`
      )
      .join('')}</tr>`;

    matrixBody.innerHTML = LEAGUES.map((lg) => {
      const cells = tiers
        .map((t) => {
          const [min, max] = t.diffs[lg];
          const bNum = t.bridgeDiff?.[lg];
          const isMatch = lg === state.leagueSize && ((diff >= min && diff <= max) || (bNum !== undefined && diff === bNum));
          const bHtml = bNum !== undefined ? `<span class="cell-pct">(${bNum}: ${t.bridgeFav.min.toFixed(2)}–${t.bridgeFav.max.toFixed(2)})</span>` : '';
          return `<td class="matrix-cell ${isMatch ? 'is-active' : ''} ${state.selectedTierId === t.id ? 'is-col-focus' : ''}" data-league="${lg}" data-tier="${t.id}"><span class="cell-diff">${formatDiff([min, max])}</span>${bHtml}</td>`;
        })
        .join('');
      return `<tr><th scope="row">${lg} Takımlı</th>${cells}</tr>`;
    }).join('');
  }

  function renderAll() {
    renderHeader();
    renderLiveRadar();
    renderAnalyzer();
    renderDriveMatches();
  }

  // Global Listeners
  tabOransal.addEventListener('click', () => switchMode('oransal'));
  tabSistemsel.addEventListener('click', () => switchMode('sistemsel'));

  leagueSelect.addEventListener('change', () => {
    state.leagueSize = Number(leagueSelect.value);
    favRankInput.max = oppRankInput.max = String(state.leagueSize);
    if (state.favRank > state.leagueSize) { state.favRank = 1; favRankInput.value = '1'; }
    if (state.oppRank > state.leagueSize) { state.oppRank = state.leagueSize; oppRankInput.value = String(state.leagueSize); }
    renderAnalyzer();
  });
  favRankInput.addEventListener('input', () => { const v = Number(favRankInput.value); if (v >= 1) { state.favRank = Math.min(state.leagueSize, Math.round(v)); renderAnalyzer(); } });
  oppRankInput.addEventListener('input', () => { const v = Number(oppRankInput.value); if (v >= 1) { state.oppRank = Math.min(state.leagueSize, Math.round(v)); renderAnalyzer(); } });
  [[favOddInput, 'favOdd'], [drawOddInput, 'drawOdd'], [oppOddInput, 'oppOdd']].forEach(([el, k]) => {
    el.addEventListener('input', () => { state[k] = parseOptFloat(el.value); renderAnalyzer(); });
  });
  resetBtn.addEventListener('click', () => {
    state.leagueSize = 18; state.favRank = 4; state.oppRank = 12; state.favOdd = 1.60; state.drawOdd = 3.54; state.oppOdd = 3.50;
    leagueSelect.value = '18'; favRankInput.value = '4'; oppRankInput.value = '12';
    favOddInput.value = '1.60'; drawOddInput.value = '3.54'; oppOddInput.value = '3.50';
    renderAnalyzer();
  });

  matchTierFilter.addEventListener('change', () => { state.matchTierFilter = matchTierFilter.value; renderDriveMatches(); });
  cardLeagueSelect.addEventListener('change', () => { state.cardLeagueFilter = cardLeagueSelect.value; renderTierCards(); });

  tierCards.addEventListener('click', (e) => {
    const card = e.target.closest('.tier-card');
    if (!card) return;
    state.selectedTierId = state.selectedTierId === card.dataset.tier ? null : card.dataset.tier;
    renderTierCards();
    renderMatrix();
  });

  matrixBody.addEventListener('click', (e) => {
    const cell = e.target.closest('.matrix-cell');
    if (!cell) return;
    const lg = Number(cell.dataset.league);
    const t = getTiers().find((x) => x.id === cell.dataset.tier);
    if (!t) return;
    const [min] = t.diffs[lg];
    state.leagueSize = lg;
    state.favRank = Math.max(1, Math.min(3, lg - min - 1));
    state.oppRank = Math.min(lg, state.favRank + min + 1);
    leagueSelect.value = String(lg);
    favRankInput.value = String(state.favRank);
    oppRankInput.value = String(state.oppRank);
    renderAnalyzer();
    document.getElementById('analyzer-title').scrollIntoView({ behavior: 'smooth' });
  });

  matchesGrid.addEventListener('click', (e) => {
    const loadBtn = e.target.closest('[data-drive-load]');
    const scrBtn = e.target.closest('[data-drive-screens]');
    if (loadBtn) {
      const m = DRIVE_MATCHES.find((x) => x.id === loadBtn.dataset.driveLoad);
      if (!m) return;
      state.leagueSize = m.leagueSize; state.favRank = m.awayRank; state.oppRank = m.homeRank;
      state.favOdd = m.odds.away; state.drawOdd = m.odds.draw; state.oppOdd = m.odds.home;
      leagueSelect.value = String(m.leagueSize); favRankInput.value = String(m.awayRank); oppRankInput.value = String(m.homeRank);
      favOddInput.value = m.odds.away.toFixed(2); drawOddInput.value = m.odds.draw.toFixed(2); oppOddInput.value = m.odds.home.toFixed(2);
      renderAnalyzer();
      document.getElementById('analyzer-title').scrollIntoView({ behavior: 'smooth' });
    } else if (scrBtn) {
      const m = DRIVE_MATCHES.find((x) => x.id === scrBtn.dataset.driveScreens);
      if (!m) return;
      dialogTitle.textContent = `${m.home} ${m.scoreMs} ${m.away}`;
      dialogSubtitle.textContent = `${m.leagueName} (${m.leagueSize}T) · 1: ${m.odds.home} | X: ${m.odds.draw} | 2: ${m.odds.away} · Ü&V: ${m.odds.ustVar} · 1/2: ${m.odds.iyms12}`;
      dialogImages.innerHTML = m.screenshots.map((s) => `<figure class="dialog-figure"><figcaption>${s.label}</figcaption><img src="${s.src}" alt="${s.label}" loading="lazy" /></figure>`).join('');
      screenshotDialog.showModal();
    }
  });

  closeDialogBtn.addEventListener('click', () => screenshotDialog.close());
  screenshotDialog.addEventListener('click', (e) => { if (e.target === screenshotDialog) screenshotDialog.close(); });

  // Theme
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    themeToggle.querySelector('.theme-icon').textContent = t === 'dark' ? '☀️' : '🌙';
    themeToggle.querySelector('.theme-label').textContent = t === 'dark' ? 'Açık' : 'Koyu';
  }
  const savedTheme = localStorage.getItem('os-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(savedTheme);
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('os-theme', next);
    applyTheme(next);
  });

  // 60s continuous auto-refresh
  setInterval(() => {
    if (state.live.loading) return;
    state.live.countdown -= 1;
    const el = document.getElementById('liveCountdown');
    if (el) el.textContent = String(Math.max(0, state.live.countdown));
    if (state.live.countdown <= 0) {
      state.live.countdown = POLL_SEC;
      fetchLive(false, true);
    }
  }, 1000);

  document.body.dataset.tab = state.mode;
  renderAll();
  fetchLive(false);
})();
