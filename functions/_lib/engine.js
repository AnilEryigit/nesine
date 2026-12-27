/**
 * Cloudflare Pages Functions Live Engine — Oransal & Sistemsel (Nesine + Bet365 + Standings + 2/1-1/2)
 * Zero old Biyolist / 6-rule strategies. Persists Opening/Closing odds in Cloudflare KV (OPENING_KV).
 */

const NESINE_FULL_URL = 'https://bulten.nesine.com/api/bulten/getprebultenfull';
const IDDAA_IYMS_URL = 'https://sportsbookv2.iddaa.com/sportsbook/events?st=1&type=0&version=0';
const KV_STORE_KEY = 'opening_store_v3_os';

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const NESINE_HEADERS = {
  'User-Agent': UA,
  Accept: 'application/json, text/plain, */*',
  Referer: 'https://www.nesine.com/iddaa',
  Origin: 'https://www.nesine.com',
};
const FS_HEADERS = { 'User-Agent': UA, 'x-fsign': 'SW9D1eZo' };
const GQL_HEADERS = {
  'User-Agent': UA,
  Origin: 'https://www.flashscore.com',
  Referer: 'https://www.flashscore.com/',
};

const SUPPORTED_LEAGUES = [10, 12, 14, 15, 16, 18, 20, 22, 24, 30];
const UST_VAR_RANGE = [1.50, 1.80];

const STOP_WORDS = new Set([
  'fc', 'fk', 'sk', 'sc', 'ac', 'cf', 'cd', 'ud', 'sd', 'rc', 'as', 'ss', 'us',
  'bk', 'if', 'ik', 'sv', 'tsg', 'vfb', 'vfl', 'rb', 'club', 'kulubu', 'spor',
  'de', 'la', 'el', 'al', 'united', 'utd', 'city', 'real', 'atletico', 'sporting',
  'inter', 'athletic', 'afc', 'calcio', 'nk', 'ks', 'gks', 'youth', 'reserves',
]);

export const TIERS_BY_MODE = {
  oransal: [
    {
      id: 'tier-0',
      label: 'Bant 1',
      fav: [1.60, 1.70],
      draw: [3.00, 3.50],
      opp: [3.00, 3.50],
      diffs: { 10: [1, 2], 12: [2, 3], 14: [3, 4], 15: [4, 4], 16: [4, 5], 18: [5, 6], 20: [6, 7], 22: [7, 8], 24: [8, 9], 30: [11, 12] },
    },
    {
      id: 'tier-1',
      label: 'Bant 2',
      fav: [1.50, 1.60],
      draw: [3.20, 4.00],
      opp: [3.30, 4.00],
      diffs: { 10: [3, 4], 12: [4, 5], 14: [5, 6], 15: [6, 6], 16: [6, 7], 18: [7, 8], 20: [8, 9], 22: [9, 10], 24: [10, 11], 30: [13, 14] },
    },
    {
      id: 'tier-2',
      label: 'Bant 3',
      fav: [1.40, 1.50],
      draw: [3.20, 4.00],
      opp: [3.30, 4.30],
      diffs: { 10: [5, 6], 12: [6, 7], 14: [7, 8], 15: [8, 8], 16: [8, 9], 18: [9, 10], 20: [10, 11], 22: [11, 12], 24: [12, 13], 30: [15, 16] },
    },
    {
      id: 'tier-3',
      label: 'Bant 4',
      fav: [1.30, 1.40],
      draw: [3.20, 4.50],
      opp: [4.00, 5.20],
      diffs: { 10: [7, 7], 12: [8, 9], 14: [9, 10], 15: [10, 10], 16: [10, 11], 18: [11, 12], 20: [12, 13], 22: [13, 14], 24: [14, 15], 30: [17, 18] },
    },
    {
      id: 'tier-4',
      label: 'Bant 5',
      fav: [1.20, 1.30],
      draw: [4.00, 5.00],
      opp: [4.00, 7.00],
      diffs: { 10: [8, 8], 12: [10, 10], 14: [11, 12], 15: [12, 12], 16: [12, 13], 18: [13, 14], 20: [14, 15], 22: [15, 16], 24: [16, 17], 30: [19, 20] },
    },
  ],
  sistemsel: [
    {
      id: 'tier-1',
      label: 'Bant 1',
      fav: [1.50, 1.60],
      draw: [3.20, 4.00],
      opp: [3.30, 4.00],
      diffs: { 10: [3, 4], 12: [4, 5], 14: [5, 6], 15: [6, 6], 16: [6, 7], 18: [7, 8], 20: [8, 9], 22: [9, 10], 24: [10, 11], 30: [13, 14] },
      bridgeFav: [1.45, 1.55],
      bridgeDiff: { 10: 5, 12: 6, 14: 7, 16: 8, 18: 9, 20: 10, 22: 11, 24: 12, 30: 15 },
    },
    {
      id: 'tier-2',
      label: 'Bant 2',
      fav: [1.40, 1.50],
      draw: [3.20, 4.00],
      opp: [3.30, 4.30],
      diffs: { 10: [4, 5], 12: [5, 6], 14: [6, 7], 15: [7, 7], 16: [7, 8], 18: [8, 9], 20: [9, 10], 22: [10, 11], 24: [11, 12], 30: [14, 15] },
      bridgeFav: [1.35, 1.45],
      bridgeDiff: { 10: 6, 12: 7, 14: 8, 16: 9, 18: 10, 20: 11, 22: 12, 24: 13, 30: 16 },
    },
    {
      id: 'tier-3',
      label: 'Bant 3',
      fav: [1.30, 1.40],
      draw: [3.20, 4.50],
      opp: [4.00, 5.20],
      diffs: { 10: [5, 6], 12: [6, 7], 14: [7, 8], 15: [8, 8], 16: [8, 9], 18: [9, 10], 20: [10, 11], 22: [11, 12], 24: [12, 13], 30: [15, 16] },
      bridgeFav: [1.25, 1.35],
      bridgeDiff: { 10: 7, 12: 8, 14: 9, 16: 10, 18: 11, 20: 12, 22: 13, 24: 14, 30: 17 },
    },
    {
      id: 'tier-4',
      label: 'Bant 4',
      fav: [1.20, 1.30],
      draw: [4.00, 5.00],
      opp: [4.00, 7.00],
      diffs: { 10: [6, 7], 12: [7, 8], 14: [8, 9], 15: [9, 9], 16: [9, 10], 18: [10, 11], 20: [11, 12], 22: [12, 13], 24: [13, 14], 30: [16, 17] },
      bridgeFav: [1.20, 1.25],
      bridgeDiff: { 10: 8, 12: 9, 14: 10, 16: 11, 18: 12, 20: 13, 22: 14, 24: 15, 30: 18 },
    },
  ],
};

function toOdd(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 1.0 ? Math.round(n * 100) / 100 : null;
}

function prepTeam(s) {
  const tr = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
  const norm = (s || '')
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, (c) => tr[c] || c)
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const all = norm ? norm.split(' ').filter((t) => t.length >= 2) : [];
  const filt = all.filter((t) => !STOP_WORDS.has(t));
  return { norm, toks: filt.length ? filt : all };
}

function teamsMatchPrep(pa, pb) {
  const na = pa.norm;
  const nb = pb.norm;
  if (!na || !nb) return false;
  if (na === nb || na.includes(nb) || nb.includes(na)) return true;
  const ta = pa.toks;
  const tb = pb.toks;
  for (let i = 0; i < ta.length; i++) {
    const x = ta[i];
    for (let j = 0; j < tb.length; j++) {
      const y = tb[j];
      if (x === y) return true;
      if (x.length >= 4 && y.length >= 4 && (y.startsWith(x.slice(0, 4)) || x.startsWith(y.slice(0, 4)))) {
        return true;
      }
    }
  }
  return false;
}

function nearestLeague(size) {
  let best = SUPPORTED_LEAGUES[0];
  let bestD = Infinity;
  for (const lg of SUPPORTED_LEAGUES) {
    const d = Math.abs(lg - size);
    if (d < bestD) {
      bestD = d;
      best = lg;
    }
  }
  return best;
}

function inRange(val, [lo, hi]) {
  return typeof val === 'number' && val >= lo - 1e-9 && val <= hi + 1e-9;
}

function betweenTeams(favRank, oppRank) {
  const raw = oppRank - favRank;
  if (raw > 0) return Math.max(0, raw - 1);
  if (raw < 0) return Math.min(0, raw + 1);
  return 0;
}

function computeMovements(openO, closeO) {
  if (!openO || !closeO) return {};
  const moves = {};
  for (const k of ['ms1', 'msX', 'ms2', 'ust_var', 'iyms_2_1', 'iyms_1_2']) {
    const o = openO[k];
    const c = closeO[k];
    if (typeof o === 'number' && typeof c === 'number') {
      const d = Math.round((c - o) * 100) / 100;
      if (Math.abs(d) >= 0.01) {
        moves[k] = { from: o, to: c, delta: d, dir: d > 0 ? 'up' : 'down' };
      }
    }
  }
  return moves;
}

function formatIstanbulDateTime(utcMs) {
  const dt = new Date(utcMs);
  const date = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(dt);
  const time = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(dt);
  return { date, time };
}

async function fetchNesineEvents() {
  const res = await fetch(NESINE_FULL_URL, { headers: NESINE_HEADERS });
  if (!res.ok) throw new Error(`Nesine API HTTP ${res.status}`);
  const data = await res.json();
  const events = data?.sg?.EA || [];
  const leagues = data?.sg?.LA || [];
  const leagueMap = new Map();
  for (const l of leagues) {
    leagueMap.set(l.LID, l.CC ? `${l.CC} • ${l.N || '-'}` : l.N || '-');
  }

  const nowMs = Date.now();
  const out = [];
  for (const e of events) {
    if (e.TYPE !== 1 || !e.ESD || e.ESD <= nowMs) continue;
    if (!e.HN || !e.AN || !Array.isArray(e.MA) || !e.MA.length) continue;

    let ms1 = null, msX = null, ms2 = null, ust25 = null, kgVar = null, ustVar = null;
    for (const m of e.MA) {
      const oca = m.OCA || [];
      const byN = (n) => toOdd(oca.find((o) => o.N === n)?.O);
      if (m.MTID === 1) {
        ms1 = byN(1); msX = byN(2); ms2 = byN(3);
      } else if (m.MTID === 12 && m.SOV === 2.5) {
        ust25 = byN(2);
      } else if (m.MTID === 38) {
        kgVar = byN(1);
      } else if (m.MTID === 446 && m.SOV === 2.5) {
        ustVar = byN(2);
      }
    }
    if (!ms1 || !msX || !ms2) continue;

    const { date, time } = formatIstanbulDateTime(e.ESD);
    out.push({
      iddaa_code: String(e.C || ''),
      utc_ms: Number(e.ESD),
      ts: Math.floor(Number(e.ESD) / 1000),
      date,
      time,
      league: leagueMap.get(e.LC) || '-',
      mbs: e.EMBS ? String(e.EMBS) : '-',
      home: e.HN,
      away: e.AN,
      nesine: { ms1, msX, ms2, ust25, kgVar, ust_var: ustVar, iyms_2_1: null, iyms_1_2: null },
    });
  }
  out.sort((a, b) => a.utc_ms - b.utc_ms);
  return out;
}

async function fetchIddaaIymsOdds() {
  try {
    const res = await fetch(IDDAA_IYMS_URL, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (!res.ok) return [];
    const data = await res.json();
    const out = [];
    for (const ev of data?.data?.events || []) {
      if (ev.sid !== 1) continue;
      let iy21 = null, iy12 = null, ustVar = null;
      for (const m of ev.m || []) {
        const omap = {};
        for (const o of m.o || []) omap[o.n] = toOdd(o.odd);
        if (omap['1/2'] && omap['2/1']) {
          iy21 = omap['2/1'];
          iy12 = omap['1/2'];
        }
        if (omap['Üst ve Var']) ustVar = omap['Üst ve Var'];
      }
      if (iy21 || iy12 || ustVar) {
        out.push({
          ts: Number(ev.d || 0),
          home: ev.hn || '',
          away: ev.an || '',
          iyms_2_1: iy21,
          iyms_1_2: iy12,
          ust_var: ustVar,
        });
      }
    }
    return out;
  } catch {
    return [];
  }
}

async function fetchFlashScoreSchedule() {
  const urls = [0, 1].map((off) => `https://local-global.flashscore.ninja/2/x/feed/f_1_${off}_3_tr-tr_4`);
  const raws = await Promise.all(
    urls.map((u) => fetch(u, { headers: FS_HEADERS }).then((r) => (r.ok ? r.text() : '')).catch(() => ''))
  );
  const results = [];
  const seen = new Set();
  for (const raw of raws) {
    if (!raw) continue;
    const blocks = raw.split('~ZA÷');
    for (let i = 1; i < blocks.length; i++) {
      const parts = blocks[i].split('~AA÷');
      const header = parts[0].split('¬');
      const hkv = {};
      for (let h = 1; h < header.length; h++) {
        const idx = header[h].indexOf('÷');
        if (idx > 0) hkv[header[h].slice(0, idx)] = header[h].slice(idx + 1);
      }
      const ze = hkv.ZE || '';
      const zc = hkv.ZC || '';

      for (let j = 1; j < parts.length; j++) {
        const fields = parts[j].split('¬');
        const eid = fields[0];
        if (!eid || seen.has(eid)) continue;
        const kv = {};
        for (let f = 1; f < fields.length; f++) {
          const idx = fields[f].indexOf('÷');
          if (idx > 0) kv[fields[f].slice(0, idx)] = fields[f].slice(idx + 1);
        }
        const home = kv.AE || kv.CX || '';
        const away = kv.AF || '';
        if (!home || !away) continue;
        seen.add(eid);
        results.push({
          fs_id: eid,
          ts: Number(kv.AD || 0),
          ze,
          zc,
          home,
          away,
          home_pid: kv.JA || null,
          away_pid: kv.JB || null,
          home_tid: kv.PX || null,
          away_tid: kv.PY || null,
        });
      }
    }
  }
  return results;
}

async function fetchLeagueStandings(ze, zc) {
  if (!ze || !zc) return [];
  try {
    const res = await fetch(`https://local-global.flashscore.ninja/2/x/feed/to_${ze}_${zc}_1`, { headers: FS_HEADERS });
    if (!res.ok) return [];
    const txt = await res.text();
    if (!txt.includes('~TR÷')) return [];

    const tables = [];
    let current = [];
    const rows = txt.split('~TR÷');
    for (let i = 1; i < rows.length; i++) {
      const segs = rows[i].split('¬');
      const digits = segs[0].replace(/[^0-9]/g, '');
      if (!digits) continue;
      const rank = Number(digits);
      const kv = {};
      for (let k = 1; k < segs.length; k++) {
        const idx = segs[k].indexOf('÷');
        if (idx > 0) kv[segs[k].slice(0, idx)] = segs[k].slice(idx + 1);
      }
      const entry = {
        rank,
        name: kv.TN || '',
        _p: prepTeam(kv.TN || ''),
        tid: kv.TI || '',
        played: Number(kv.TM || 0) || 0,
        points: Number(kv.TP || 0) || 0,
      };
      if (rank === 1 && current.length) {
        tables.push(current);
        current = [];
      }
      current.push(entry);
    }
    if (current.length) tables.push(current);
    return tables;
  } catch {
    return [];
  }
}

function lookupRanks(tables, homePrep, awayPrep, homeTid, awayTid) {
  for (const tbl of tables) {
    if (tbl.length < 6) continue;
    let h = tbl.find((r) => homeTid && r.tid === homeTid) || tbl.find((r) => teamsMatchPrep(homePrep, r._p));
    let a = tbl.find((r) => awayTid && r.tid === awayTid) || tbl.find((r) => teamsMatchPrep(awayPrep, r._p));
    if (h && a && h !== a) {
      return {
        league_size: tbl.length,
        home_rank: h.rank,
        away_rank: a.rank,
        home_pts: h.points,
        away_pts: a.points,
      };
    }
  }
  return null;
}

async function fetchBet365Odds(eid, homePid, awayPid) {
  try {
    const url = `https://global.ds.lsapp.eu/odds/pq_graphql?_hash=oce&eventId=${eid}&projectId=2&geoIpCode=GB&geoIpSubdivisionCode=GBENG`;
    const res = await fetch(url, { headers: GQL_HEADERS });
    if (!res.ok) return null;
    const data = await res.json();
    const list = data?.data?.findOddsByEventId?.odds || [];
    const ft = list.filter((o) => o.bettingScope === 'FULL_TIME' && o.bettingType === 'HOME_DRAW_AWAY');
    if (!ft.length) return null;
    const chosen = ft.find((o) => o.bookmakerId === 16) || ft.find((o) => o.bookmakerId !== 417) || ft[0];
    const items = chosen.odds || [];
    if (items.length !== 3) return null;
    const draw = items.find((x) => x.eventParticipantId === null) || items[2];
    const nonDraw = items.filter((x) => x !== draw);
    if (nonDraw.length !== 2) return null;
    let h = nonDraw.find((x) => homePid && x.eventParticipantId === homePid);
    let a = nonDraw.find((x) => awayPid && x.eventParticipantId === awayPid);
    if (!h || !a || h === a) {
      h = nonDraw[0];
      a = nonDraw[1];
    }
    const openO = { ms1: toOdd(h.opening || h.value), msX: toOdd(draw.opening || draw.value), ms2: toOdd(a.opening || a.value) };
    const liveO = { ms1: toOdd(h.value), msX: toOdd(draw.value), ms2: toOdd(a.value) };
    return { open: openO, live: liveO, close: liveO, movements: computeMovements(openO, liveO) };
  } catch {
    return null;
  }
}

function evalSingle(nes, standings, tiers) {
  const { ms1, msX, ms2 } = nes;
  const favSide = ms1 <= ms2 ? 'home' : 'away';
  const favOdd = favSide === 'home' ? ms1 : ms2;
  const oppOdd = favSide === 'home' ? ms2 : ms1;

  const matchedTier = tiers.find((t) => inRange(favOdd, t.fav)) || null;

  let rankDiff = null, propPct = null, mappedLeague = null, favRank = null, oppRank = null;
  let rankMatch = false, rankNear = false, targetDiff = null;

  if (standings) {
    const ls = standings.league_size;
    favRank = favSide === 'home' ? standings.home_rank : standings.away_rank;
    oppRank = favSide === 'home' ? standings.away_rank : standings.home_rank;
    rankDiff = betweenTeams(favRank, oppRank);
    propPct = Math.round((Math.abs(rankDiff) / ls) * 1000) / 10;
    mappedLeague = nearestLeague(ls);

    if (matchedTier) {
      const [dmin, dmax] = matchedTier.diffs[mappedLeague];
      targetDiff = [dmin, dmax];
      const bDiff = matchedTier.bridgeDiff?.[mappedLeague];
      const bFav = matchedTier.bridgeFav;
      if (rankDiff >= dmin && rankDiff <= dmax) {
        rankMatch = true;
      } else if (bDiff !== undefined && rankDiff === bDiff && bFav && inRange(favOdd, bFav)) {
        rankMatch = true;
      } else if (rankDiff >= dmin - 1 && rankDiff <= dmax + 1 && rankDiff > 0) {
        rankNear = true;
      }
    }
  }

  const drawMatch = Boolean(matchedTier && inRange(msX, matchedTier.draw));
  const oppMatch = Boolean(matchedTier && inRange(oppOdd, matchedTier.opp));
  const ustVarOdd = nes.ust_var ?? null;
  const ustVarMatch = inRange(ustVarOdd, UST_VAR_RANGE);

  let status = 'none';
  let score = 0;
  if (matchedTier) {
    score += 40;
    if (drawMatch) score += 15;
    if (oppMatch) score += 15;
    if (rankMatch) score += 30;
    else if (rankNear) score += 18;
    if (ustVarMatch) score += 20;

    if (rankMatch && drawMatch && oppMatch) status = 'gold';
    else if (rankMatch && (drawMatch || oppMatch)) status = 'strong';
    else if (rankNear && drawMatch && oppMatch) status = 'near';
    else if (drawMatch && oppMatch) status = 'odds_only';
  }

  const taklaPick = favSide === 'home' ? '2/1' : '1/2';
  const taklaOdd = taklaPick === '2/1' ? nes.iyms_2_1 : nes.iyms_1_2;

  return {
    fav_side: favSide,
    fav_odd: favOdd,
    draw_odd: msX,
    opp_odd: oppOdd,
    ust_var_odd: ustVarOdd,
    ust_var_match: ustVarMatch,
    takla_pick: taklaPick,
    takla_odd: taklaOdd,
    fav_rank: favRank,
    opp_rank: oppRank,
    rank_diff: rankDiff,
    prop_pct: propPct,
    mapped_league: mappedLeague,
    tier_id: matchedTier ? matchedTier.id : null,
    tier_label: matchedTier ? matchedTier.label : null,
    target_diff: targetDiff,
    rank_match: rankMatch,
    rank_near: rankNear,
    draw_match: drawMatch,
    opp_match: oppMatch,
    status,
    score,
  };
}

function evaluateForMode(match, mode) {
  const tiers = TIERS_BY_MODE[mode];
  const closeEval = evalSingle(match.nesine, match.standings, tiers);
  const openEval = match.nesine_open ? evalSingle(match.nesine_open, match.standings, tiers) : closeEval;
  const openOk = openEval.status !== 'none';
  const closeOk = closeEval.status !== 'none';
  const best = closeEval.score >= openEval.score ? closeEval : openEval;
  best.matched_on = openOk && closeOk ? 'both' : openOk ? 'open' : closeOk ? 'close' : 'none';
  best.takla_odd = best.takla_pick === '2/1' ? match.nesine.iyms_2_1 : match.nesine.iyms_1_2;
  return best;
}

function buildCoupons(matches, modeKey) {
  const evOf = (m) => m.evals[modeKey];
  const gold = matches.filter((m) => evOf(m).status === 'gold');
  const strong = matches.filter((m) => ['gold', 'strong'].includes(evOf(m).status));
  const nearStrong = matches.filter((m) => ['gold', 'strong', 'near'].includes(evOf(m).status));
  const away12 = matches.filter((m) => evOf(m).takla_pick === '1/2' && evOf(m).status !== 'none');
  const home21 = matches.filter((m) => evOf(m).takla_pick === '2/1' && evOf(m).status !== 'none');
  const allMatched = matches.filter((m) => evOf(m).status !== 'none');

  const sortFn = (a, b) => {
    const ha = evOf(a).takla_odd ? 1 : 0;
    const hb = evOf(b).takla_odd ? 1 : 0;
    if (hb !== ha) return hb - ha;
    if (evOf(b).score !== evOf(a).score) return evOf(b).score - evOf(a).score;
    return a.utc_ms - b.utc_ms;
  };

  const make = (id, title, subtitle, badge, pool) => {
    if (!pool.length) return null;
    const chosen = [...pool].sort(sortFn).slice(0, 3);
    let totalTakla = 1, totalMs = 1, hasTakla = false;
    const legs = chosen.map((m) => {
      const ev = evOf(m);
      if (ev.takla_odd) {
        totalTakla *= ev.takla_odd;
        hasTakla = true;
      }
      totalMs *= ev.fav_odd;
      return {
        iddaa_code: m.iddaa_code,
        home: m.home,
        away: m.away,
        league: m.league,
        date: m.date,
        time: m.time,
        mbs: m.mbs,
        pick: ev.takla_pick,
        takla_odd: ev.takla_odd,
        nesine_odd: ev.takla_odd || ev.fav_odd,
        nesine: m.nesine,
        bet365: m.bet365,
        rank_diff: ev.rank_diff,
        league_size: m.standings?.league_size || null,
      };
    });
    return {
      id,
      title,
      subtitle,
      badge,
      leg_count: legs.length,
      has_takla_odds: hasTakla,
      total_nesine_odd: Math.round((hasTakla ? totalTakla : totalMs) * 100) / 100,
      legs,
    };
  };

  return [
    make(
      `${modeKey}-gold`,
      'Altın 2/1 – 1/2 Nesine Kuponu',
      'Aradaki takım sayısı + Nesine 1-X-2 + Üst & Var uyumlu en güçlü 2/1 ve 1/2 seçimleri.',
      '2/1 · 1/2 TAM UYUM',
      gold.length >= 2 ? gold : strong.length ? strong : allMatched
    ),
    make(
      `${modeKey}-12`,
      '1/2 Deplasman Geri Dönüş Kuponu',
      'Deplasman favori (İY Ev / MS Dep) 1/2 Nesine seçimleri.',
      '1/2 RADARI',
      away12
    ),
    make(
      `${modeKey}-21`,
      '2/1 Ev Sahibi Geri Dönüş Kuponu',
      'Ev sahibi favori (İY Dep / MS Ev) 2/1 Nesine seçimleri.',
      '2/1 RADARI',
      home21.length ? home21 : nearStrong.length ? nearStrong : allMatched
    ),
  ].filter(Boolean);
}

export async function fetchUnifiedLivePayload(env) {
  const t0 = Date.now();
  const [nesineEvents, iymsEvents, fsEvents, kvRaw] = await Promise.all([
    fetchNesineEvents(),
    fetchIddaaIymsOdds(),
    fetchFlashScoreSchedule(),
    env?.OPENING_KV ? env.OPENING_KV.get(KV_STORE_KEY, 'json').catch(() => ({})) : Promise.resolve({}),
  ]);

  const kvStore = kvRaw && typeof kvRaw === 'object' ? kvRaw : {};
  const nowSec = Math.floor(Date.now() / 1000);

  // Pre-normalize all team names ONCE & bucket by 3-hour window (O(N+M) -> <2ms CPU!)
  const iymsBuckets = new Map();
  for (const iv of iymsEvents) {
    iv._hp = prepTeam(iv.home);
    iv._ap = prepTeam(iv.away);
    const b = Math.floor((iv.ts || 0) / 10800);
    if (!iymsBuckets.has(b)) iymsBuckets.set(b, []);
    iymsBuckets.get(b).push(iv);
  }

  const fsBuckets = new Map();
  for (const fe of fsEvents) {
    fe._hp = prepTeam(fe.home);
    fe._ap = prepTeam(fe.away);
    const b = Math.floor((fe.ts || 0) / 10800);
    if (!fsBuckets.has(b)) fsBuckets.set(b, []);
    fsBuckets.get(b).push(fe);
  }

  // Merge İddaa 2/1 & 1/2 + Üst & Var using time buckets
  for (const ne of nesineEvents) {
    ne._hp = prepTeam(ne.home);
    ne._ap = prepTeam(ne.away);
    const b = Math.floor((ne.ts || 0) / 10800);
    let foundIyms = false;
    for (let db = -1; db <= 1 && !foundIyms; db++) {
      const list = iymsBuckets.get(b + db);
      if (!list) continue;
      for (const iv of list) {
        if (ne.ts && iv.ts && Math.abs(ne.ts - iv.ts) > 10800) continue;
        if (teamsMatchPrep(ne._hp, iv._hp) && teamsMatchPrep(ne._ap, iv._ap)) {
          ne.nesine.iyms_2_1 = iv.iyms_2_1;
          ne.nesine.iyms_1_2 = iv.iyms_1_2;
          if (ne.nesine.ust_var == null && iv.ust_var != null) ne.nesine.ust_var = iv.ust_var;
          foundIyms = true;
          break;
        }
      }
    }
  }

  // Match to FlashScore using time buckets & lock Opening/Closing odds in KV
  const pairs = [];
  const leaguePriority = new Map();

  for (const ne of nesineEvents) {
    const code = ne.iddaa_code;
    let mem = kvStore[code];
    if (!mem) {
      mem = { first_seen: nowSec, last_seen: nowSec, nesine_open: { ...ne.nesine }, bet365_open: null };
      kvStore[code] = mem;
    } else {
      mem.last_seen = nowSec;
      for (const k of ['iyms_2_1', 'iyms_1_2', 'ust_var']) {
        if (mem.nesine_open[k] == null && ne.nesine[k] != null) mem.nesine_open[k] = ne.nesine[k];
      }
    }
    ne.nesine_open = { ...mem.nesine_open };
    ne.nesine_close = { ...ne.nesine };
    ne.nesine_movements = computeMovements(ne.nesine_open, ne.nesine_close);

    let fe = null;
    const b = Math.floor((ne.ts || 0) / 10800);
    for (let db = -1; db <= 1 && !fe; db++) {
      const list = fsBuckets.get(b + db);
      if (!list) continue;
      for (const cand of list) {
        if (ne.ts && cand.ts && Math.abs(ne.ts - cand.ts) > 10800) continue;
        if (teamsMatchPrep(ne._hp, cand._hp) && teamsMatchPrep(ne._ap, cand._ap)) {
          fe = cand;
          break;
        }
      }
    }

    const favOdd = Math.min(ne.nesine.ms1, ne.nesine.ms2);
    const inAnyBand = favOdd >= 1.20 && favOdd <= 1.70;
    if (fe && fe.ze && fe.zc) {
      const key = `${fe.ze}|${fe.zc}`;
      leaguePriority.set(key, (leaguePriority.get(key) || 0) + (inAnyBand ? 5 : 1));
    }
    pairs.push([ne, fe]);
  }

  // Cap standings fetches at 16 unique leagues (safe for Cloudflare Workers limits!)
  const topLeagues = [...leaguePriority.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 16)
    .map(([k]) => k.split('|'));

  const standingsMap = new Map();
  await Promise.all(
    topLeagues.map(async ([ze, zc]) => {
      const tbls = await fetchLeagueStandings(ze, zc);
      standingsMap.set(`${ze}|${zc}`, tbls);
    })
  );

  // Evaluate both Oransal and Sistemsel for every match
  const enriched = [];
  const b365Targets = [];
  for (const [ne, fe] of pairs) {
    const { _hp, _ap, ...cleanNe } = ne;
    const item = { ...cleanNe, fs_id: fe?.fs_id || null, standings: null, bet365: null, evals: {} };
    if (fe && fe.ze && fe.zc) {
      const tbls = standingsMap.get(`${fe.ze}|${fe.zc}`);
      if (tbls) item.standings = lookupRanks(tbls, _hp, _ap, fe.home_tid, fe.away_tid);
    }
    item.evals.oransal = evaluateForMode(item, 'oransal');
    item.evals.sistemsel = evaluateForMode(item, 'sistemsel');
    const bestScore = Math.max(item.evals.oransal.score, item.evals.sistemsel.score);
    const idx = enriched.length;
    enriched.push(item);
    if (fe && bestScore >= 40) {
      b365Targets.push({ idx, fe, score: bestScore, utc: ne.utc_ms });
    }
  }

  // Fetch Bet365 Opening & Closing odds for top 14 matches (stays well under 50 total subrequests!)
  b365Targets.sort((a, b) => b.score - a.score || a.utc - b.utc);
  await Promise.all(
    b365Targets.slice(0, 14).map(async ({ idx, fe }) => {
      const b365 = await fetchBet365Odds(fe.fs_id, fe.home_pid, fe.away_pid);
      if (b365) {
        const mem = kvStore[enriched[idx].iddaa_code];
        if (mem) {
          if (!mem.bet365_open && b365.open) mem.bet365_open = { ...b365.open };
          else if (mem.bet365_open) b365.open = { ...mem.bet365_open };
          b365.movements = computeMovements(b365.open, b365.live);
        }
        enriched[idx].bet365 = b365;
      }
    })
  );

  // Prune old KV entries (> 5 days) & persist
  if (env?.OPENING_KV) {
    const cutoff = nowSec - 5 * 86400;
    const cleaned = {};
    for (const [k, v] of Object.entries(kvStore)) {
      if ((v.last_seen || 0) >= cutoff) cleaned[k] = v;
    }
    try {
      await env.OPENING_KV.put(KV_STORE_KEY, JSON.stringify(cleaned));
    } catch {
      // ignore KV write errors
    }
  }

  const syncedAt = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

  const makeSummary = (modeKey) => ({
    total_nesine: enriched.length,
    with_standings: enriched.filter((m) => m.standings).length,
    with_bet365: enriched.filter((m) => m.bet365).length,
    band_matched: enriched.filter((m) => m.evals[modeKey].tier_id !== null).length,
    gold_count: enriched.filter((m) => m.evals[modeKey].status === 'gold').length,
    strong_count: enriched.filter((m) => m.evals[modeKey].status === 'strong').length,
    near_count: enriched.filter((m) => m.evals[modeKey].status === 'near').length,
    moved_nesine: enriched.filter((m) => Object.keys(m.nesine_movements || {}).length > 0).length,
    moved_bet365: enriched.filter((m) => Object.keys(m.bet365?.movements || {}).length > 0).length,
    ust_var_matched: enriched.filter((m) => m.evals[modeKey].ust_var_match).length,
    duration_sec: Math.round((Date.now() - t0) / 10) / 100,
  });

  return {
    synced_ts: Date.now(),
    synced_at: syncedAt,
    kv_enabled: Boolean(env?.OPENING_KV),
    summaries: {
      oransal: makeSummary('oransal'),
      sistemsel: makeSummary('sistemsel'),
    },
    coupons: {
      oransal: buildCoupons(enriched, 'oransal'),
      sistemsel: buildCoupons(enriched, 'sistemsel'),
    },
    matches: enriched,
  };
}
