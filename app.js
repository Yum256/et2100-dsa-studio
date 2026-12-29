(function () {
  'use strict';

  const STORAGE_KEY = 'et2100_dsa_studio_v1';
  const TOPICS = window.DSA_TOPICS || [];
  const MCQS = window.DSA_MCQS || [];
  const ESSAYS = window.DSA_ESSAYS || [];
  const CODES = window.DSA_CODE_C || [];
  const ic = window.uiIcon || (() => '');

  const topicMap = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const topicTones = {
    complexity: '',
    storage: 'tone-teal',
    linear: '',
    recursion: 'tone-warn',
    trees: 'tone-success',
    heap: 'tone-teal',
    sorting: '',
    searching: 'tone-warn',
    graphs: 'tone-teal'
  };

  // ---------------- Persistent State ----------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      theme: 'light',
      mcqAnswers: {},
      bookmarks: {},
      essayStatus: {},
      essayNotes: {},
      codeStatus: {},
      codeDrafts: {}
    };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // ---------------- UI View State ----------------
  const ui = {
    tab: 'dashboard',
    mcqFilter: { topic: 'all', source: 'all', status: 'all', search: '' },
    mcqOrder: MCQS.map(q => q.id),
    mcqIndex: 0,

    essayFilter: { topic: 'all', category: 'all', status: 'all' },
    essayId: ESSAYS[0] ? ESSAYS[0].id : null,
    essayRevealedSteps: 0,
    essayShowAll: false,

    codeFilter: { topic: 'all', status: 'all' },
    codeId: CODES[0] ? CODES[0].id : null,
    codeMode: 'blank',
    codeShowHint: false,
    codeShowSolution: false,
    codeBlankInputs: {},
    codeBlankChecked: {},

    theoryTopic: TOPICS[0] ? TOPICS[0].id : 'complexity',
    theoryShowAll: false,
    theorySearch: ''
  };

  // Temporary registry for Copy Code buttons
  let copyStore = [];

  // ---------------- Helpers ----------------
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const SUP_MAP = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
    'ⁿ': 'n', 'ᵈ': 'd', 'ʰ': 'h', 'ᵗ': 't', '⁻': '-', '⁽': '(', '⁾': ')'
  };
  const SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₖ': 'k'
  };

  function escMath(str) {
    return esc(str)
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵈʰᵗ⁻⁽⁾]+/g, m => '<sup>' + m.replace(/./g, ch => SUP_MAP[ch] || ch) + '</sup>')
      .replace(/[₀₁₂₃₄₅₆₇₈₉ₖ]+/g, m => '<sub>' + m.replace(/./g, ch => SUB_MAP[ch] || ch) + '</sub>')
      .replace(/⇒/g, '→')
      .replace(/⇔/g, '↔')
      .replace(/≪/g, '&lt;&lt;');
  }

  const C_TOKEN_RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[ \t]*[a-zA-Z_]+|\b(?:if|else|for|while|do|return|break|continue|switch|case|default|typedef|struct|sizeof|NULL|const)\b|\b(?:int|char|void|float|double|long|short|unsigned|signed|size_t)\b|\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b)/g;

  function highlightCBlock(code, filename = 'solution.c') {
    let out = '';
    let last = 0;
    const re = new RegExp(C_TOKEN_RE.source, 'g');
    let match;
    while ((match = re.exec(code)) !== null) {
      if (match.index > last) out += esc(code.slice(last, match.index));
      const m = match[0];
      const safe = esc(m);
      if (m.startsWith('//') || m.startsWith('/*')) out += `<span class="tok-com">${safe}</span>`;
      else if (m.startsWith('"') || m.startsWith("'")) out += `<span class="tok-str">${safe}</span>`;
      else if (m.startsWith('#')) out += `<span class="tok-pre">${safe}</span>`;
      else if (/^(?:int|char|void|float|double|long|short|unsigned|signed|size_t)$/.test(m)) out += `<span class="tok-type">${safe}</span>`;
      else if (/^(?:if|else|for|while|do|return|break|continue|switch|case|default|typedef|struct|sizeof|NULL|const)$/.test(m)) out += `<span class="tok-kw">${safe}</span>`;
      else if (/^(?:0x[0-9a-fA-F]+|\d)/.test(m)) out += `<span class="tok-num">${safe}</span>`;
      else out += safe;
      last = re.lastIndex;
    }
    if (last < code.length) out += esc(code.slice(last));

    const copyIdx = copyStore.length;
    copyStore.push(code);
    return `
      <div class="code-window">
        <div class="code-window-bar">
          <span class="code-lang-pill"><span class="code-lang-dot"></span>${esc(filename)} • ANSI C</span>
          <button type="button" class="code-copy-btn" data-copy-idx="${copyIdx}">${ic('copy', 13)} Sao chép</button>
        </div>
        <pre class="code-block"><code>${out}</code></pre>
      </div>`;
  }

  function bindCopyButtons(root) {
    root.querySelectorAll('[data-copy-idx]').forEach(btn => {
      btn.onclick = () => {
        const text = copyStore[Number(btn.dataset.copyIdx)] || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast('Đã sao chép code C vào clipboard'));
        } else {
          showToast('Đã chọn sẵn đoạn code để sao chép');
        }
      };
    });
  }

  function normalizeCExpr(str) {
    return String(str || '')
      .trim()
      .replace(/;+$/, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([=<>!+\-*/%&|,()[\]])\s*/g, '$1')
      .replace(/\s*->\s*/g, '->');
  }

  function showToast(msg) {
    const box = document.getElementById('toastContainer');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${ic('checkCircle', 15)} <span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => { el.remove(); }, 2400);
  }

  // Hydrate static HTML icons once
  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach(node => {
      node.innerHTML = ic(node.dataset.icon, 17);
    });
    const openBtn = document.getElementById('openSidebarBtn');
    const closeBtn = document.getElementById('closeSidebarBtn');
    if (openBtn) openBtn.innerHTML = ic('menu', 19);
    if (closeBtn) closeBtn.innerHTML = ic('x', 18);
  }

  // ---------------- Computed Stats ----------------
  function getStats() {
    const mcqDone = Object.keys(state.mcqAnswers).length;
    let mcqCorrect = 0;
    for (const q of MCQS) {
      if (state.mcqAnswers[q.id] === q.answer) mcqCorrect++;
    }
    const essayMastered = ESSAYS.filter(e => state.essayStatus[e.id] === 'done').length;
    const codeMastered = CODES.filter(c => state.codeStatus[c.id] === 'done').length;
    const totalItems = MCQS.length + ESSAYS.length + CODES.length;
    const masteredItems = mcqCorrect + essayMastered + codeMastered;
    const pct = totalItems ? Math.round((masteredItems / totalItems) * 100) : 0;
    const bookmarkCount = Object.values(state.bookmarks).filter(Boolean).length;
    return { mcqDone, mcqCorrect, essayMastered, codeMastered, totalItems, masteredItems, pct, bookmarkCount };
  }

  function updateGlobalChrome() {
    const s = getStats();
    document.getElementById('navMcqCount').textContent = MCQS.length;
    document.getElementById('navEssayCount').textContent = ESSAYS.length;
    document.getElementById('navCodeCount').textContent = CODES.length;
    document.getElementById('sidebarProgressPct').textContent = `${s.pct}%`;
    document.getElementById('sidebarProgressFill').style.width = `${s.pct}%`;
    const bar = document.getElementById('sidebarProgressBar');
    if (bar) bar.setAttribute('aria-valuenow', String(s.pct));
    document.getElementById('sidebarBookmarkCount').innerHTML = `${s.bookmarkCount} ${ic('starFilled', 13)}`;
    document.getElementById('topAccuracyChip').innerHTML = `${ic('checkCircle', 14)} Trắc nghiệm: ${s.mcqCorrect}/${MCQS.length}`;
    document.getElementById('topMasteryChip').innerHTML = `${ic('code', 14)} Tự luận &amp; Code: ${s.essayMastered + s.codeMastered}/${ESSAYS.length + CODES.length}`;

    document.querySelectorAll('.nav-item').forEach(btn => {
      const isAct = btn.dataset.tab === ui.tab;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const titles = {
      dashboard: ['Tổng quan lộ trình ôn tập', 'Đề cương + ET2100 (2022.1 → 2025.1) + Đề Minh họa + Đề 2020.2, 2016, 2015'],
      mcq: ['Luyện Trắc nghiệm ET2100', 'Chấm ngay kèm giải thích từng bước — phím tắt 1-4 / A-D để chọn, mũi tên chuyển câu'],
      essay: ['Luyện Tự luận & Chạy tay', 'Mẫu trình bày chuẩn ET2100: Dijkstra (d, p, k), Partition chốt đầu, Warshall, AVL'],
      code: ['Luyện Code Ngôn ngữ C chuẩn', '100% ANSI C (malloc/free, Node**, không C++ STL) — Điền khuyết & Tự viết'],
      theory: ['Sổ tay Lý thuyết hiểu bản chất', '9 chuyên đề trực quan với sơ đồ SVG, phân tích cơ chế & bẫy đề ET2100']
    };
    document.getElementById('pageTitle').textContent = titles[ui.tab][0];
    document.getElementById('pageSubtitle').textContent = titles[ui.tab][1];
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    const isDark = state.theme === 'dark';
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.setAttribute('aria-pressed', String(isDark));
    document.getElementById('themeIcon').innerHTML = ic(isDark ? 'sun' : 'moon', 16);
    document.getElementById('themeLabel').textContent = isDark ? 'Chế độ sáng' : 'Chế độ tối';
  }

  function getFilteredMcqs() {
    const byId = Object.fromEntries(MCQS.map(q => [q.id, q]));
    const ordered = ui.mcqOrder.map(id => byId[id]).filter(Boolean);
    const f = ui.mcqFilter;
    const kw = f.search.trim().toLowerCase();
    return ordered.filter(q => {
      if (f.topic !== 'all' && q.topic !== f.topic) return false;
      if (f.source !== 'all' && q.source !== f.source) return false;
      const ans = state.mcqAnswers[q.id];
      if (f.status === 'unanswered' && ans !== undefined) return false;
      if (f.status === 'wrong' && (ans === undefined || ans === q.answer)) return false;
      if (f.status === 'correct' && ans !== q.answer) return false;
      if (f.status === 'starred' && !state.bookmarks[q.id]) return false;
      if (kw && !(`${q.question} ${q.code || ''} ${q.explanation}`).toLowerCase().includes(kw)) return false;
      return true;
    });
  }

  // ---------------- Main Render ----------------
  function render() {
    copyStore = [];
    updateGlobalChrome();
    const container = document.getElementById('mainContent');
    if (ui.tab === 'dashboard') renderDashboard(container);
    else if (ui.tab === 'mcq') renderMcq(container);
    else if (ui.tab === 'essay') renderEssay(container);
    else if (ui.tab === 'code') renderCode(container);
    else if (ui.tab === 'theory') renderTheory(container);
    bindCopyButtons(container);
  }

  // 1. DASHBOARD
  function renderDashboard(el) {
    const s = getStats();
    const wrongCount = MCQS.filter(q => state.mcqAnswers[q.id] !== undefined && state.mcqAnswers[q.id] !== q.answer).length;
    const ringCircumference = 2 * Math.PI * 27;
    const ringOffset = ringCircumference * (1 - s.pct / 100);

    const topicCards = TOPICS.map((t, idx) => {
      const tMcq = MCQS.filter(q => q.topic === t.id);
      const tMcqOk = tMcq.filter(q => state.mcqAnswers[q.id] === q.answer).length;
      const tEssay = ESSAYS.filter(e => e.topic === t.id);
      const tEssayOk = tEssay.filter(e => state.essayStatus[e.id] === 'done').length;
      const tCode = CODES.filter(c => c.topic === t.id);
      const tCodeOk = tCode.filter(c => state.codeStatus[c.id] === 'done').length;
      const total = tMcq.length + tEssay.length + tCode.length;
      const done = tMcqOk + tEssayOk + tCodeOk;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const tone = topicTones[t.id] || '';
      const num = String(idx + 1).padStart(2, '0');

      return `
        <article class="topic-card">
          <div class="topic-card-head">
            <div style="display:flex;gap:11px;align-items:center">
              <div class="topic-icon ${tone}">${ic(t.id, 19)}</div>
              <div>
                <h4>${esc(t.name)}</h4>
                <span class="topic-card-meta">Chương ${num} • ${done}/${total} hoàn thành (${pct}%)</span>
              </div>
            </div>
          </div>
          <p>${escMath(t.desc)}</p>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="topic-actions">
            ${tMcq.length ? `<button class="btn btn-sm" data-jump="mcq" data-topic="${t.id}">${ic('mcq', 14)} Trắc nghiệm (${tMcqOk}/${tMcq.length})</button>` : ''}
            ${tEssay.length ? `<button class="btn btn-sm" data-jump="essay" data-topic="${t.id}">${ic('essay', 14)} Tự luận (${tEssayOk}/${tEssay.length})</button>` : ''}
            ${tCode.length ? `<button class="btn btn-sm" data-jump="code" data-topic="${t.id}">${ic('code', 14)} Code C (${tCodeOk}/${tCode.length})</button>` : ''}
            <button class="btn btn-sm btn-ghost" data-jump="theory" data-topic="${t.id}">${ic('theory', 14)} Lý thuyết</button>
          </div>
        </article>`;
    }).join('');

    el.innerHTML = `
      <section class="hero-banner">
        <div class="hero-main">
          <div class="hero-eyebrow">${ic('terminal', 13)} ET2100 • Cấu trúc dữ liệu &amp; Giải thuật (C)</div>
          <h3>Không gian ôn luyện tập trung cho kỳ thi cuối kỳ</h3>
          <p>Chủ động cày theo từng chuyên đề trọng tâm: <strong>${MCQS.length} câu trắc nghiệm</strong> đã kiểm chứng đáp án, <strong>${ESSAYS.length} bài tự luận chạy tay</strong> chuẩn mẫu bảng, <strong>${CODES.length} bài code ANSI C</strong> và sổ tay lý thuyết hiểu bản chất.</p>
          <div class="hero-actions">
            <button class="btn hero-btn-solid" id="dashStartMcq">${ic('mcq', 16)} Cày Trắc nghiệm</button>
            <button class="btn hero-btn" id="dashStartTheory">${ic('theory', 16)} Đọc Sổ tay bản chất</button>
            <button class="btn hero-btn" id="dashStartCode">${ic('code', 16)} Luyện Code C</button>
            ${wrongCount > 0 ? `<button class="btn hero-btn" id="dashReviewWrong">${ic('rotateCcw', 15)} Ôn ${wrongCount} câu sai</button>` : ''}
          </div>
        </div>
        <div class="hero-ring-wrap" aria-label="Tiến độ tổng thể ${s.pct}%">
          <svg class="ring-svg" viewBox="0 0 64 64" aria-hidden="true">
            <circle class="ring-track" cx="32" cy="32" r="27"></circle>
            <circle class="ring-progress" cx="32" cy="32" r="27" stroke-dasharray="${ringCircumference.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}"></circle>
          </svg>
          <div>
            <div class="ring-meta-val">${s.pct}%</div>
            <div class="ring-meta-lbl">${s.masteredItems} / ${s.totalItems} mục<br>đã nắm chắc</div>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="Thống kê tiến độ">
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-title">Trắc nghiệm ET2100</span>
            <span class="stat-icon-well">${ic('mcq', 17)}</span>
          </div>
          <div class="stat-value">${s.mcqCorrect} <span class="stat-denom">/ ${MCQS.length}</span></div>
          <div class="stat-sub">Đã làm ${s.mcqDone} câu • Sai ${wrongCount} câu</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-title">Tự luận &amp; Chạy tay</span>
            <span class="stat-icon-well teal">${ic('essay', 17)}</span>
          </div>
          <div class="stat-value">${s.essayMastered} <span class="stat-denom">/ ${ESSAYS.length}</span></div>
          <div class="stat-sub">Dijkstra (d, p, k), Partition, Warshall</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-title">Bài tập Code C</span>
            <span class="stat-icon-well success">${ic('code', 17)}</span>
          </div>
          <div class="stat-value">${s.codeMastered} <span class="stat-denom">/ ${CODES.length}</span></div>
          <div class="stat-sub">${CODES.reduce((acc, c) => acc + c.blanks.length, 0)} ô điền khuyết + Tự viết ANSI C</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-title">Đánh dấu ôn lại</span>
            <span class="stat-icon-well warn">${ic('star', 17)}</span>
          </div>
          <div class="stat-value">${s.bookmarkCount}</div>
          <div class="stat-sub">Gắn sao các câu hay bẫy để cày lại</div>
        </div>
      </section>

      <div class="section-header">
        <h3>9 Chuyên đề trọng tâm đi thi</h3>
        <span>Bấm trực tiếp vào chế độ luyện tương ứng ở mỗi chương</span>
      </div>
      <div class="topics-grid">${topicCards}</div>
    `;

    document.getElementById('dashStartMcq').onclick = () => switchTab('mcq');
    document.getElementById('dashStartTheory').onclick = () => switchTab('theory');
    document.getElementById('dashStartCode').onclick = () => switchTab('code');
    const rw = document.getElementById('dashReviewWrong');
    if (rw) rw.onclick = () => {
      ui.mcqFilter = { topic: 'all', source: 'all', status: 'wrong', search: '' };
      ui.mcqIndex = 0;
      switchTab('mcq');
    };
    el.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.jump;
        const topic = btn.dataset.topic;
        if (target === 'mcq') {
          ui.mcqFilter = { topic, source: 'all', status: 'all', search: '' };
          ui.mcqIndex = 0;
        } else if (target === 'essay') {
          ui.essayFilter = { topic, category: 'all', status: 'all' };
          const first = ESSAYS.find(e => e.topic === topic);
          if (first) { ui.essayId = first.id; ui.essayRevealedSteps = 0; ui.essayShowAll = false; }
        } else if (target === 'code') {
          ui.codeFilter = { topic, status: 'all' };
          const first = CODES.find(c => c.topic === topic);
          if (first) { ui.codeId = first.id; ui.codeShowHint = false; ui.codeShowSolution = false; }
        } else if (target === 'theory') {
          ui.theoryTopic = topic;
          ui.theoryShowAll = false;
        }
        switchTab(target);
      };
    });
  }

  // 2. MCQ PRACTICE STUDIO
  function renderMcq(el) {
    const sources = [...new Set(MCQS.map(q => q.source))];
    const list = getFilteredMcqs();
    if (ui.mcqIndex >= list.length) ui.mcqIndex = Math.max(0, list.length - 1);
    const cur = list[ui.mcqIndex];

    const toolbarHtml = `
      <div class="toolbar">
        <select id="mcqTopicSel" aria-label="Lọc chuyên đề">
          <option value="all">Tất cả chuyên đề (${MCQS.length})</option>
          ${TOPICS.map(t => `<option value="${t.id}" ${ui.mcqFilter.topic === t.id ? 'selected' : ''}>${esc(t.short)}</option>`).join('')}
        </select>
        <select id="mcqSourceSel" aria-label="Lọc nguồn đề">
          <option value="all">Mọi nguồn đề</option>
          ${sources.map(src => `<option value="${esc(src)}" ${ui.mcqFilter.source === src ? 'selected' : ''}>${esc(src)}</option>`).join('')}
        </select>
        <select id="mcqStatusSel" aria-label="Lọc trạng thái">
          <option value="all" ${ui.mcqFilter.status === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
          <option value="unanswered" ${ui.mcqFilter.status === 'unanswered' ? 'selected' : ''}>Chưa làm</option>
          <option value="wrong" ${ui.mcqFilter.status === 'wrong' ? 'selected' : ''}>Câu làm sai</option>
          <option value="correct" ${ui.mcqFilter.status === 'correct' ? 'selected' : ''}>Đã làm đúng</option>
          <option value="starred" ${ui.mcqFilter.status === 'starred' ? 'selected' : ''}>Đã đánh dấu sao</option>
        </select>
        <input type="text" id="mcqSearchInput" aria-label="Tìm câu hỏi" placeholder="Tìm từ khóa (VD: AVL, Kruskal, mid, Heap...)" value="${esc(ui.mcqFilter.search)}" />
        <button class="btn btn-sm" id="mcqShuffleBtn" title="Xáo trộn thứ tự câu">${ic('shuffle', 14)} Xáo trộn</button>
        <button class="btn btn-sm" id="mcqClearFilteredBtn" title="Xóa đáp án đã chọn trong bộ lọc hiện tại">${ic('rotateCcw', 14)} Làm lại nhóm</button>
      </div>
    `;

    if (!cur) {
      el.innerHTML = toolbarHtml + `
        <div class="card" style="text-align:center;padding:44px">
          <p style="font-size:15px;font-weight:600;margin:0 0 12px">Không có câu trắc nghiệm nào khớp bộ lọc hiện tại.</p>
          <button class="btn btn-primary" id="mcqResetFilterBtn">Hiện tất cả câu hỏi</button>
        </div>`;
      bindMcqToolbar();
      document.getElementById('mcqResetFilterBtn').onclick = () => {
        ui.mcqFilter = { topic: 'all', source: 'all', status: 'all', search: '' };
        ui.mcqIndex = 0;
        render();
      };
      return;
    }

    const chosen = state.mcqAnswers[cur.id];
    const answered = chosen !== undefined;
    const isCorrect = answered && chosen === cur.answer;
    const isStarred = !!state.bookmarks[cur.id];
    const letters = ['A', 'B', 'C', 'D'];
    const tInfo = topicMap[cur.topic] || { name: cur.topic, short: cur.topic };
    const deckPct = list.length ? Math.round(((ui.mcqIndex + 1) / list.length) * 100) : 0;

    const optionsHtml = cur.options.map((opt, idx) => {
      let cls = 'option-btn';
      let statusIcon = '';
      if (answered) {
        cls += ' locked';
        if (idx === cur.answer) {
          cls += ' correct';
          statusIcon = `<span class="option-status-icon">${ic('checkCircle', 18)}</span>`;
        } else if (idx === chosen) {
          cls += ' wrong';
          statusIcon = `<span class="option-status-icon">${ic('xCircle', 18)}</span>`;
        }
      }
      return `
        <button class="${cls}" data-opt="${idx}">
          <span class="option-letter">${letters[idx]}</span>
          <span class="option-text">${escMath(opt)}</span>
          ${statusIcon}
        </button>`;
    }).join('');

    const paletteHtml = list.map((q, idx) => {
      const a = state.mcqAnswers[q.id];
      let cls = 'pal-btn';
      if (idx === ui.mcqIndex) cls += ' current';
      if (a !== undefined) cls += (a === q.answer ? ' ok' : ' bad');
      if (state.bookmarks[q.id]) cls += ' starred';
      return `<button class="${cls}" data-pal="${idx}" title="${esc(q.source)}" aria-label="Câu ${idx + 1}">${idx + 1}</button>`;
    }).join('');

    const groupCorrect = list.filter(q => state.mcqAnswers[q.id] === q.answer).length;
    const groupAnswered = list.filter(q => state.mcqAnswers[q.id] !== undefined).length;

    el.innerHTML = toolbarHtml + `
      <div class="mcq-layout">
        <div class="card">
          <div class="deck-progress-strip" aria-hidden="true">
            <div class="deck-progress-fill" style="width:${deckPct}%"></div>
          </div>

          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">Câu ${ui.mcqIndex + 1} / ${list.length}</span>
              <span class="chip">${ic(cur.topic, 13)} ${esc(tInfo.short || tInfo.name)}</span>
              <span class="chip chip-teal">${esc(cur.source)}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              ${answered ? `<button class="btn btn-sm" id="mcqRetryOneBtn">${ic('rotateCcw', 13)} Thử lại</button>` : ''}
              <button class="star-btn ${isStarred ? 'active' : ''}" id="mcqStarBtn" aria-pressed="${isStarred}">
                ${ic(isStarred ? 'starFilled' : 'star', 14)} ${isStarred ? 'Đã đánh dấu' : 'Đánh dấu ôn'}
              </button>
            </div>
          </div>

          <div class="question-stem">${escMath(cur.question)}</div>
          ${cur.code ? highlightCBlock(cur.code, 'snippet.c') : ''}
          ${cur.visualHtml ? `<div class="question-visual">${cur.visualHtml}</div>` : ''}

          <div class="options-list">${optionsHtml}</div>

          ${answered ? `
            <div class="explanation-box ${isCorrect ? 'correct-box' : 'wrong-box'}" role="status">
              <div class="explanation-title">
                ${isCorrect ? ic('checkCircle', 17) : ic('xCircle', 17)}
                <span>${isCorrect ? 'Chính xác!' : `Chưa đúng — Đáp án chuẩn là ${letters[cur.answer]}`}</span>
              </div>
              <div class="explanation-body">${escMath(cur.explanation)}</div>
            </div>
          ` : ''}

          <div class="nav-controls">
            <button class="btn" id="mcqPrevBtn" ${ui.mcqIndex === 0 ? 'disabled' : ''}>${ic('arrowLeft', 15)} Câu trước</button>
            <span class="shortcut-hint">
              <kbd class="keycap">A</kbd>–<kbd class="keycap">D</kbd> chọn
              <kbd class="keycap">←</kbd><kbd class="keycap">→</kbd> chuyển câu
            </span>
            <button class="btn btn-primary" id="mcqNextBtn" ${ui.mcqIndex >= list.length - 1 ? 'disabled' : ''}>Câu tiếp ${ic('arrowRight', 15)}</button>
          </div>
        </div>

        <aside class="card palette-card" aria-label="Bảng chọn câu hỏi">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:13.5px">Danh sách câu (${list.length})</strong>
            <span class="tnum" style="font-size:12px;color:var(--text-soft)">Đúng ${groupCorrect}/${groupAnswered}</span>
          </div>
          <div class="palette-grid">${paletteHtml}</div>
          <div class="palette-legend">
            <span class="legend-item"><span class="legend-dot ok"></span>Đúng</span>
            <span class="legend-item"><span class="legend-dot bad"></span>Sai</span>
            <span class="legend-item"><span class="legend-dot star"></span>Đánh dấu</span>
          </div>
        </aside>
      </div>
    `;

    bindMcqToolbar(list);

    el.querySelectorAll('[data-opt]').forEach(btn => {
      btn.onclick = () => {
        if (state.mcqAnswers[cur.id] !== undefined) return;
        state.mcqAnswers[cur.id] = Number(btn.dataset.opt);
        saveState();
        render();
      };
    });

    el.querySelectorAll('[data-pal]').forEach(btn => {
      btn.onclick = () => {
        ui.mcqIndex = Number(btn.dataset.pal);
        render();
      };
    });

    const retryOne = document.getElementById('mcqRetryOneBtn');
    if (retryOne) retryOne.onclick = () => {
      delete state.mcqAnswers[cur.id];
      saveState();
      render();
    };

    document.getElementById('mcqStarBtn').onclick = () => {
      state.bookmarks[cur.id] = !state.bookmarks[cur.id];
      saveState();
      render();
    };
    document.getElementById('mcqPrevBtn').onclick = () => {
      if (ui.mcqIndex > 0) { ui.mcqIndex--; render(); }
    };
    document.getElementById('mcqNextBtn').onclick = () => {
      if (ui.mcqIndex < list.length - 1) { ui.mcqIndex++; render(); }
    };
  }

  function bindMcqToolbar(currentList) {
    document.getElementById('mcqTopicSel').onchange = (e) => {
      ui.mcqFilter.topic = e.target.value; ui.mcqIndex = 0; render();
    };
    document.getElementById('mcqSourceSel').onchange = (e) => {
      ui.mcqFilter.source = e.target.value; ui.mcqIndex = 0; render();
    };
    document.getElementById('mcqStatusSel').onchange = (e) => {
      ui.mcqFilter.status = e.target.value; ui.mcqIndex = 0; render();
    };
    const searchEl = document.getElementById('mcqSearchInput');
    searchEl.oninput = (e) => {
      ui.mcqFilter.search = e.target.value; ui.mcqIndex = 0; render();
      const el2 = document.getElementById('mcqSearchInput');
      if (el2) { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); }
    };
    document.getElementById('mcqShuffleBtn').onclick = () => {
      for (let i = ui.mcqOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ui.mcqOrder[i], ui.mcqOrder[j]] = [ui.mcqOrder[j], ui.mcqOrder[i]];
      }
      ui.mcqIndex = 0;
      showToast('Đã xáo trộn thứ tự câu hỏi');
      render();
    };
    document.getElementById('mcqClearFilteredBtn').onclick = () => {
      if (!currentList || !currentList.length) return;
      for (const q of currentList) delete state.mcqAnswers[q.id];
      ui.mcqIndex = 0;
      saveState();
      showToast(`Đã xóa đáp án của ${currentList.length} câu đang lọc`);
      render();
    };
  }

  // 3. ESSAY & STEP-BY-STEP TRACE DRILLS
  function renderEssay(el) {
    const categories = [...new Set(ESSAYS.map(e => e.category))];
    const list = ESSAYS.filter(e => {
      if (ui.essayFilter.topic !== 'all' && e.topic !== ui.essayFilter.topic) return false;
      if (ui.essayFilter.category !== 'all' && e.category !== ui.essayFilter.category) return false;
      const st = state.essayStatus[e.id] || 'none';
      if (ui.essayFilter.status !== 'all' && st !== ui.essayFilter.status) return false;
      return true;
    });

    if (!list.find(e => e.id === ui.essayId)) {
      ui.essayId = list[0] ? list[0].id : null;
      ui.essayRevealedSteps = 0;
      ui.essayShowAll = false;
    }
    const cur = list.find(e => e.id === ui.essayId);

    const toolbar = `
      <div class="toolbar">
        <select id="esTopicSel" aria-label="Lọc chuyên đề tự luận">
          <option value="all">Tất cả chuyên đề</option>
          ${TOPICS.map(t => `<option value="${t.id}" ${ui.essayFilter.topic === t.id ? 'selected' : ''}>${esc(t.short)}</option>`).join('')}
        </select>
        <select id="esCatSel" aria-label="Lọc dạng bài">
          <option value="all">Mọi dạng bài</option>
          ${categories.map(c => `<option value="${esc(c)}" ${ui.essayFilter.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
        <select id="esStatusSel" aria-label="Lọc mức độ nắm bài">
          <option value="all" ${ui.essayFilter.status === 'all' ? 'selected' : ''}>Mọi mức độ</option>
          <option value="none" ${ui.essayFilter.status === 'none' ? 'selected' : ''}>Chưa luyện</option>
          <option value="need" ${ui.essayFilter.status === 'need' ? 'selected' : ''}>Cần ôn lại</option>
          <option value="partial" ${ui.essayFilter.status === 'partial' ? 'selected' : ''}>Làm được 1 phần</option>
          <option value="done" ${ui.essayFilter.status === 'done' ? 'selected' : ''}>Đã thành thạo</option>
        </select>
        <span class="tnum" style="margin-left:auto;font-size:12.5px;color:var(--text-soft)">Hiển thị ${list.length}/${ESSAYS.length} bài</span>
      </div>
    `;

    if (!cur) {
      el.innerHTML = toolbar + `<div class="card" style="text-align:center;padding:36px">Không có bài tự luận nào khớp bộ lọc.</div>`;
      bindEssayToolbar();
      return;
    }

    const statusBadge = (id) => {
      const st = state.essayStatus[id];
      if (st === 'done') return `<span class="chip chip-success">${ic('check', 12)} Chắc</span>`;
      if (st === 'partial') return `<span class="chip chip-warn">Đang ôn</span>`;
      if (st === 'need') return `<span class="chip chip-danger">Ôn lại</span>`;
      return '';
    };

    const sidebarCards = list.map(e => `
      <button class="list-card ${e.id === cur.id ? 'active' : ''}" data-es="${e.id}">
        <div class="list-card-title">
          <span>${escMath(e.title)}</span>
        </div>
        <div class="list-card-meta">
          ${ic(e.topic, 13)} <span>${esc(e.category)}</span>
          ${statusBadge(e.id)}
        </div>
      </button>
    `).join('');

    const curStatus = state.essayStatus[cur.id] || '';
    const isStarred = !!state.bookmarks[cur.id];
    const totalSteps = cur.steps.length;
    const shownCount = ui.essayShowAll ? totalSteps : ui.essayRevealedSteps;

    const stepsHtml = cur.steps.slice(0, shownCount).map(st => `
      <div class="step-card">
        <h5>${ic('lightbulb', 15)} ${escMath(st.title)}</h5>
        <div>${st.html}</div>
      </div>
    `).join('');

    el.innerHTML = toolbar + `
      <div class="split-layout">
        <div class="item-list" aria-label="Danh sách bài tự luận">${sidebarCards}</div>
        <article class="card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">${ic(cur.topic, 13)} ${esc(cur.category)}</span>
              <span class="chip chip-teal">${esc(cur.source)}</span>
            </div>
            <button class="star-btn ${isStarred ? 'active' : ''}" id="esStarBtn" aria-pressed="${isStarred}">
              ${ic(isStarred ? 'starFilled' : 'star', 14)} ${isStarred ? 'Đã đánh dấu' : 'Đánh dấu ôn'}
            </button>
          </div>

          <h3 style="margin:0 0 10px;font-size:18px">${escMath(cur.title)}</h3>
          <div class="question-stem" style="font-weight:500">${escMath(cur.prompt)}</div>
          ${cur.visualHtml ? `<div class="question-visual">${cur.visualHtml}</div>` : ''}

          <label for="esScratchpad" style="font-size:12.5px;font-weight:700;color:var(--text-soft);display:flex;align-items:center;gap:6px;margin-top:14px">
            ${ic('editNote', 15)} Khung nháp chạy tay của bạn (tự động lưu):
          </label>
          <textarea class="scratchpad" id="esScratchpad" placeholder="Nháp các bước chạy tay, mảng trung gian, bảng (d, p, k), hay ý tưởng thuật toán tại đây...">${esc(state.essayNotes[cur.id] || '')}</textarea>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
            <button class="btn btn-primary" id="esNextStepBtn" ${shownCount >= totalSteps ? 'disabled' : ''}>
              ${ic('lightbulb', 15)} Gợi ý bước tiếp theo (${shownCount}/${totalSteps})
            </button>
            <button class="btn btn-teal" id="esToggleAnsBtn">
              ${ic(ui.essayShowAll ? 'eyeOff' : 'bookOpen', 15)} ${ui.essayShowAll ? 'Ẩn bài giải mẫu' : 'Hiện toàn bộ bài giải mẫu'}
            </button>
          </div>

          ${stepsHtml}

          ${ui.essayShowAll ? `
            <div class="step-card" style="border-color:var(--teal-border);background:var(--surface)">
              <h5 style="color:var(--teal)">${ic('checkCircle', 16)} Bài giải mẫu chuẩn đi thi</h5>
              <div>${cur.finalAnswerHtml}</div>
            </div>
          ` : ''}

          <div class="rating-bar">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-soft)">Tự đánh giá mức độ nắm bài:</span>
            <button class="btn btn-sm ${curStatus === 'need' ? 'btn-primary' : ''}" data-rate="need">${ic('xCircle', 14)} Cần ôn lại</button>
            <button class="btn btn-sm ${curStatus === 'partial' ? 'btn-primary' : ''}" data-rate="partial">${ic('alertTriangle', 14)} Được 1 phần</button>
            <button class="btn btn-sm ${curStatus === 'done' ? 'btn-teal' : ''}" data-rate="done">${ic('checkCircle', 14)} Đã thành thạo</button>
          </div>
        </article>
      </div>
    `;

    bindEssayToolbar();

    el.querySelectorAll('[data-es]').forEach(btn => {
      btn.onclick = () => {
        ui.essayId = btn.dataset.es;
        ui.essayRevealedSteps = 0;
        ui.essayShowAll = false;
        render();
      };
    });

    document.getElementById('esScratchpad').oninput = (e) => {
      state.essayNotes[cur.id] = e.target.value;
      saveState();
    };

    document.getElementById('esNextStepBtn').onclick = () => {
      if (ui.essayRevealedSteps < totalSteps) {
        ui.essayRevealedSteps++;
        render();
      }
    };
    document.getElementById('esToggleAnsBtn').onclick = () => {
      ui.essayShowAll = !ui.essayShowAll;
      if (ui.essayShowAll) ui.essayRevealedSteps = totalSteps;
      render();
    };
    document.getElementById('esStarBtn').onclick = () => {
      state.bookmarks[cur.id] = !state.bookmarks[cur.id];
      saveState();
      render();
    };
    el.querySelectorAll('[data-rate]').forEach(btn => {
      btn.onclick = () => {
        state.essayStatus[cur.id] = btn.dataset.rate;
        saveState();
        showToast('Đã lưu mức độ tự đánh giá');
        render();
      };
    });
  }

  function bindEssayToolbar() {
    document.getElementById('esTopicSel').onchange = (e) => { ui.essayFilter.topic = e.target.value; render(); };
    document.getElementById('esCatSel').onchange = (e) => { ui.essayFilter.category = e.target.value; render(); };
    document.getElementById('esStatusSel').onchange = (e) => { ui.essayFilter.status = e.target.value; render(); };
  }

  // 4. PURE C CODING LAB
  function renderCode(el) {
    const list = CODES.filter(c => {
      if (ui.codeFilter.topic !== 'all' && c.topic !== ui.codeFilter.topic) return false;
      const done = state.codeStatus[c.id] === 'done';
      if (ui.codeFilter.status === 'done' && !done) return false;
      if (ui.codeFilter.status === 'todo' && done) return false;
      return true;
    });

    if (!list.find(c => c.id === ui.codeId)) {
      ui.codeId = list[0] ? list[0].id : null;
      ui.codeShowHint = false;
      ui.codeShowSolution = false;
    }
    const cur = list.find(c => c.id === ui.codeId);

    const toolbar = `
      <div class="toolbar">
        <select id="cdTopicSel" aria-label="Lọc chuyên đề code C">
          <option value="all">Tất cả chuyên đề C</option>
          ${TOPICS.filter(t => CODES.some(c => c.topic === t.id)).map(t =>
            `<option value="${t.id}" ${ui.codeFilter.topic === t.id ? 'selected' : ''}>${esc(t.short)}</option>`
          ).join('')}
        </select>
        <select id="cdStatusSel" aria-label="Lọc trạng thái code C">
          <option value="all" ${ui.codeFilter.status === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
          <option value="todo" ${ui.codeFilter.status === 'todo' ? 'selected' : ''}>Chưa hoàn thành</option>
          <option value="done" ${ui.codeFilter.status === 'done' ? 'selected' : ''}>Đã thành thạo</option>
        </select>
        <span class="chip chip-primary" style="margin-left:auto">${ic('terminal', 13)} Ngôn ngữ: ANSI C chuẩn (không C++)</span>
      </div>
    `;

    if (!cur) {
      el.innerHTML = toolbar + `<div class="card" style="text-align:center;padding:36px">Không có bài code C nào khớp bộ lọc.</div>`;
      bindCodeToolbar();
      return;
    }

    const sidebarCards = list.map(c => {
      const done = state.codeStatus[c.id] === 'done';
      return `
        <button class="list-card ${c.id === cur.id ? 'active' : ''}" data-cd="${c.id}">
          <div class="list-card-title">
            <span>${esc(c.title)}</span>
            ${done ? `<span style="color:var(--success)">${ic('checkCircle', 15)}</span>` : ''}
          </div>
          <div class="list-card-meta">
            ${ic(c.topic, 13)} <span>${esc(c.difficulty)}</span>
          </div>
        </button>`;
    }).join('');

    const isDone = state.codeStatus[cur.id] === 'done';
    const isStarred = !!state.bookmarks[cur.id];

    let practiceArea = '';
    if (ui.codeMode === 'blank') {
      const vals = ui.codeBlankInputs[cur.id] || cur.blanks.map(() => '');
      const checks = ui.codeBlankChecked[cur.id] || [];
      const renderedBlankCode = esc(cur.blankTemplate).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
        const idx = Number(idxStr);
        const b = cur.blanks[idx];
        const v = vals[idx] || '';
        const st = checks[idx];
        const cls = st === true ? 'blank-input is-ok' : (st === false ? 'blank-input is-bad' : 'blank-input');
        const width = Math.max(150, Math.min(280, (b.accepted[0].length + 4) * 9));
        return `<input type="text" class="${cls}" data-blank="${idx}" value="${esc(v)}" placeholder="${esc(b.placeholder)}" aria-label="Ô điền khuyết ${idx + 1}: ${esc(b.placeholder)}" style="width:${width}px" spellcheck="false" autocomplete="off" />`;
      });

      const okCount = checks.filter(x => x === true).length;
      const checkedAny = checks.length > 0;

      practiceArea = `
        <p style="font-size:13px;color:var(--text-soft);margin:0 0 8px">
          Điền các biểu thức C còn thiếu vào ô trống rồi bấm <strong>Kiểm tra đáp án</strong> (bỏ qua khoảng trắng thừa):
        </p>
        <div class="code-window">
          <div class="code-window-bar">
            <span class="code-lang-pill"><span class="code-lang-dot"></span>exercise.c • Fill-in-the-Blanks</span>
            <span class="tnum">${cur.blanks.length} ô trống</span>
          </div>
          <div class="blank-code-box">${renderedBlankCode}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center">
          <button class="btn btn-primary" id="cdCheckBlanksBtn">${ic('checkCircle', 15)} Kiểm tra đáp án</button>
          <button class="btn" id="cdFillBlanksBtn">${ic('eye', 15)} Điền đáp án mẫu</button>
          <button class="btn" id="cdClearBlanksBtn">${ic('rotateCcw', 14)} Xóa các ô</button>
          ${checkedAny ? `<span class="chip ${okCount === cur.blanks.length ? 'chip-success' : 'chip-warn'}">Đúng ${okCount}/${cur.blanks.length} ô</span>` : ''}
        </div>
      `;
    } else {
      const draft = state.codeDrafts[cur.id] !== undefined ? state.codeDrafts[cur.id] : cur.signature;
      practiceArea = `
        <p style="font-size:13px;color:var(--text-soft);margin:0 0 8px">
          Tự tay viết đầy đủ hàm C (hỗ trợ phím <kbd class="keycap">Tab</kbd> thụt lề, tự động lưu nháp) rồi đối chiếu lời giải chuẩn:
        </p>
        <div class="code-window">
          <div class="code-window-bar">
            <span class="code-lang-pill"><span class="code-lang-dot"></span>main.c • Trình soạn thảo C</span>
            <button type="button" class="code-copy-btn" id="cdResetDraftBtn">${ic('rotateCcw', 12)} Khôi phục khung</button>
          </div>
          <textarea class="code-editor" id="cdFreeEditor" aria-label="Khung viết code C" spellcheck="false">${esc(draft)}</textarea>
        </div>
      `;
    }

    el.innerHTML = toolbar + `
      <div class="split-layout">
        <div class="item-list" aria-label="Danh sách bài code C">${sidebarCards}</div>
        <article class="card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">${ic(cur.topic, 13)} ${esc(cur.difficulty)}</span>
              <span class="chip chip-teal">${esc(cur.source)}</span>
            </div>
            <button class="star-btn ${isStarred ? 'active' : ''}" id="cdStarBtn" aria-pressed="${isStarred}">
              ${ic(isStarred ? 'starFilled' : 'star', 14)} ${isStarred ? 'Đã đánh dấu' : 'Đánh dấu ôn'}
            </button>
          </div>

          <h3 style="margin:0 0 8px;font-size:18px">${escMath(cur.title)}</h3>
          <p style="margin:0 0 14px;font-size:14px;color:var(--text-muted)">${escMath(cur.description)}</p>

          <div class="mode-tabs" role="tablist">
            <button class="mode-tab ${ui.codeMode === 'blank' ? 'active' : ''}" data-cmode="blank" role="tab" aria-selected="${ui.codeMode === 'blank'}">
              ${ic('puzzle', 15)} Chế độ Điền khuyết C
            </button>
            <button class="mode-tab ${ui.codeMode === 'free' ? 'active' : ''}" data-cmode="free" role="tab" aria-selected="${ui.codeMode === 'free'}">
              ${ic('terminal', 15)} Tự viết toàn bộ hàm C
            </button>
          </div>

          ${practiceArea}

          <div class="callout" style="margin-top:16px">
            <span class="callout-icon">${ic('alertTriangle', 17)}</span>
            <div><strong>Bẫy ngôn ngữ C hay mất điểm:</strong> ${escMath(cur.pointerTrap)}</div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <button class="btn" id="cdHintBtn">${ic(ui.codeShowHint ? 'eyeOff' : 'lightbulb', 15)} ${ui.codeShowHint ? 'Ẩn gợi ý' : 'Xem gợi ý thuật toán'}</button>
            <button class="btn btn-teal" id="cdSolBtn">${ic(ui.codeShowSolution ? 'eyeOff' : 'bookOpen', 15)} ${ui.codeShowSolution ? 'Ẩn lời giải C chuẩn' : 'Xem lời giải C chuẩn'}</button>
            <button class="btn ${isDone ? 'btn-teal' : ''}" id="cdMarkDoneBtn" style="margin-left:auto">
              ${ic(isDone ? 'checkCircle' : 'circle', 15)} ${isDone ? 'Đã thành thạo bài này' : 'Đánh dấu đã thành thạo'}
            </button>
          </div>

          ${ui.codeShowHint ? `
            <div class="callout info" style="margin-top:12px">
              <span class="callout-icon">${ic('lightbulb', 17)}</span>
              <div><strong>Gợi ý thuật toán:</strong> ${escMath(cur.hint)}</div>
            </div>
          ` : ''}

          ${ui.codeShowSolution ? `
            <div style="margin-top:14px">
              ${highlightCBlock(cur.solution, `${cur.id}.c`)}
            </div>
          ` : ''}
        </article>
      </div>
    `;

    bindCodeToolbar();

    el.querySelectorAll('[data-cd]').forEach(btn => {
      btn.onclick = () => {
        ui.codeId = btn.dataset.cd;
        ui.codeShowHint = false;
        ui.codeShowSolution = false;
        render();
      };
    });

    el.querySelectorAll('[data-cmode]').forEach(btn => {
      btn.onclick = () => {
        ui.codeMode = btn.dataset.cmode;
        render();
      };
    });

    if (ui.codeMode === 'blank') {
      el.querySelectorAll('[data-blank]').forEach(inp => {
        inp.oninput = (e) => {
          const idx = Number(e.target.dataset.blank);
          if (!ui.codeBlankInputs[cur.id]) ui.codeBlankInputs[cur.id] = cur.blanks.map(() => '');
          ui.codeBlankInputs[cur.id][idx] = e.target.value;
          if (ui.codeBlankChecked[cur.id]) ui.codeBlankChecked[cur.id][idx] = undefined;
          e.target.classList.remove('is-ok', 'is-bad');
        };
      });

      document.getElementById('cdCheckBlanksBtn').onclick = () => {
        const vals = ui.codeBlankInputs[cur.id] || cur.blanks.map(() => '');
        const res = cur.blanks.map((b, i) => {
          const userNorm = normalizeCExpr(vals[i]);
          return b.accepted.some(acc => normalizeCExpr(acc) === userNorm);
        });
        ui.codeBlankChecked[cur.id] = res;
        if (res.every(Boolean)) {
          state.codeStatus[cur.id] = 'done';
          saveState();
          showToast('Chính xác 100%! Đã tự động đánh dấu thành thạo');
        } else {
          showToast(`Đúng ${res.filter(Boolean).length}/${res.length} ô — kiểm tra lại các ô viền đỏ`);
        }
        render();
      };

      document.getElementById('cdFillBlanksBtn').onclick = () => {
        ui.codeBlankInputs[cur.id] = cur.blanks.map(b => b.accepted[0]);
        ui.codeBlankChecked[cur.id] = cur.blanks.map(() => true);
        render();
      };

      document.getElementById('cdClearBlanksBtn').onclick = () => {
        ui.codeBlankInputs[cur.id] = cur.blanks.map(() => '');
        ui.codeBlankChecked[cur.id] = [];
        render();
      };
    } else {
      const ed = document.getElementById('cdFreeEditor');
      ed.oninput = (e) => {
        state.codeDrafts[cur.id] = e.target.value;
        saveState();
      };
      ed.onkeydown = (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = ed.selectionStart;
          const end = ed.selectionEnd;
          ed.value = ed.value.substring(0, start) + '    ' + ed.value.substring(end);
          ed.selectionStart = ed.selectionEnd = start + 4;
          state.codeDrafts[cur.id] = ed.value;
          saveState();
        }
      };
      document.getElementById('cdResetDraftBtn').onclick = () => {
        state.codeDrafts[cur.id] = cur.signature;
        saveState();
        render();
      };
    }

    document.getElementById('cdHintBtn').onclick = () => { ui.codeShowHint = !ui.codeShowHint; render(); };
    document.getElementById('cdSolBtn').onclick = () => { ui.codeShowSolution = !ui.codeShowSolution; render(); };
    document.getElementById('cdStarBtn').onclick = () => {
      state.bookmarks[cur.id] = !state.bookmarks[cur.id];
      saveState();
      render();
    };
    document.getElementById('cdMarkDoneBtn').onclick = () => {
      state.codeStatus[cur.id] = isDone ? 'in_progress' : 'done';
      saveState();
      showToast(isDone ? 'Đã bỏ đánh dấu hoàn thành' : 'Đã đánh dấu thành thạo bài code C');
      render();
    };
  }

  function bindCodeToolbar() {
    document.getElementById('cdTopicSel').onchange = (e) => { ui.codeFilter.topic = e.target.value; render(); };
    document.getElementById('cdStatusSel').onchange = (e) => { ui.codeFilter.status = e.target.value; render(); };
  }

  // 5. THEORY HANDBOOK (DEEP FIRST-PRINCIPLES)
  function renderTheory(el) {
    const deepMap = window.DSA_THEORY_DEEP || {};
    const kw = ui.theorySearch.trim().toLowerCase();

    const matchesSearch = (t) => {
      if (!kw) return true;
      const d = deepMap[t.id] || {};
      const blob = `${t.name} ${t.desc} ${d.essence || ''} ${d.mechanics || ''} ${d.traps || ''} ${d.summaryHtml || ''} ${t.theoryHtml || ''}`;
      return blob.toLowerCase().includes(kw);
    };

    const filteredTopics = TOPICS.filter(matchesSearch);
    if (!ui.theoryShowAll && !filteredTopics.find(t => t.id === ui.theoryTopic)) {
      if (filteredTopics[0]) ui.theoryTopic = filteredTopics[0].id;
    }

    const topicsToRender = (ui.theoryShowAll || kw)
      ? filteredTopics
      : filteredTopics.filter(t => t.id === ui.theoryTopic);

    const curIdx = TOPICS.findIndex(t => t.id === ui.theoryTopic);

    const renderChapterCard = (t, idxInAll) => {
      const d = deepMap[t.id];
      const tMcqCount = MCQS.filter(q => q.topic === t.id).length;
      const tEssayCount = ESSAYS.filter(e => e.topic === t.id).length;
      const tCodeCount = CODES.filter(c => c.topic === t.id).length;
      const tone = topicTones[t.id] || '';
      const num = String(idxInAll + 1).padStart(2, '0');

      const bodyHtml = d ? `
        <div class="theory-block essence">
          <div class="theory-block-head">${ic('target', 15)} Bản chất cốt lõi — Đọc để hiểu, không học vẹt</div>
          <div>${d.essence}</div>
        </div>
        <div class="theory-block mechanics">
          <div class="theory-block-head">${ic('cpu', 15)} Cơ chế hoạt động, Hình dung trực quan &amp; Ví dụ</div>
          <div>${d.mechanics}</div>
        </div>
        <div class="theory-block traps">
          <div class="theory-block-head">${ic('alertTriangle', 15)} Bẫy đi thi ET2100 hay mất điểm</div>
          <div>${d.traps}</div>
        </div>
        <div class="theory-block summary">
          <div class="theory-block-head">${ic('zap', 15)} Bảng chốt 30 giây trước giờ thi</div>
          <div>${d.summaryHtml}</div>
        </div>
      ` : `<div>${t.theoryHtml}</div>`;

      return `
        <article class="card theory-section">
          <div class="question-meta">
            <div class="question-tags">
              <span class="chip chip-primary">Chương ${num} / 0${TOPICS.length}</span>
              <span class="chip chip-teal">Học hiểu bản chất</span>
            </div>
          </div>
          <h3><span class="topic-icon ${tone}" style="width:36px;height:36px">${ic(t.id, 18)}</span> ${esc(t.name)}</h3>
          ${bodyHtml}
          <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--border)">
            <button class="btn btn-sm btn-primary" data-th-jump="mcq" data-topic="${t.id}">${ic('mcq', 14)} Luyện Trắc nghiệm (${tMcqCount})</button>
            ${tEssayCount ? `<button class="btn btn-sm" data-th-jump="essay" data-topic="${t.id}">${ic('essay', 14)} Luyện Tự luận (${tEssayCount})</button>` : ''}
            ${tCodeCount ? `<button class="btn btn-sm" data-th-jump="code" data-topic="${t.id}">${ic('code', 14)} Luyện Code C (${tCodeCount})</button>` : ''}
          </div>
        </article>`;
    };

    const tocCards = TOPICS.map((t, idx) => {
      const matched = matchesSearch(t);
      const active = !ui.theoryShowAll && !kw && t.id === ui.theoryTopic;
      const num = String(idx + 1).padStart(2, '0');
      return `
        <button class="list-card ${active ? 'active' : ''}" data-th-select="${t.id}" style="${matched ? '' : 'opacity:0.4'}">
          <div class="list-card-title">
            <span style="display:flex;align-items:center;gap:8px">
              <span class="chapter-num">${num}</span>
              <span>${esc(t.short)}</span>
            </span>
            <span style="color:var(--text-soft)">${ic(t.id, 15)}</span>
          </div>
          <div class="list-card-meta"><span>${escMath(t.desc)}</span></div>
        </button>`;
    }).join('');

    const navFooter = (!ui.theoryShowAll && !kw && topicsToRender.length === 1) ? `
      <div class="nav-controls" style="margin-top:4px;border-top:none">
        <button class="btn" id="thPrevBtn" ${curIdx <= 0 ? 'disabled' : ''}>${ic('arrowLeft', 15)} Chương trước</button>
        <span class="tnum" style="font-size:12.5px;color:var(--text-soft)">Chương ${curIdx + 1} / ${TOPICS.length}</span>
        <button class="btn btn-primary" id="thNextBtn" ${curIdx >= TOPICS.length - 1 ? 'disabled' : ''}>Chương tiếp ${ic('arrowRight', 15)}</button>
      </div>` : '';

    el.innerHTML = `
      <div class="toolbar">
        <input type="text" id="thSearchInput" aria-label="Tìm kiếm lý thuyết" placeholder="Tìm nhanh khái niệm (VD: tràn giả, Node**, xoay AVL, Warshall, ổn định...)" value="${esc(ui.theorySearch)}" />
        <button class="btn btn-sm ${!ui.theoryShowAll ? 'btn-primary' : ''}" id="thModeOneBtn">${ic('bookOpen', 14)} Đọc từng chương</button>
        <button class="btn btn-sm ${ui.theoryShowAll ? 'btn-primary' : ''}" id="thModeAllBtn">${ic('layers', 14)} Hiện cả 9 chương</button>
      </div>
      <div class="split-layout">
        <nav class="item-list" aria-label="Mục lục 9 chương lý thuyết">${tocCards}</nav>
        <div>
          ${topicsToRender.length
            ? topicsToRender.map(t => renderChapterCard(t, TOPICS.findIndex(x => x.id === t.id))).join('') + navFooter
            : '<div class="card" style="text-align:center;padding:34px">Không tìm thấy nội dung khớp từ khóa.</div>'}
        </div>
      </div>
    `;

    const sInput = document.getElementById('thSearchInput');
    sInput.oninput = (e) => {
      ui.theorySearch = e.target.value;
      render();
      const s2 = document.getElementById('thSearchInput');
      if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
    };
    document.getElementById('thModeOneBtn').onclick = () => { ui.theoryShowAll = false; render(); };
    document.getElementById('thModeAllBtn').onclick = () => { ui.theoryShowAll = true; render(); };

    el.querySelectorAll('[data-th-select]').forEach(btn => {
      btn.onclick = () => {
        ui.theoryTopic = btn.dataset.thSelect;
        ui.theoryShowAll = false;
        ui.theorySearch = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      };
    });

    const prevB = document.getElementById('thPrevBtn');
    const nextB = document.getElementById('thNextBtn');
    if (prevB) prevB.onclick = () => { if (curIdx > 0) { ui.theoryTopic = TOPICS[curIdx - 1].id; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); } };
    if (nextB) nextB.onclick = () => { if (curIdx < TOPICS.length - 1) { ui.theoryTopic = TOPICS[curIdx + 1].id; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); } };

    el.querySelectorAll('[data-th-jump]').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.thJump;
        const topic = btn.dataset.topic;
        if (target === 'mcq') { ui.mcqFilter = { topic, source: 'all', status: 'all', search: '' }; ui.mcqIndex = 0; }
        if (target === 'essay') { ui.essayFilter = { topic, category: 'all', status: 'all' }; }
        if (target === 'code') { ui.codeFilter = { topic, status: 'all' }; }
        switchTab(target);
      };
    });
  }

  // ---------------- Navigation & Global Events ----------------
  function closeDrawer() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarScrim').classList.remove('open');
  }

  function openDrawer() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarScrim').classList.add('open');
  }

  function switchTab(tab) {
    ui.tab = tab;
    closeDrawer();
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  document.getElementById('openSidebarBtn').onclick = openDrawer;
  document.getElementById('closeSidebarBtn').onclick = closeDrawer;
  document.getElementById('sidebarScrim').onclick = closeDrawer;

  document.getElementById('themeToggleBtn').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  };

  document.getElementById('resetProgressBtn').onclick = () => {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ lịch sử làm bài, nháp và đánh dấu không?')) return;
    state = {
      theme: state.theme,
      mcqAnswers: {},
      bookmarks: {},
      essayStatus: {},
      essayNotes: {},
      codeStatus: {},
      codeDrafts: {}
    };
    ui.codeBlankInputs = {};
    ui.codeBlankChecked = {};
    saveState();
    showToast('Đã đặt lại toàn bộ tiến độ');
    render();
  };

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
    if (ui.tab !== 'mcq') return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    const list = getFilteredMcqs();
    const cur = list[ui.mcqIndex];
    if (!cur) return;

    if (e.key === 'ArrowRight' && ui.mcqIndex < list.length - 1) {
      ui.mcqIndex++; render();
    } else if (e.key === 'ArrowLeft' && ui.mcqIndex > 0) {
      ui.mcqIndex--; render();
    } else if (state.mcqAnswers[cur.id] === undefined) {
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      const k = e.key.toLowerCase();
      if (map[k] !== undefined && map[k] < cur.options.length) {
        state.mcqAnswers[cur.id] = map[k];
        saveState();
        render();
      }
    }
  });

  // Boot
  hydrateStaticIcons();
  applyTheme();
  render();
})();
