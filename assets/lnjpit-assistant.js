/* ============================================================================
   LNJPIT Assistant — Natural-Language AI Timetable Query Engine & Chat UI
   Reads live timetable data directly from window.LNJPIT_TIMETABLE_API
   Zero hardcoded timetable duplication · English / Hindi / Hinglish NLU
   ============================================================================ */

(function (global) {
  'use strict';

  const NOT_AVAILABLE_MSG = 'Sorry, this information is not available in the current timetable.';

  // Standard daily 1-hour slots & lunch window (derived from live SL when available)
  const STANDARD_SLOTS = [
    { s: 600, e: 660, label: '10:00 AM – 11:00 AM' },
    { s: 660, e: 720, label: '11:00 AM – 12:00 PM' },
    { s: 720, e: 780, label: '12:00 PM – 01:00 PM' },
    { s: 840, e: 900, label: '02:00 PM – 03:00 PM' },
    { s: 900, e: 960, label: '03:00 PM – 04:00 PM' },
    { s: 960, e: 1020, label: '04:00 PM – 05:00 PM' }
  ];
  const LUNCH_START = 780; // 1:00 PM
  const LUNCH_END = 840;   // 2:00 PM

  const DAY_ALIASES = [
    { idx: 0, keys: ['monday', 'mon', 'somwar', 'somvaar', 'सोमवार'] },
    { idx: 1, keys: ['tuesday', 'tue', 'tues', 'mangalwar', 'mangalvaar', 'मंगलवार'] },
    { idx: 2, keys: ['wednesday', 'wed', 'budhwar', 'budhvaar', 'बुधवार'] },
    { idx: 3, keys: ['thursday', 'thu', 'thur', 'thurs', 'guruwar', 'guruvaar', 'brihaspatiwar', 'गुरुवार'] },
    { idx: 4, keys: ['friday', 'fri', 'shukrawar', 'shukravaar', 'शुक्रवार'] },
    { idx: 5, keys: ['saturday', 'sat', 'shaniwar', 'shanivaar', 'शनिवार'] },
    { idx: 6, keys: ['sunday', 'sun', 'raviwar', 'ravivaar', 'इतवार', 'रविवार'] }
  ];

  const BRANCH_ALIASES = [
    { match: /electrical|eee\b/i, hint: 'Electrical' },
    { match: /computer\s*science|cse\b|cs\s*branch|sec\s*[ab]/i, hint: 'Computer Science' },
    { match: /civil|\bce\b/i, hint: 'Civil' },
    { match: /mechanical|\bme\b|mech\b/i, hint: 'Mechanical' },
    { match: /mathematics\s*&?\s*computing|mnc\b|m&c\b/i, hint: 'Mathematics & Computing' },
    { match: /food|fpp\b|preservation/i, hint: 'Food Processing' }
  ];

  const SUBJECT_SYNONYMS = [
    { patterns: ['physics', 'phy', 'engineering physics', 'भौतिकी'], tokens: ['physics'] },
    { patterns: ['mathematics', 'maths', 'math-i', 'math 1', 'math i', 'math', 'गणित'], tokens: ['math-i', 'math'] },
    { patterns: ['basic electrical', 'beee', 'be lab', 'electrical'], tokens: ['beee', 'be'] },
    { patterns: ['introduction to ai', 'artificial intelligence', 'iai', 'ai class', 'ai lecture'], tokens: ['iai'] },
    { patterns: ['computer fundamentals', 'emerging technologies', 'cfet'], tokens: ['cfet'] },
    { patterns: ['programming for problem solving', 'pps', 'programming lab', 'c programming', 'coding lab'], tokens: ['pps'] },
    { patterns: ['chemistry', 'chem', 'engineering chemistry', 'रसायन'], tokens: ['chemistry'] },
    { patterns: ['communication skills', 'communication', 'english'], tokens: ['communication skills'] },
    { patterns: ['engineering graphics', 'graphics', 'drawing', 'egd'], tokens: ['egd'] },
    { patterns: ['universal human values', 'human values', 'uhv'], tokens: ['uhv'] },
    { patterns: ['foreign language', 'foreign'], tokens: ['foreign language'] },
    { patterns: ['mentor-mentee', 'mentor mentee', 'mentor'], tokens: ['mentor-mentee'] },
    { patterns: ['library'], tokens: ['library'] },
    { patterns: ['food', 'principles of food', 'food preservation'], tokens: ['food'] },
    { patterns: ['eic', 'constitution', 'indian constitution'], tokens: ['eic'] },
    { patterns: ['yoga', 'sports', 'ncc', 'nss', 'synn'], tokens: ['yoga', 'synn'] }
  ];

  const HINGLISH_RE = /(\baaj\b|\bkal\b|\bkab\b|\bkya\b|\bkaun\b|\bkon\b|\bbatao\b|\bbata\b|\bdikhao\b|\bmera\b|\bmeri\b|\bmere\b|\bhai\b|\bhain\b|\bkis\b|\bbaje\b|\bchhutti\b|\bkhali\b|\blunch ke baad\b|\blunch se pehle\b|\bagla\b|\bagli\b|\bpoore\b|\bhafte\b|\bsaptah\b|\bpadhata\b|\babhi\b|\bclass hai\b|\blab hai\b|[\u0900-\u097F])/i;

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function defaultFmt(min) {
    const h24 = Math.floor(min / 60);
    const m = min % 60;
    const ap = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 || 12;
    return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ap}`;
  }

  function isHinglishQuery(q) {
    return HINGLISH_RE.test(q);
  }

  function getApi(customApi) {
    return customApi || global.LNJPIT_TIMETABLE_API || null;
  }

  function getDayList(api, branch, dayIdx, grp) {
    if (!branch || !Array.isArray(branch.d) || dayIdx < 0 || dayIdx > 5) return [];
    const raw = branch.d[dayIdx] || [];
    const matchFn = typeof api.matchesGroup === 'function' ? api.matchesGroup : () => true;
    const dispFn = typeof api.displayTitleForGroup === 'function' ? api.displayTitleForGroup : t => t;
    return raw
      .filter(e => matchFn(e.t, grp))
      .slice()
      .sort((a, b) => a.s - b.s)
      .map(e => ({
        ...e,
        displayTitle: dispFn(e.t, grp),
        isLab: (typeof api.cls === 'function' ? api.cls(e.t) === 'lab' : /lab/i.test(e.t)) || /lab/i.test(e.t)
      }));
  }

  function getStatus(entry, isToday, nowMin) {
    if (!isToday) return { key: 'upcoming', label: 'Scheduled' };
    if (nowMin >= entry.s && nowMin < entry.e) return { key: 'ongoing', label: '● Ongoing' };
    if (nowMin >= entry.e) return { key: 'completed', label: '✓ Completed' };
    return { key: 'upcoming', label: '🕒 Upcoming' };
  }

  function findFacultyForSubject(branch, subjectTitle) {
    if (!branch || !Array.isArray(branch.faculty)) return null;
    const low = String(subjectTitle || '').toLowerCase();
    for (const row of branch.faculty) {
      const code = String(row[0] || '').toLowerCase();
      const full = String(row[1] || '').toLowerCase();
      if (!code) continue;
      if (low.includes(code) || full.includes(low.replace(/\s*lab\b/i, '').trim())) {
        return { code: row[0], fullTitle: row[1], teacher: row[2] };
      }
    }
    return null;
  }

  function detectBranchFromQuery(q, branches, activeBranch) {
    for (const item of BRANCH_ALIASES) {
      if (item.match.test(q)) {
        const found = branches.find(b => b.name.toLowerCase().includes(item.hint.toLowerCase()));
        if (found) return { branch: found, switched: found.name !== activeBranch?.name };
      }
    }
    return { branch: activeBranch, switched: false };
  }

  function detectExplicitDay(q) {
    const low = q.toLowerCase();
    for (const d of DAY_ALIASES) {
      for (const k of d.keys) {
        if (new RegExp(`(^|[^a-z\\u0900-\\u097F])${k}([^a-z\\u0900-\\u097F]|$)`, 'i').test(low)) {
          return d.idx;
        }
      }
    }
    return null;
  }

  function detectUnsupportedSemester(q) {
    const m = q.match(/\b(?:sem(?:ester)?[\s:-]*(2|3|4|5|6|7|8|ii|iii|iv|v|vi|vii|viii)|(2nd|3rd|4th|5th|6th|7th|8th)\s*sem(?:ester)?)\b/i);
    return Boolean(m);
  }

  function detectSubjectMatch(q, branch) {
    const low = q.toLowerCase();
    // 1. Direct match against branch's actual scheduled titles or faculty codes
    const allTitles = new Set();
    (branch?.d || []).forEach(day => day.forEach(e => allTitles.add(e.t)));
    for (const title of allTitles) {
      const clean = title.toLowerCase();
      if (clean.length >= 2 && new RegExp(`(^|[^a-z0-9])${clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i').test(low)) {
        return { queryTerm: title, tokens: [clean] };
      }
    }
    // 2. Synonym match
    for (const syn of SUBJECT_SYNONYMS) {
      for (const pat of syn.patterns) {
        if (new RegExp(`(^|[^a-z0-9\\u0900-\\u097F])${pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9\\u0900-\\u097F]|$)`, 'i').test(low)) {
          return { queryTerm: pat, tokens: syn.tokens };
        }
      }
    }
    return null;
  }

  function renderSlotCard(title, badgeText, list, room, isToday, nowMin, fmt) {
    const rows = list.map(entry => {
      const st = getStatus(entry, isToday, nowMin);
      const clsLive = st.key === 'ongoing' ? ' is-live' : '';
      return `<div class="la-slot-row${clsLive}">
        <div>
          <div class="la-slot-title">${escHtml(entry.displayTitle)}</div>
          <div class="la-slot-meta">🕒 ${escHtml(fmt(entry.s))} – ${escHtml(fmt(entry.e))} · 📍 ${escHtml(room)}</div>
        </div>
        <span class="la-status ${st.key}">${escHtml(st.label)}</span>
      </div>`;
    }).join('');
    return `<div class="la-card">
      <div class="la-card-head">
        <strong>${escHtml(title)}</strong>
        <span class="la-card-tag">${escHtml(badgeText)}</span>
      </div>
      <div class="la-slot-list">${rows}</div>
    </div>`;
  }

  function renderWeeklyCard(branch, days, grp, api, fmt) {
    const blocks = days.map((dayName, idx) => {
      const list = getDayList(api, branch, idx, grp);
      const summary = list.length
        ? list.map(e => `<strong>${escHtml(e.displayTitle)}</strong> (${escHtml(fmt(e.s))})`).join(' · ')
        : 'No classes scheduled';
      return `<div class="la-week-day">
        <div class="la-week-day-title">${escHtml(dayName)}</div>
        <div class="la-week-items">${summary}</div>
      </div>`;
    }).join('');
    return `<div class="la-card">
      <div class="la-card-head">
        <strong>📅 Weekly Timetable</strong>
        <span class="la-card-tag">${escHtml(branch.room || 'LNJPIT')}</span>
      </div>
      ${blocks}
    </div>`;
  }

  /**
   * Core local timetable query engine (pure & testable in Node.js and browser).
   * Returns { text: string, html?: string, intent: string }
   */
  function answerTimetableQuery(rawQuery, customApi) {
    const q = String(rawQuery || '').trim();
    const api = getApi(customApi);
    if (!q) {
      return { intent: 'empty', text: 'Ask me about your next class, today’s schedule, labs, free periods, or any subject!' };
    }
    if (!api || !Array.isArray(api.BRANCHES) || !api.BRANCHES.length) {
      return { intent: 'unavailable', text: NOT_AVAILABLE_MSG };
    }

    const hi = isHinglishQuery(q);
    const low = q.toLowerCase();
    const fmt = typeof api.fmt === 'function' ? api.fmt : defaultFmt;
    const DAYS = api.DAYS || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const now = typeof api.nowInfo === 'function' ? api.nowInfo() : { di: 0, m: 600, sun: false };
    const activeBranch = typeof api.cur === 'function' ? api.cur() : api.BRANCHES[0];
    const grp = typeof api.curGroup === 'function' ? api.curGroup() : 'all';

    // Greeting / Help
    if (/^(hi|hello|hey|namaste|hii+|yo|good\s*(morning|afternoon|evening)|help|kya kar sakte ho)[\s!?.]*$/i.test(q)) {
      return {
        intent: 'greeting',
        text: hi
          ? `Namaste! Main **LNJPIT Assistant** hoon (${activeBranch.name}, Sem-1). Aap mujhse next class, aaj/kal ka timetable, lab timing, free period ya kisi bhi subject ke baare me pooch sakte hain.`
          : `Hi! I'm **LNJPIT Assistant** for **${activeBranch.name}** (Sem-1). Ask me about your next class, today's or tomorrow's timetable, labs, free periods, or any subject.`
      };
    }

    // Unsupported semester check (only Revised Sem-1 timetable is currently loaded)
    if (detectUnsupportedSemester(q)) {
      return { intent: 'unsupported_semester', text: NOT_AVAILABLE_MSG };
    }

    const { branch } = detectBranchFromQuery(q, api.BRANCHES, activeBranch);
    if (!branch) {
      return { intent: 'unavailable', text: NOT_AVAILABLE_MSG };
    }

    const todayIdx = now.di; // 0=Mon .. 5=Sat, 6=Sun
    const tomorrowIdx = (todayIdx + 1) % 7;
    const isTomorrowQ = /\b(tomorrow|tmrw|tmr|kal)\b|कल/i.test(low);
    const isTodayQ = /\b(today|aaj|todays|today's)\b|आज/i.test(low);
    const explicitDayIdx = detectExplicitDay(q);
    const targetDayIdx = explicitDayIdx !== null ? explicitDayIdx : (isTomorrowQ ? tomorrowIdx : todayIdx);
    const targetIsToday = targetDayIdx === todayIdx && !isTomorrowQ && explicitDayIdx === null;
    const targetDayName = targetDayIdx === 6 ? 'Sunday' : DAYS[targetDayIdx];

    // 1. Weekly Timetable
    if (/\b(week|weekly|full\s*timetable|complete\s*timetable|all\s*days|poore\s*hafte|pure\s*hafte|saptah)\b/i.test(low)) {
      const hasAny = branch.d.some((d, i) => getDayList(api, branch, i, grp).length > 0);
      if (!hasAny) return { intent: 'weekly', text: NOT_AVAILABLE_MSG };
      return {
        intent: 'weekly',
        text: hi
          ? `${branch.name} (${branch.room}) ka poora weekly timetable (Mon–Sat) yahan hai:`
          : `Here is the complete weekly timetable for ${branch.name} (${branch.room}):`,
        html: renderWeeklyCard(branch, DAYS, grp, api, fmt)
      };
    }

    // 2. After Lunch / Before Lunch
    if (/\b(after\s*lunch|lunch\s*ke\s*baad|afternoon\s*class|post[\s-]*lunch)\b/i.test(low)) {
      if (targetDayIdx === 6) {
        return {
          intent: 'after_lunch',
          text: hi ? `${targetDayName} ko holiday hai — koi class scheduled nahi hai.` : `${targetDayName} is a holiday — no classes are scheduled.`
        };
      }
      const list = getDayList(api, branch, targetDayIdx, grp).filter(e => e.s >= LUNCH_END);
      if (!list.length) {
        return {
          intent: 'after_lunch',
          text: hi ? `${targetDayName} ko lunch (1:00–2:00 PM) ke baad koi class nahi hai.` : `You have no classes scheduled after lunch (1:00–2:00 PM) on ${targetDayName}.`
        };
      }
      const first = list[0];
      return {
        intent: 'after_lunch',
        text: hi
          ? `${targetDayName} ko lunch ke baad aapki pehli class ${first.displayTitle} hai (${fmt(first.s)} – ${fmt(first.e)}, ${branch.room}).`
          : `After lunch on ${targetDayName}, your first class is ${first.displayTitle} (${fmt(first.s)} – ${fmt(first.e)} in ${branch.room}).`,
        html: renderSlotCard(`${targetDayName} · After Lunch`, `${list.length} slot${list.length > 1 ? 's' : ''}`, list, branch.room, targetIsToday, now.m, fmt)
      };
    }

    if (/\b(before\s*lunch|lunch\s*se\s*pehle|morning\s*class)\b/i.test(low)) {
      if (targetDayIdx === 6) {
        return { intent: 'before_lunch', text: hi ? `${targetDayName} ko holiday hai.` : `${targetDayName} is a holiday — no classes scheduled.` };
      }
      const list = getDayList(api, branch, targetDayIdx, grp).filter(e => e.e <= LUNCH_START);
      if (!list.length) return { intent: 'before_lunch', text: NOT_AVAILABLE_MSG };
      return {
        intent: 'before_lunch',
        text: hi ? `${targetDayName} ko lunch se pehle ye classes hain:` : `Here are your classes before lunch on ${targetDayName}:`,
        html: renderSlotCard(`${targetDayName} · Morning`, `${list.length} slot${list.length > 1 ? 's' : ''}`, list, branch.room, targetIsToday, now.m, fmt)
      };
    }

    // 3. Free Periods Detection
    if (/\b(free\s*periods?|free\s*slots?|free\s*time|khali|khaali|gaps?|breaks?|blank\s*periods?|koi\s*free)\b/i.test(low)) {
      if (targetDayIdx === 6) {
        return {
          intent: 'free_periods',
          text: hi ? `${targetDayName} ko college holiday hai — poora din free hai!` : `${targetDayName} is a holiday — you have no classes all day!`
        };
      }
      const list = getDayList(api, branch, targetDayIdx, grp);
      const freeSlots = STANDARD_SLOTS.filter(slot => !list.some(e => e.s < slot.e && e.e > slot.s));
      const lightSlots = list.filter(e => /library|mentor/i.test(e.displayTitle));
      if (freeSlots.length > 0) {
        const labels = freeSlots.map(s => s.label).join(', ');
        return {
          intent: 'free_periods',
          text: hi
            ? `${targetDayName} ko aapke free periods hain: ${labels} (plus 01:00 PM – 02:00 PM Lunch Break).`
            : `Your free periods on ${targetDayName} are: ${labels} (plus Lunch Break from 01:00 PM – 02:00 PM).`
        };
      }
      const lightHint = lightSlots.length
        ? (hi
          ? ` Haan, ${lightSlots.map(e => `${e.displayTitle} (${fmt(e.s)} – ${fmt(e.e)})`).join(', ')} scheduled hai.`
          : ` However, you have ${lightSlots.map(e => `${e.displayTitle} (${fmt(e.s)} – ${fmt(e.e)})`).join(', ')}.`)
        : '';
      return {
        intent: 'free_periods',
        text: hi
          ? `${targetDayName} ko koi khali period nahi hai (sabhi 6 slots full hain). Sirf Lunch Break 01:00 PM – 02:00 PM hai.${lightHint}`
          : `You have no free periods on ${targetDayName} (all 6 slots are scheduled), aside from the 01:00 PM – 02:00 PM Lunch Break.${lightHint}`
      };
    }

    // 4. Lab Schedule Query
    const isLabQuery = /\b(lab|labs|practical|practicals)\b/i.test(low);
    const subjectMatch = detectSubjectMatch(q, branch);

    if (isLabQuery && !subjectMatch) {
      if (isTodayQ || isTomorrowQ || explicitDayIdx !== null) {
        if (targetDayIdx === 6) {
          return { intent: 'lab', text: hi ? `${targetDayName} ko holiday hai — koi lab nahi hai.` : `No labs on ${targetDayName} (Holiday).` };
        }
        const labs = getDayList(api, branch, targetDayIdx, grp).filter(e => e.isLab);
        if (!labs.length) {
          return {
            intent: 'lab',
            text: hi
              ? `Nahi, ${targetDayName} ko ${branch.name} ke liye koi lab scheduled nahi hai.`
              : `No labs are scheduled for ${branch.name} on ${targetDayName}.`
          };
        }
        return {
          intent: 'lab',
          text: hi
            ? `Haan! ${targetDayName} ko aapki lab hai: ${labs.map(l => `${l.displayTitle} (${fmt(l.s)} – ${fmt(l.e)})`).join(', ')}.`
            : `Yes! On ${targetDayName}, you have: ${labs.map(l => `${l.displayTitle} (${fmt(l.s)} – ${fmt(l.e)})`).join(', ')}.`,
          html: renderSlotCard(`${targetDayName} · Labs`, branch.room, labs, branch.room, targetIsToday, now.m, fmt)
        };
      }
      // Full-week lab lookup
      const weekLabs = [];
      DAYS.forEach((dName, idx) => {
        getDayList(api, branch, idx, grp).filter(e => e.isLab).forEach(e => {
          weekLabs.push({ ...e, displayTitle: `${dName}: ${e.displayTitle}` });
        });
      });
      if (!weekLabs.length) return { intent: 'lab', text: NOT_AVAILABLE_MSG };
      return {
        intent: 'lab',
        text: hi
          ? `${branch.name} ke is hafte ke sabhi labs yahan hain:`
          : `Here is the weekly lab schedule for ${branch.name}:`,
        html: renderSlotCard('🧪 Weekly Lab Schedule', `${weekLabs.length} lab${weekLabs.length > 1 ? 's' : ''}`, weekLabs, branch.room, false, now.m, fmt)
      };
    }

    // 5. Next / Current Class Query
    if (/\b(next\s*(class|lecture|period|subject)|upcoming\s*(class|lecture)|current\s*(class|lecture)|ongoing|abhi\s*kaun|agla\s*(class|lecture|period)|agli\s*class|right\s*now)\b/i.test(low)) {
      if (todayIdx === 6) {
        const monList = getDayList(api, branch, 0, grp);
        const firstMon = monList[0];
        if (!firstMon) return { intent: 'next_class', text: NOT_AVAILABLE_MSG };
        return {
          intent: 'next_class',
          text: hi
            ? `Aaj Sunday (holiday) hai. Aapki agli class Monday ko ${firstMon.displayTitle} hai, ${fmt(firstMon.s)} se ${fmt(firstMon.e)} tak (${branch.room}).`
            : `Today is Sunday (holiday). Your next class is on Monday: ${firstMon.displayTitle} from ${fmt(firstMon.s)} to ${fmt(firstMon.e)} (${branch.room}).`,
          html: renderSlotCard('Monday · Next Class', 'Upcoming', [firstMon], branch.room, false, now.m, fmt)
        };
      }
      const todayList = getDayList(api, branch, todayIdx, grp);
      const ongoing = todayList.find(e => now.m >= e.s && now.m < e.e);
      const next = todayList.find(e => e.s > now.m);

      if (ongoing && /\b(current|ongoing|abhi|right\s*now)\b/i.test(low)) {
        const fac = findFacultyForSubject(branch, ongoing.displayTitle);
        const facNote = fac ? ` · 👨‍🏫 ${fac.teacher}` : '';
        return {
          intent: 'current_class',
          text: hi
            ? `Abhi aapki ${ongoing.displayTitle} class chal rahi hai (${fmt(ongoing.s)} se ${fmt(ongoing.e)} tak, ${branch.room}${facNote}).`
            : `Your ongoing class right now is ${ongoing.displayTitle} (${fmt(ongoing.s)} – ${fmt(ongoing.e)} in ${branch.room}${facNote}).`,
          html: renderSlotCard('Live Now', '● Ongoing', [ongoing], branch.room, true, now.m, fmt)
        };
      }

      if (next) {
        const fac = findFacultyForSubject(branch, next.displayTitle);
        const facText = fac ? (hi ? ` Faculty: ${fac.teacher}.` : ` Faculty: ${fac.teacher}.`) : '';
        const ongoingNote = ongoing
          ? (hi ? ` (Abhi ${ongoing.displayTitle} chal rahi hai.)` : ` (${ongoing.displayTitle} is currently ongoing.)`)
          : '';
        return {
          intent: 'next_class',
          text: hi
            ? `Aapka next lecture ${next.displayTitle} hai, ${fmt(next.s)} se ${fmt(next.e)} tak (${branch.room}).${facText}${ongoingNote}`
            : `Your next class is ${next.displayTitle} from ${fmt(next.s)} to ${fmt(next.e)} in ${branch.room}.${facText}${ongoingNote}`,
          html: renderSlotCard('Next Class', '🕒 Upcoming', ongoing ? [ongoing, next] : [next], branch.room, true, now.m, fmt)
        };
      }

      // All classes for today are over — look up next working day
      const nextDayIdx = (todayIdx + 1) % 7;
      const effNextIdx = nextDayIdx === 6 ? 0 : nextDayIdx;
      const nextDayList = getDayList(api, branch, effNextIdx, grp);
      const firstNext = nextDayList[0];
      if (!firstNext) {
        return {
          intent: 'next_class',
          text: hi ? 'Aaj ki sabhi classes khatam ho chuki hain.' : 'All classes for today are completed.'
        };
      }
      return {
        intent: 'next_class',
        text: hi
          ? `Aaj ki sabhi classes khatam ho chuki hain. Agla lecture ${DAYS[effNextIdx]} ko ${firstNext.displayTitle} hai, ${fmt(firstNext.s)} se ${fmt(firstNext.e)} tak (${branch.room}).`
          : `All classes for today are completed. Your next class is on ${DAYS[effNextIdx]}: ${firstNext.displayTitle} from ${fmt(firstNext.s)} to ${fmt(firstNext.e)} (${branch.room}).`,
        html: renderSlotCard(`${DAYS[effNextIdx]} · First Class`, 'Next Up', [firstNext], branch.room, false, now.m, fmt)
      };
    }

    // 6. Subject-wise Search (and Faculty lookup)
    if (subjectMatch) {
      const wantLabOnly = isLabQuery;
      const matches = [];
      const dayScope = (isTodayQ || isTomorrowQ || explicitDayIdx !== null)
        ? (targetDayIdx === 6 ? [] : [targetDayIdx])
        : [0, 1, 2, 3, 4, 5];

      dayScope.forEach(idx => {
        getDayList(api, branch, idx, grp).forEach(entry => {
          const tLow = entry.displayTitle.toLowerCase();
          const hit = subjectMatch.tokens.some(tok => tLow.includes(tok));
          if (hit && (!wantLabOnly || entry.isLab)) {
            matches.push({ dayIdx: idx, dayName: DAYS[idx], entry });
          }
        });
      });

      if (!matches.length) {
        return { intent: 'subject_not_found', text: NOT_AVAILABLE_MSG };
      }

      const fac = findFacultyForSubject(branch, matches[0].entry.displayTitle);
      const facLine = fac ? (hi ? ` Faculty: ${fac.teacher}.` : ` Faculty: ${fac.teacher}.`) : '';
      const cards = matches.slice(0, 8).map(m => ({
        ...m.entry,
        displayTitle: `${m.dayName} · ${m.entry.displayTitle}`
      }));
      const first = matches[0];
      return {
        intent: 'subject_search',
        text: hi
          ? `${first.entry.displayTitle} (${branch.name}, ${branch.room}) ke ${matches.length} slot mil gaye — pehla ${first.dayName} ko ${fmt(first.entry.s)} se ${fmt(first.entry.e)} tak hai.${facLine}`
          : `Found ${matches.length} scheduled slot${matches.length > 1 ? 's' : ''} for ${first.entry.displayTitle} in ${branch.name} (${branch.room}) — first on ${first.dayName} from ${fmt(first.entry.s)} to ${fmt(first.entry.e)}.${facLine}`,
        html: renderSlotCard(`📘 ${first.entry.displayTitle}`, `${matches.length} slot${matches.length > 1 ? 's' : ''}`, cards, branch.room, false, now.m, fmt)
      };
    }

    // 7. Room / Classroom Lookup
    if (/\b(room|classroom|hall|kahan|kidhar|where\s+is\s+my\s+class)\b/i.test(low)) {
      return {
        intent: 'room',
        text: hi
          ? `${branch.name} ki classes **${branch.room}** me hoti hain.`
          : `Classes for ${branch.name} are held in **${branch.room}**.`
      };
    }

    // 8. Today / Tomorrow / Specific Day Timetable
    if (isTodayQ || isTomorrowQ || explicitDayIdx !== null || /\b(timetable|schedule|classes|subjects|lectures|kaun\s*sa\s*subject)\b/i.test(low)) {
      if (targetDayIdx === 6) {
        return {
          intent: 'day_schedule',
          text: hi
            ? `${targetDayName} ko college holiday hai — koi class scheduled nahi hai.`
            : `${targetDayName} is a holiday — no classes are scheduled.`
        };
      }
      const list = getDayList(api, branch, targetDayIdx, grp);
      if (!list.length) return { intent: 'day_schedule', text: NOT_AVAILABLE_MSG };
      const label = isTomorrowQ ? `Tomorrow (${targetDayName})` : (targetIsToday ? `Today (${targetDayName})` : targetDayName);
      return {
        intent: 'day_schedule',
        text: hi
          ? `${label} ka timetable (${branch.name}, ${branch.room}) — kul ${list.length} classes hain:`
          : `Here is your ${label} timetable for ${branch.name} (${branch.room}) — ${list.length} scheduled slots:`,
        html: renderSlotCard(`📅 ${label}`, `${list.length} slots`, list, branch.room, targetIsToday, now.m, fmt)
      };
    }

    // 9. Fallback — never invent classes or timings
    return {
      intent: 'fallback',
      text: NOT_AVAILABLE_MSG
    };
  }

  // Expose query engine for automated testing and optional external AI hook
  global.LNJPIT_ASSISTANT_ENGINE = { answerTimetableQuery, NOT_AVAILABLE_MSG };

  // ============================================================================
  // Browser Chat UI Controller
  // ============================================================================
  function initAssistantUI() {
    if (typeof document === 'undefined') return;
    const fab = document.getElementById('laFabBtn');
    const win = document.getElementById('laChatWindow');
    const messagesEl = document.getElementById('laMessages');
    const form = document.getElementById('laInputForm');
    const input = document.getElementById('laInput');
    const sendBtn = document.getElementById('laSendBtn');
    const minBtn = document.getElementById('laMinBtn');
    const closeBtn = document.getElementById('laCloseBtn');
    const clearBtn = document.getElementById('laClearBtn');
    const ctxBranchEl = document.getElementById('laContextBranch');
    const ctxRoomEl = document.getElementById('laContextRoom');

    if (!fab || !win || !messagesEl || !form || !input) return;

    let isBusy = false;

    function formatNowTime() {
      try {
        return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      } catch (e) {
        return '';
      }
    }

    function updateContextBar() {
      const api = getApi();
      if (!api || typeof api.cur !== 'function') return;
      const b = api.cur();
      const grp = typeof api.curGroup === 'function' ? api.curGroup() : 'all';
      if (ctxBranchEl && b) {
        ctxBranchEl.textContent = `${b.name}${grp && grp !== 'all' ? ' · ' + grp : ''}`;
      }
      if (ctxRoomEl && b) {
        ctxRoomEl.textContent = b.room || 'Sem-1';
      }
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function formatInlineBold(text) {
      return escHtml(text)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
    }

    function buildTimetableContextForAI() {
      const api = getApi();
      if (!api || typeof api.cur !== 'function') return '';
      const b = api.cur();
      if (!b) return '';
      const grp = typeof api.curGroup === 'function' ? api.curGroup() : 'all';
      const fmt = api.fmt || (m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`);
      const DAYS = api.DAYS || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const lines = [`Branch: ${b.name}`, `Room: ${b.room || 'N/A'}`, `Group: ${grp || 'all'}`];
      DAYS.slice(0, 6).forEach((dayName, idx) => {
        const slots = getDayList(api, b, idx, grp);
        if (slots.length) {
          lines.push(`${dayName}: ${slots.map(s => `${fmt(s.s)}-${fmt(s.e)} ${s.displayTitle}`).join(', ')}`);
        }
      });
      return lines.join('\n');
    }

    function appendMessage(role, text, extraHtml = '') {
      const wrap = document.createElement('div');
      wrap.className = `la-msg ${role === 'user' ? 'is-user' : 'is-bot'}`;
      const bubble = document.createElement('div');
      bubble.className = 'la-bubble';
      bubble.innerHTML = `<div>${formatInlineBold(text)}</div>${extraHtml || ''}`;
      const time = document.createElement('span');
      time.className = 'la-time';
      time.textContent = formatNowTime();
      wrap.appendChild(bubble);
      wrap.appendChild(time);
      messagesEl.appendChild(wrap);
      scrollToBottom();
      return wrap;
    }

    function showTyping() {
      const wrap = document.createElement('div');
      wrap.className = 'la-msg is-bot';
      wrap.id = 'laTypingRow';
      wrap.innerHTML = '<div class="la-typing" aria-label="LNJPIT Assistant is typing"><span></span><span></span><span></span></div>';
      messagesEl.appendChild(wrap);
      scrollToBottom();
      return wrap;
    }

    function removeTyping() {
      const el = document.getElementById('laTypingRow');
      if (el) el.remove();
    }

    function addWelcomeMessage() {
      const api = getApi();
      const b = api && typeof api.cur === 'function' ? api.cur() : null;
      const branchLabel = b ? `**${b.name}** (${b.room})` : 'your branch';
      appendMessage(
        'bot',
        `Hi! I'm **LNJPIT Assistant** for ${branchLabel}. Ask me about your timetable, **1st Sem (Group-A) syllabus**, or **LNJPIT & BEU notices** — like *"Next class?"*, *"Sem-1 syllabus"*, *"Latest BEU notices"*, or *"LNJPIT notice dikhao"*.`
      );
    }

    function buildCombinedAIContext(userQuery) {
      const parts = [];
      const ttCtx = buildTimetableContextForAI();
      if (ttCtx) parts.push(ttCtx);
      if (global.LNJPIT_SYLLABUS_KB && typeof global.LNJPIT_SYLLABUS_KB.getContextForGemini === 'function') {
        const sylCtx = global.LNJPIT_SYLLABUS_KB.getContextForGemini(userQuery);
        if (sylCtx) parts.push(sylCtx);
      }
      if (global.LNJPIT_OFFICIAL_NOTICES && typeof global.LNJPIT_OFFICIAL_NOTICES.getContextForGemini === 'function') {
        const noticeCtx = global.LNJPIT_OFFICIAL_NOTICES.getContextForGemini(userQuery);
        if (noticeCtx) parts.push(noticeCtx);
      }
      return parts.join('\n\n');
    }

    async function handleUserQuery(text) {
      const clean = String(text || '').trim();
      if (!clean || isBusy) return;
      isBusy = true;
      if (sendBtn) sendBtn.disabled = true;

      appendMessage('user', clean);
      input.value = '';
      updateContextBar();
      showTyping();

      try {
        // Optional backend AI proxy (never exposes API keys in frontend)
        let reply = null;
        if (typeof global.LNJPIT_ASSISTANT_AI_ENDPOINT === 'string' && global.LNJPIT_ASSISTANT_AI_ENDPOINT.trim()) {
          try {
            const api = getApi();
            const b = api && typeof api.cur === 'function' ? api.cur() : null;
            const res = await fetch(global.LNJPIT_ASSISTANT_AI_ENDPOINT, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ query: clean, branch: b?.name || '', room: b?.room || '' })
            });
            if (res.ok) {
              const data = await res.json();
              if (data && data.text) reply = { text: data.text, html: data.html || '' };
            }
          } catch (netErr) {
            // Gracefully fall back to local timetable/syllabus/notice engine
          }
        }

        // Check Official LNJPIT & BEU Notices first for notice/circular queries
        if (!reply && global.LNJPIT_OFFICIAL_NOTICES && typeof global.LNJPIT_OFFICIAL_NOTICES.answerNoticeQuery === 'function') {
          const noticeMatch = global.LNJPIT_OFFICIAL_NOTICES.answerNoticeQuery(clean);
          if (noticeMatch) {
            await new Promise(r => setTimeout(r, 160));
            reply = noticeMatch;
          }
        }

        // Check Sem-1 Syllabus Knowledge Base for syllabus/unit/lab/book queries
        let syllabusFallback = null;
        if (!reply && global.LNJPIT_SYLLABUS_KB && typeof global.LNJPIT_SYLLABUS_KB.answerSyllabusQuery === 'function') {
          const sylMatch = global.LNJPIT_SYLLABUS_KB.answerSyllabusQuery(clean);
          if (sylMatch) {
            if (sylMatch.intent === 'syllabus_conceptual') {
              syllabusFallback = sylMatch.localFallbackReply || null;
              if (typeof global.askLNJPITGemini === 'function') {
                try {
                  const aiText = await global.askLNJPITGemini(clean, buildCombinedAIContext(clean));
                  if (aiText && aiText.trim()) {
                    reply = { intent: 'gemini_syllabus_ai', text: aiText.trim(), html: '' };
                  }
                } catch (aiErr) {
                  console.warn('[LNJPIT Assistant] Gemini syllabus answer unavailable, using local card:', aiErr);
                }
              }
              if (!reply && syllabusFallback) {
                reply = syllabusFallback;
              }
            } else {
              await new Promise(r => setTimeout(r, 180));
              reply = sylMatch;
            }
          }
        }

        if (!reply) {
          await new Promise(r => setTimeout(r, 240));
          reply = answerTimetableQuery(clean);
        }

        // Use Firebase AI Logic (Gemini 2.5 Flash) when local timetable engine falls back
        if (reply && reply.intent === 'fallback' && typeof global.askLNJPITGemini === 'function') {
          try {
            const aiText = await global.askLNJPITGemini(clean, buildCombinedAIContext(clean));
            if (aiText && aiText.trim()) {
              reply = { intent: 'gemini_ai', text: aiText.trim(), html: '' };
            }
          } catch (aiErr) {
            console.warn('[LNJPIT Assistant] Gemini fallback unavailable:', aiErr);
          }
        }

        removeTyping();
        appendMessage('bot', reply.text || NOT_AVAILABLE_MSG, reply.html || '');
      } catch (err) {
        removeTyping();
        appendMessage('bot', 'Something went wrong while reading the timetable. Please try again.');
      } finally {
        isBusy = false;
        if (sendBtn) sendBtn.disabled = false;
        input.focus();
      }
    }

    function openChat() {
      updateContextBar();
      win.hidden = false;
      win.classList.remove('is-minimized');
      fab.classList.add('is-hidden');
      fab.setAttribute('aria-expanded', 'true');
      if (!messagesEl.children.length) addWelcomeMessage();
      setTimeout(() => {
        scrollToBottom();
        if (window.innerWidth >= 960) input.focus();
      }, 80);
    }

    function closeChat() {
      win.hidden = true;
      win.classList.remove('is-minimized');
      fab.classList.remove('is-hidden');
      fab.setAttribute('aria-expanded', 'false');
    }

    function toggleMinimize() {
      win.classList.toggle('is-minimized');
      if (!win.classList.contains('is-minimized')) {
        scrollToBottom();
      }
    }

    fab.addEventListener('click', openChat);
    closeBtn?.addEventListener('click', closeChat);
    minBtn?.addEventListener('click', toggleMinimize);
    clearBtn?.addEventListener('click', () => {
      messagesEl.innerHTML = '';
      addWelcomeMessage();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      handleUserQuery(input.value);
    });

    win.querySelectorAll('.la-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const prompt = chip.getAttribute('data-prompt') || chip.textContent;
        if (chip.getAttribute('data-focus-input') === '1') {
          input.value = 'When is my ';
          input.focus();
          return;
        }
        handleUserQuery(prompt);
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !win.hidden) closeChat();
    });

    window.addEventListener('timetable-branch-changed', updateContextBar);

    // Mobile virtual keyboard height handling
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        if (window.innerWidth < 960 && !win.hidden && !win.classList.contains('is-minimized')) {
          win.style.height = `${window.visualViewport.height}px`;
          scrollToBottom();
        } else {
          win.style.height = '';
        }
      });
    }

    updateContextBar();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAssistantUI);
    } else {
      initAssistantUI();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
