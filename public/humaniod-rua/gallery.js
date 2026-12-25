(function () {
  const catalogUrl = () => '/humaniod-rua/catalog.json?v=' + Math.floor(Date.now() / 60000);
  let activeVideo = null;

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function fmtSize(kb) {
    if (!kb || kb <= 0) return '';
    return kb >= 1024 ? (kb / 1024).toFixed(2) + ' MB' : Math.round(kb) + ' KB';
  }

  function mountVideo(box, mp4Url) {
    if (box.dataset.mounted === '1') return;
    box.dataset.mounted = '1';
    box.removeAttribute('role');
    box.removeAttribute('tabindex');
    box.removeAttribute('aria-label');
    const v = document.createElement('video');
    v.controls = true;
    v.playsInline = true;
    v.loop = true;
    v.autoplay = true;
    v.preload = 'none';
    v.src = mp4Url;
    v.addEventListener('play', () => {
      if (activeVideo && activeVideo !== v) activeVideo.pause();
      activeVideo = v;
    });
    box.innerHTML = '';
    box.appendChild(v);
    v.focus({ preventScroll: true });
    v.play().catch(() => {});
  }

  function makeCard(opts) {
    const el = document.createElement('article');
    el.className = 'card';
    const badgeCls = opts.badgeCls || 'pass';
    const sizeTxt = fmtSize(opts.sizeKb);
    const sizeTag = sizeTxt ? `<span class="tag">${esc(sizeTxt)}</span>` : '';
    const extraTag = opts.extraTag ? `<span class="tag">${esc(opts.extraTag)}</span>` : '';
    el.innerHTML = `
      <div class="meta">
        <span class="badge ${badgeCls}">${esc(opts.badge)}</span>
        <h3>${esc(opts.title)}</h3>
        ${extraTag}${sizeTag}
      </div>
      ${opts.desc ? `<p class="desc">${esc(opts.desc)}</p>` : ''}
      ${opts.submeta ? `<div class="submeta">${esc(opts.submeta)}</div>` : ''}
    `;
    if (opts.ready && opts.mp4) {
      const box = document.createElement('div');
      box.className = 'player-box';
      const posterHtml = opts.poster
        ? `<img class="poster" loading="lazy" src="${esc(opts.poster)}" alt="${esc(opts.title)}" />`
        : '';
      box.innerHTML = `
        ${posterHtml}
        <div class="play-overlay">
          <div class="play-btn"></div>
          <div class="play-hint">点击加载播放${sizeTxt ? ' · ' + esc(sizeTxt) : ''}</div>
        </div>
      `;
      box.setAttribute('role', 'button');
      box.setAttribute('aria-label', '播放 ' + opts.title);
      box.tabIndex = 0;
      box.addEventListener('click', () => mountVideo(box, opts.mp4), { once: true });
      box.addEventListener('keydown', (event) => {
        if (event.target === box && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          box.click();
        }
      });
      el.appendChild(box);
    } else {
      const ph = document.createElement('div');
      ph.className = 'placeholder-box';
      ph.innerHTML = `<strong>离线重放压缩排队中…</strong><span>${esc(opts.submeta || '即将自动补齐连续 25 FPS 双视角压缩视频')}</span>`;
      el.appendChild(ph);
    }
    return el;
  }

  function updateNavCounts(cat) {
    const tEl = document.getElementById('nav-teacher-cnt');
    if (tEl) tEl.textContent = `${cat.teacher_ready}/${cat.teacher_total}`;
    const sEl = document.getElementById('nav-student-cnt');
    if (sEl) sEl.textContent = `${cat.student.filter((x) => x.ready).length}`;
    const dEl = document.getElementById('nav-diag-cnt');
    if (dEl) dEl.textContent = `${cat.diagnosis.filter((x) => x.ready).length}`;
  }

  function renderEvalProgress(cat) {
    const section = document.getElementById('eval48-progress');
    const progress = cat.eval48_smooth;
    if (!section || !progress || section.dataset.updatedAt === progress.updated_at) return;
    section.dataset.updatedAt = progress.updated_at;
    const pct = (rate) => rate == null ? '—' : (100 * rate).toFixed(2) + '%';
    const score = (success, total, rate) => total ? `${success}/${total} (${pct(rate)})` : '—';
    const rows = [...progress.models, ...progress.legacy, ...progress.baselines].map((row) => {
      const t = row.total;
      const macro = row.suite_macro;
      return `<tr><th scope="row">${esc(row.label)}</th>
        <td>${t.n}/${row.planned}${row.subset ? '（定向重测）' : ''}</td><td>${row.rooms}</td>
        <td>${score(t.official_success, t.n, t.official_rate)}</td>
        <td>${score(t.relaxed_success, t.n, t.relaxed_rate)}</td>
        <td>${macro ? pct(macro.official_rate) + ' / ' + pct(macro.relaxed_rate) : '—'}</td>
        <td>${score(t.syntax_errors, t.tool_attempts, t.syntax_error_rate)}</td>
        <td>${t.mean_turns?.toFixed(2) ?? '—'}</td><td>${row.infra_errors}</td></tr>`;
    }).join('');
    const suites = progress.models.flatMap((model) =>
      Object.entries(model.suites).map(([suite, t]) => `<tr><th scope="row">${esc(model.label)}</th>
        <td>${esc(suite)}</td><td>${t.n}/6</td><td>${score(t.official_success, t.n, t.official_rate)}</td>
        <td>${score(t.relaxed_success, t.n, t.relaxed_rate)}</td><td>${score(t.syntax_errors, t.tool_attempts, t.syntax_error_rate)}</td></tr>`)
    ).join('');
    const updated = new Date(progress.updated_at).toLocaleString('zh-CN', {
      timeZone: 'Asia/Shanghai', hour12: false
    });
    section.className = 'results';
    section.innerHTML = `<h2 class="sec-title">Smooth 控制 · 90s/40轮 · ${progress.complete ? '完整成绩' : '滚动进度'}</h2>
      <p>北京时间 ${esc(updated)} 更新。eval48_smooth 每组 16 任务 × 3 seeds，计划覆盖 8 个 Suite、${progress.planned_rooms} 个未见房间。房间列为已完成回合实际覆盖数。</p>
      <div class="table-wrap"><table><thead><tr><th>权重 / 评测</th><th>完成 / 计划</th><th>房间</th>
        <th>Official</th><th>Relaxed</th><th>8 Suite 等权均值<br>Official / Relaxed</th>
        <th>工具语法错误</th><th>平均轮数</th><th>基础设施错误</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p>Official 按官方物理步预算判定。Relaxed 包含官方通过及仅在放宽时限后通过的回合。成功率以有效完成回合为分母。Legacy 快照使用旧控制、60 秒宽松时限和 32 轮上限。Smooth 同时更新了控制、预算和工具历史处理。v1 历史结果来自单种子 eval16，含未完成运行和定向重测子集。</p>
      <details><summary>按 Suite 查看 Smooth 成绩</summary>
        <div class="table-wrap"><table><thead><tr><th>权重</th><th>Suite</th><th>完成</th><th>Official</th><th>Relaxed</th><th>工具语法错误</th>
        </tr></thead><tbody>${suites}</tbody></table></div>
      </details>`;
  }

  function smoothFirst(entries) {
    return [...entries].sort((a, b) => Number(b.protocol === 'eval48_smooth') - Number(a.protocol === 'eval48_smooth'));
  }

  function renderBottlePairs(cat) {
    const section = document.getElementById('bottle-pairs');
    const pairs = cat.eval48_smooth?.bottle_pairs;
    if (!section || !pairs) return;
    const all = [...cat.student, ...cat.diagnosis];
    const outcome = (episode) => {
      if (!episode) return '待完成';
      if (episode.official_success) return '官方通过';
      if (episode.relaxed_success) return '仅宽松通过';
      return episode.end;
    };
    const outcomeDetail = (episode) => episode
      ? `${outcome(episode)} · ${episode.ticks}/${episode.max_steps_200hz} 物理步 · ${episode.turns} 轮`
      : outcome(episode);
    const rows = pairs.map((pair) => `<tr><th scope="row">v2-${esc(pair.variant)}</th>
      <td>${esc(pair.floorplan)} · ${esc(pair.seed)}</td>
      <td>${esc(outcomeDetail(pair.legacy))}</td><td>${esc(outcomeDetail(pair.smooth))}</td></tr>`).join('');
    section.innerHTML = `<h2 class="sec-title">B-7 地面抓瓶 · Legacy 与 Smooth</h2>
      <p>按权重、seed 和冻结初态配对。官方物理步上限相同，宽松时限与轮数上限随协议更新。</p>
      <div class="table-wrap"><table><thead><tr><th>权重</th><th>房间与 seed</th>
        <th>Legacy · 60s/32轮</th><th>Smooth · 90s/40轮</th></tr></thead><tbody>${rows}</tbody></table></div>
      <details><summary>查看配对回放</summary><div class="grid" id="bottle-pair-videos"></div></details>`;
    const grid = section.querySelector('#bottle-pair-videos');
    for (const pair of pairs) {
      for (const control of ['legacy', 'smooth']) {
        const prefix = control === 'legacy' ? 'native_v2' : 'smooth_v2';
        const entry = all.find((item) => item.mp4.endsWith(`/${prefix}_${pair.variant}_B-7_${pair.seed}.mp4`));
        if (!entry) continue;
        grid.appendChild(makeCard({
          badge: outcome(pair[control]), badgeCls: entry.orig_official_success ? 'pass' : entry.orig_success ? 'relaxed' : 'fail',
          title: `${control === 'legacy' ? 'Legacy' : 'Smooth'} v2-${pair.variant} · B-7 · seed ${pair.seed}`,
          desc: entry.desc, submeta: entry.meta, mp4: entry.mp4, poster: entry.poster, sizeKb: entry.size_kb, ready: entry.ready
        }));
      }
    }
  }

  function initOverview(cat) {
    const tr = document.getElementById('stat-teacher');
    if (tr) tr.textContent = `${cat.teacher_ready} / ${cat.teacher_total}`;
    const st = document.getElementById('stat-student');
    const ready = cat.student.filter((x) => x.ready);
    if (st) st.textContent = `${ready.length} 条`;
    const split = document.getElementById('stat-student-split');
    const relaxed = ready.filter((x) => x.badge === 'RELAXED PASS').length;
    if (split) split.textContent = `官方时限内 ${ready.length - relaxed} 条 · 仅宽松通过 ${relaxed} 条`;
    const dg = document.getElementById('stat-diag');
    if (dg) dg.textContent = `${cat.diagnosis.filter((x) => x.ready).length} 条`;

    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    grid.innerHTML = '';
    // Pick up to 4 representative highlights (student passes + teacher demos)
    const picks = [];
    for (const s of smoothFirst(cat.student)) {
      if (s.ready && picks.length < 2) {
        picks.push({
          badge: s.badge, badgeCls: s.badge === 'RELAXED PASS' ? 'relaxed' : 'pass', title: s.title, desc: s.desc,
          submeta: s.meta, mp4: s.mp4, poster: s.poster, sizeKb: s.size_kb, ready: s.ready,
          extraTag: s.group?.startsWith('native_v2_') ? s.group_label.replace('Native', 'Legacy') : s.group_label
        });
      }
    }
    for (const t of cat.teacher) {
      if (t.ready && picks.length < 4) {
        picks.push({
          badge: t.official ? 'OFFICIAL' : 'RELAXED',
          badgeCls: t.official ? 'pass' : 'relaxed',
          title: `Teacher Astra · ${t.id} ${t.task}`,
          desc: t.instruction,
          submeta: `${t.suite} · ${t.floorplan} · ${t.turns} turns · 采集步数 ${t.step}/${t.official_steps} · ${t.speed}`,
          mp4: t.mp4, poster: t.poster, sizeKb: t.size_kb, ready: t.ready,
          extraTag: t.suite
        });
      }
    }
    picks.forEach((p) => grid.appendChild(makeCard(p)));
  }

  function initTeacher(cat) {
    const tabsEl = document.getElementById('suite-tabs');
    const gridEl = document.getElementById('teacher-grid');
    const searchEl = document.getElementById('teacher-search');
    const statusEl = document.getElementById('teacher-status');
    const readyOnlyEl = document.getElementById('ready-only');
    if (!tabsEl || !gridEl) return;

    const breakdown = document.getElementById('teacher-breakdown');
    const official = cat.teacher.filter((t) => t.ready && t.official).length;
    if (breakdown) breakdown.textContent = `官方时限内通过 ${official} 条，仅宽松通过 ${cat.teacher_ready - official} 条。`;
    const hashSuite = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    const validSuites = cat.suites.map((s) => s.name);
    let currentSuite = validSuites.includes(hashSuite) ? hashSuite : cat.suites[0].name;

    function renderTabs() {
      tabsEl.innerHTML = '';
      cat.suites.forEach((s) => {
        const btn = document.createElement('button');
        btn.className = 'tab' + (currentSuite === s.name ? ' active' : '');
        btn.innerHTML = `${esc(s.name)} ${esc(s.zh)} <span class="cnt">${s.ready}/${s.total}</span>`;
        btn.addEventListener('click', () => {
          currentSuite = s.name;
          if (searchEl) searchEl.value = '';
          history.replaceState(null, '', '#' + encodeURIComponent(s.name));
          renderTabs();
          renderGrid();
        });
        tabsEl.appendChild(btn);
      });
    }

    function renderGrid() {
      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const onlyReady = readyOnlyEl ? readyOnlyEl.checked : false;
      let list = q
        ? cat.teacher.filter((t) =>
            t.id.toLowerCase().includes(q) ||
            t.task.toLowerCase().includes(q) ||
            t.instruction.toLowerCase().includes(q) ||
            t.suite.toLowerCase().includes(q)
          )
        : cat.teacher.filter((t) => t.suite === currentSuite);
      if (onlyReady) list = list.filter((t) => t.ready);

      const readyInList = list.filter((t) => t.ready).length;
      if (statusEl) {
        statusEl.textContent = q
          ? `跨全库搜索 "${q}"：命中 ${list.length} 个任务（已上线视频 ${readyInList} 个）`
          : `${currentSuite} 套件：共 ${list.length} 个教师成功任务，已压制上线 ${readyInList} 个（总进度 ${cat.teacher_ready}/${cat.teacher_total}）`;
      }
      gridEl.innerHTML = '';
      if (!list.length) {
        gridEl.innerHTML = '<div class="empty">当前筛选条件下暂无任务，试试清空搜索或切换其他 Suite。</div>';
        return;
      }
      list.forEach((t) => {
        gridEl.appendChild(makeCard({
          badge: t.ready ? (t.official ? 'OFFICIAL PASS' : 'RELAXED PASS') : '排队渲染中',
          badgeCls: t.ready ? (t.official ? 'pass' : 'relaxed') : 'pending',
          title: `${t.id} · ${t.task}`,
          desc: [t.instruction, t.note].filter(Boolean).join(' · '),
          submeta: `${t.floorplan} · seed ${t.seed} · ${t.turns} turns · 采集步数 ${t.step}/${t.official_steps} · ${t.speed} · 教师共成功 ${t.passed_count} 条`,
          mp4: t.mp4, poster: t.poster, sizeKb: t.size_kb, ready: t.ready,
          extraTag: t.suite
        }));
      });
    }

    if (searchEl) searchEl.addEventListener('input', renderGrid);
    if (readyOnlyEl) readyOnlyEl.addEventListener('change', renderGrid);
    renderTabs();
    renderGrid();
  }

  function initStudent(cat) {
    const tabsEl = document.getElementById('student-tabs');
    const gridEl = document.getElementById('student-grid');
    if (!tabsEl || !gridEl) return;

    const groups = [
      { key: 'all', label: '全部过关案例' },
      { key: 'smooth_v2_concise', label: 'Smooth v2-concise' },
      { key: 'smooth_v2_none', label: 'Smooth v2-none' },
      { key: 'smooth_v2_vqa', label: 'v2-none+VQA (Ep5)' },
      { key: 'native_v2_concise', label: 'Legacy v2-concise' },
      { key: 'native_v2_none', label: 'Legacy v2-none' },
      { key: 'repaired_v1_lento', label: 'Repaired v1-lento (CoT-Free)' },
      { key: 'repaired_v1_concise', label: 'Repaired v1-concise' },
      { key: 'raw_v1_concise', label: 'Raw v1-concise' },
    ];
    let cur = 'all';

    function render() {
      tabsEl.innerHTML = '';
      groups.forEach((g) => {
        const cnt = g.key === 'all'
          ? cat.student.filter((x) => x.ready).length
          : cat.student.filter((x) => x.group === g.key && x.ready).length;
        const btn = document.createElement('button');
        btn.className = 'tab' + (cur === g.key ? ' active' : '');
        btn.innerHTML = `${esc(g.label)} <span class="cnt">${cnt}</span>`;
        btn.addEventListener('click', () => { cur = g.key; render(); });
        tabsEl.appendChild(btn);
      });
      const list = cur === 'all' ? smoothFirst(cat.student) : cat.student.filter((x) => x.group === cur);
      gridEl.innerHTML = '';
      if (!list.length) {
        gridEl.innerHTML = '<p class="empty">这组暂时没有已上线的过关回放。</p>';
        return;
      }
      list.forEach((s) => {
        gridEl.appendChild(makeCard({
          badge: s.ready ? s.badge : '渲染中',
          badgeCls: s.ready ? (s.badge === 'RELAXED PASS' ? 'relaxed' : 'pass') : 'pending',
          title: s.title, desc: s.desc, submeta: s.meta,
          mp4: s.mp4, poster: s.poster, sizeKb: s.size_kb, ready: s.ready,
          extraTag: s.group?.startsWith('native_v2_') ? s.group_label.replace('Native', 'Legacy') : s.group_label
        }));
      });
    }
    render();
  }

  function initDiagnosis(cat) {
    const tabsEl = document.getElementById('diag-tabs');
    const gridEl = document.getElementById('diag-grid');
    if (!tabsEl || !gridEl) return;

    const cats = [
      { key: 'all', label: '全部诊断案例' },
      { key: 'smooth_v2_failure', label: 'Smooth 物理/策略失败' },
      { key: 'smooth_v2_vqa_failure', label: 'v2-none+VQA (Ep5) 失败' },
      { key: 'native_v2_failure', label: 'Legacy v2 物理/策略失败' },
      { key: 'format_bug', label: '① 工具调用中断' },
      { key: 'repaired_phys', label: '② 修后真实物理瓶颈' },
      { key: 'raw_phys', label: '③ 原始滑脱与桌沿卡死' },
    ];
    let cur = 'all';

    function render() {
      tabsEl.innerHTML = '';
      cats.forEach((c) => {
        const cnt = c.key === 'all'
          ? cat.diagnosis.length
          : cat.diagnosis.filter((x) => x.category === c.key).length;
        const btn = document.createElement('button');
        btn.className = 'tab' + (cur === c.key ? ' active' : '');
        btn.innerHTML = `${esc(c.label)} <span class="cnt">${cnt}</span>`;
        btn.addEventListener('click', () => { cur = c.key; render(); });
        tabsEl.appendChild(btn);
      });
      const list = cur === 'all' ? smoothFirst(cat.diagnosis) : cat.diagnosis.filter((x) => x.category === cur);
      gridEl.innerHTML = '';
      list.forEach((d) => {
        gridEl.appendChild(makeCard({
          badge: d.badge, badgeCls: 'fail', title: d.title, desc: d.desc, submeta: d.meta,
          mp4: d.mp4, poster: d.poster, sizeKb: d.size_kb, ready: d.ready,
          extraTag: d.category === 'native_v2_failure' ? d.category_label.replace('Native', 'Legacy') : d.category_label
        }));
      });
    }
    render();
  }

  function loadCatalog() {
    return fetch(catalogUrl()).then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  loadCatalog()
    .then((cat) => {
      updateNavCounts(cat);
      renderEvalProgress(cat);
      const page = document.body.dataset.page;
      if (page === 'overview') initOverview(cat);
      else if (page === 'teacher') initTeacher(cat);
      else if (page === 'student') initStudent(cat);
      else if (page === 'diagnosis') {
        renderBottlePairs(cat);
        initDiagnosis(cat);
      }
      if (document.getElementById('eval48-progress')) {
        setInterval(() => {
          if (!document.hidden) loadCatalog().then(renderEvalProgress).catch(console.error);
        }, 60000);
      }
    })
    .catch((err) => {
      console.error('Failed to load catalog.json:', err);
      const grid = document.querySelector('.grid');
      if (grid) grid.innerHTML = '<p class="empty">视频目录加载失败，请刷新页面重试。</p>';
    });
})();
