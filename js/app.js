// =========================================================
// Main Application Controller – Vườn Tri Thức Tiểu Học
// =========================================================

window.App = (function () {
  let currentGrade = 1;
  let currentMode = 'lessons'; // lessons | advanced | riddles | games | leaderboard
  let subjectFilter = 'all';
  let advancedFilter = 'all'; // all | toan | tiengviet
  let searchQuery = '';

  // Riddle Arena state
  let riddleScope = 'grade'; // 'grade' | 'all' | 'infinite'
  let riddleIdx = 0;
  let riddleStreak = 0;
  let riddleAnswered = false;
  let riddleShowHint = false;
  let infiniteRiddleCurrent = null;

  // Lesson Modal Quiz state
  let activeLesson = null;
  let activeQuestions = [];
  let quizIdx = 0;
  let quizCorrectCount = 0;
  let quizCombo = 0;
  let quizLifelines = 2; // 2 lượt trợ giúp 50:50 mỗi bài
  let quizAnswered = false;
  let lessonViewTab = 'practice'; // 'guide' | 'practice'
  let practiceInputMode = 'choice'; // 'choice' | 'typing'
  let quizShowHint = false;
  let quizShowFormulaDrawer = false;
  let examTimerInterval = null;
  let examTimeLeft = 0;

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== TOAST & CONFETTI ====================
  function toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(30px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff5e78', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#fde047'];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 110) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    step();
  }

  // ==================== LOGIN SCREEN ====================
  function renderQuickLogin() {
    const data = AppStorage.loadData();
    const list = document.getElementById('quick-login-list');
    // Show Admin + all created students so newly created accounts are easy to find
    const featured = data.users;
    list.innerHTML = featured.map(u => `
      <button type="button" class="quick-user-btn ${u.role === 'admin' ? 'is-admin' : ''}" data-uid="${u.id}">
        <span class="q-av">${esc(u.avatar)}</span>
        <span class="q-name">${esc(u.fullName)}</span>
        <span class="q-grade">${u.role === 'admin' ? '🔒 Admin' : esc(AppStorage.formatClassLabel(u))}</span>
      </button>
    `).join('');

    list.querySelectorAll('.quick-user-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = featured.find(x => x.id === btn.dataset.uid);
        if (!target) return;
        if (target.role === 'admin') {
          SoundFX.click();
          const uInp = document.getElementById('login-username');
          const pInp = document.getElementById('login-password');
          const errEl = document.getElementById('login-error');
          if (uInp) uInp.value = target.username;
          if (pInp) {
            pInp.value = '';
            pInp.focus();
          }
          if (errEl) {
            errEl.textContent = '🔒 Tài khoản Quản trị viên bắt buộc nhập mật khẩu để đăng nhập.';
            errEl.classList.remove('hidden');
          }
          toast('🔐 Vui lòng nhập mật khẩu Admin để đăng nhập.', 'warning');
          return;
        }
        const user = AppStorage.quickLogin(btn.dataset.uid);
        if (user) {
          SoundFX.correct();
          enterApp(user);
        }
      });
    });
  }

  function showLoginScreen() {
    closeLessonModal();
    if (window.MiniGames && MiniGames.close) MiniGames.close();
    document.getElementById('main-app').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('login-error').classList.add('hidden');
    renderQuickLogin();
  }

  function enterApp(user) {
    closeLessonModal();
    if (window.MiniGames && MiniGames.close) MiniGames.close();
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    currentGrade = user.grade || 1;
    currentMode = 'lessons';
    subjectFilter = 'all';
    advancedFilter = 'all';
    searchQuery = '';
    riddleShowHint = false;
    infiniteRiddleCurrent = null;
    // Restore THIS user's isolated riddle state
    const rs = user.riddleState || {};
    riddleIdx = Number(rs.idx) || 0;
    riddleStreak = Number(rs.streak) || 0;
    riddleScope = rs.scope || 'grade';
    refreshAll();
    toast(`Chào mừng ${user.fullName} (${AppStorage.formatClassLabel(user)})! 🎉`, 'success');
  }

  // ==================== HEADER & BANNER ====================
  function refreshHeaderStats() {
    const user = AppStorage.getCurrentUser();
    if (!user) return;
    document.getElementById('header-stars').textContent = user.stars || 0;
    document.getElementById('header-avatar').textContent = user.avatar || '👦';
    document.getElementById('header-name').textContent = user.fullName;
    document.getElementById('header-role').textContent = user.role === 'admin'
      ? 'Quản trị viên'
      : `Học sinh ${AppStorage.formatClassLabel(user)}`;

    const adminBtn = document.getElementById('btn-admin-panel');
    if (user.role === 'admin') adminBtn.classList.remove('hidden');
    else adminBtn.classList.add('hidden');

    updateGradeTabsState(user);
    updateBannerProgress(user);
  }

  function updateGradeTabsState(user) {
    document.querySelectorAll('.grade-tab').forEach(tab => {
      const g = Number(tab.dataset.grade);
      const locked = user.role !== 'admin' && !user.allowAllGrades && g !== Number(user.grade);
      tab.classList.toggle('active', g === currentGrade);
      tab.classList.toggle('locked', locked);
      tab.title = locked ? `Tài khoản của bé chỉ mở khóa Lớp ${user.grade}` : `Chuyển sang Lớp ${g}`;
    });
  }

  function updateBannerProgress(user) {
    const gradeInfo = window.CURRICULUM_DATA[currentGrade];
    const banner = document.getElementById('grade-banner');
    banner.className = `grade-banner theme-g${currentGrade}`;
    document.getElementById('banner-badge').textContent = gradeInfo.badge;
    document.getElementById('banner-title').textContent = gradeInfo.title;
    document.getElementById('banner-desc').textContent = gradeInfo.desc;

    const allLessons = AppStorage.getLessonsForGrade(currentGrade);
    const doneCount = allLessons.filter(l => (user.completedLessons || []).includes(l.id)).length;
    const pct = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;

    document.getElementById('progress-grade-num').textContent = currentGrade;
    document.getElementById('progress-percent').textContent = `${pct}%`;
    document.getElementById('progress-bar-fill').style.width = `${pct}%`;
    document.getElementById('progress-lessons-count').textContent = `${doneCount}/${allLessons.length} bài hoàn thành`;

    const gameTag = document.getElementById('progress-game-status');
    const unlocked = isGamesUnlocked(user);
    gameTag.textContent = unlocked ? '🎮 Đã mở khóa trò chơi' : '🔒 Học bài để mở trò chơi';
  }

  function isGamesUnlocked(user) {
    if (user.role === 'admin') return true;
    const st = AppStorage.loadData().settings;
    if (!st.requireLessonForGames) return true;
    return (user.completedLessons?.length || 0) >= (st.minLessonsToUnlockGames || 1);
  }

  function refreshAll() {
    const user = AppStorage.getCurrentUser();
    if (!user) {
      showLoginScreen();
      return;
    }
    // Enforce locked grade if admin changed permission
    if (user.role !== 'admin' && !user.allowAllGrades && currentGrade !== Number(user.grade)) {
      currentGrade = Number(user.grade);
    }

    document.querySelectorAll('.mode-tab, .mobile-nav-btn').forEach(t => {
      t.classList.toggle('active', t.dataset.mode === currentMode);
    });

    refreshHeaderStats();
    renderWorkspace();
  }

  // ==================== WORKSPACE ROUTER ====================
  function renderWorkspace() {
    const ws = document.getElementById('workspace');
    if (currentMode === 'lessons') renderLessonsView(ws, false);
    else if (currentMode === 'advanced') renderLessonsView(ws, true);
    else if (currentMode === 'infinite') renderInfiniteView(ws);
    else if (currentMode === 'riddles') renderRiddlesView(ws);
    else if (currentMode === 'games') renderGamesView(ws);
    else if (currentMode === 'leaderboard') renderLeaderboardView(ws);
  }

  // ---------------- VIEW 1 & 2: LESSONS & ADVANCED ----------------
  function renderLessonsView(ws, onlyAdvanced) {
    const user = AppStorage.getCurrentUser();
    const allGradeLessons = AppStorage.getLessonsForGrade(currentGrade);
    const modeLessons = allGradeLessons.filter(l => Boolean(l.isAdvanced) === Boolean(onlyAdvanced));

    const hasSpecialMath = allGradeLessons.some(l => l.topicGroup === 'special-math');

    const filtered = modeLessons.filter(l => {
      let matchSubj = true;
      if (onlyAdvanced) {
        if (advancedFilter === 'special') matchSubj = l.topicGroup === 'special-math';
        else if (advancedFilter === 'toan') matchSubj = l.subjectName.toLowerCase().includes('toán');
        else if (advancedFilter === 'tiengviet') matchSubj = l.subjectName.toLowerCase().includes('tiếng việt');
      } else {
        if (subjectFilter === 'de') {
          matchSubj = (l.source || '').toLowerCase().includes('đề') || (l.title || '').toLowerCase().includes('bộ đề');
        } else if (subjectFilter !== 'all') {
          matchSubj = l.subject === subjectFilter;
        }
      }
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q || l.title.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q) || l.subjectName.toLowerCase().includes(q) || (l.source || '').toLowerCase().includes(q);
      return matchSubj && matchSearch;
    });

    const subjectPillsHtml = onlyAdvanced
      ? `
        <div class="filter-pills">
          <button class="filter-pill ${advancedFilter === 'all' ? 'active' : ''}" data-adv="all">🏆 Tất cả nâng cao</button>
          ${hasSpecialMath ? `<button class="filter-pill ${advancedFilter === 'special' ? 'active' : ''}" data-adv="special">🎯 Tìm Số hạng • Tổng – Hiệu</button>` : ''}
          <button class="filter-pill ${advancedFilter === 'toan' ? 'active' : ''}" data-adv="toan">🧠 Toán Tư Duy</button>
          <button class="filter-pill ${advancedFilter === 'tiengviet' ? 'active' : ''}" data-adv="tiengviet">✍️ Tiếng Việt Nâng Cao</button>
        </div>
      `
      : `
        <div class="filter-pills">
          <button class="filter-pill ${subjectFilter === 'all' ? 'active' : ''}" data-subj="all">📚 Tất cả</button>
          <button class="filter-pill ${subjectFilter === 'toan' ? 'active' : ''}" data-subj="toan">🔢 Toán</button>
          <button class="filter-pill ${subjectFilter === 'tiengviet' ? 'active' : ''}" data-subj="tiengviet">✍️ Tiếng Việt</button>
          <button class="filter-pill ${subjectFilter === 'tienganh' ? 'active' : ''}" data-subj="tienganh">🇬🇧 Tiếng Anh</button>
          <button class="filter-pill ${subjectFilter === 'khoahoc' ? 'active' : ''}" data-subj="khoahoc">🌍 KH / LS-ĐL</button>
          <button class="filter-pill ${subjectFilter === 'daoduc' ? 'active' : ''}" data-subj="daoduc">❤️ Đạo đức</button>
          <button class="filter-pill ${subjectFilter === 'tinhoc' ? 'active' : ''}" data-subj="tinhoc">💻 Tin &amp; CN</button>
          <button class="filter-pill ${subjectFilter === 'nghethuat' ? 'active' : ''}" data-subj="nghethuat">🎨 Nghệ thuật</button>
          <button class="filter-pill ${subjectFilter === 'gdtc' ? 'active' : ''}" data-subj="gdtc">🏃 GDTC &amp; TN</button>
          <button class="filter-pill ${subjectFilter === 'de' ? 'active' : ''}" data-subj="de">📝 Bộ đề KNTT</button>
        </div>
      `;

    const specialBannerHtml = !onlyAdvanced && hasSpecialMath
      ? `
        <div class="special-promo-banner">
          <div class="special-promo-text">
            <span class="pill-tag" style="background:#fef3c7; color:#92400e;">✨ CHUYÊN ĐỀ HSG • HƯỚNG DẪN CHI TIẾT + BÀI TẬP VÔ HẠN</span>
            <h4>Bộ Chuyên Đề Toán Tư Duy Nâng Cao Lớp ${currentGrade} (Có Ví Dụ Mẫu &amp; Tự Điền Số)</h4>
            <p>Gồm quy tắc giải từng bước, bảng tra nhanh, ví dụ mẫu chi tiết và máy sinh đề mới không giới hạn cho từng tài khoản riêng biệt.</p>
          </div>
          <button type="button" id="btn-jump-special-math" class="btn btn-warning">🎯 Học &amp; Luyện ngay</button>
        </div>
      `
      : '';

    ws.innerHTML = `
      ${specialBannerHtml}
      <div class="section-toolbar">
        ${subjectPillsHtml}
        <div class="search-box">
          <input type="text" id="lesson-search-input" value="${esc(searchQuery)}" placeholder="Tìm bài học..." />
        </div>
      </div>

      ${filtered.length === 0
        ? `<div class="admin-card" style="text-align:center; padding:40px;">
            <div style="font-size:2.8rem; margin-bottom:8px;">🔎</div>
            <h3>Chưa tìm thấy bài học phù hợp</h3>
            <p style="color:var(--text-muted); margin-top:6px;">Thử đổi từ khóa tìm kiếm hoặc chọn môn học khác nhé!</p>
           </div>`
        : `<div class="cards-grid">
            ${filtered.map(l => {
              const isDone = (user.completedLessons || []).includes(l.id);
              const subjClass = `subj-${l.isAdvanced ? 'nangcao' : l.subject}`;
              const hasGuide = Boolean(l.guide);
              return `
                <article class="lesson-card ${isDone ? 'completed' : ''} ${l.isAdvanced ? 'is-advanced' : ''} ${hasGuide ? 'has-detailed-guide' : ''}">
                  <div class="card-top-row">
                    <span class="subject-badge ${subjClass}">${l.isAdvanced ? '🏆 ' : ''}${esc(l.subjectName)}</span>
                    <span class="source-tag">${esc(l.source)}</span>
                  </div>
                  <h3 class="card-title">${esc(l.title)}</h3>
                  <p class="card-desc">${esc(l.desc)}</p>
                  ${hasGuide ? `<div class="guide-feature-chips"><span>📘 Hướng dẫn từng bước</span><span>📝 ${l.guide.examples.length} ví dụ mẫu</span><span>⌨️ Trắc nghiệm / Tự điền</span></div>` : ''}
                  <div class="card-meta-row">
                    <span>⭐ +${l.stars} sao • ${Math.max(10, l.questions.length)} câu hỏi</span>
                    ${isDone ? '<span class="done-pill">✅ Đã hoàn thành</span>' : ''}
                  </div>
                  <button class="btn ${l.isAdvanced ? 'btn-warning' : 'btn-primary'} btn-block btn-open-lesson" data-lid="${l.id}">
                    ${isDone ? '🔁 Ôn tập &amp; Đổi đề mới' : (hasGuide ? '📘 Xem hướng dẫn &amp; Làm bài' : (l.isAdvanced ? '🚀 Thử thách ngay' : '📖 Học &amp; Chơi ngay'))}
                  </button>
                </article>
              `;
            }).join('')}
           </div>`
      }
    `;

    const jumpBtn = ws.querySelector('#btn-jump-special-math');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        SoundFX.click();
        currentMode = 'advanced';
        advancedFilter = 'special';
        refreshAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    ws.querySelectorAll('[data-subj]').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        subjectFilter = btn.dataset.subj;
        renderLessonsView(ws, onlyAdvanced);
      });
    });

    ws.querySelectorAll('[data-adv]').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        advancedFilter = btn.dataset.adv;
        renderLessonsView(ws, onlyAdvanced);
      });
    });

    const searchInput = ws.querySelector('#lesson-search-input');
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderLessonsView(ws, onlyAdvanced);
      // Keep focus at end
      const inp = document.getElementById('lesson-search-input');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    ws.querySelectorAll('.btn-open-lesson').forEach(btn => {
      btn.addEventListener('click', () => {
        const lesson = allGradeLessons.find(x => x.id === btn.dataset.lid);
        if (lesson) openLessonModal(lesson);
      });
    });
  }

  // ---------------- LESSON MODAL (THEORY + QUIZ + EXAM TIMER) ----------------
  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function formatTimeMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startExamTimer(seconds) {
    stopExamTimer();
    examTimeLeft = seconds;
    examTimerInterval = setInterval(() => {
      examTimeLeft--;
      const el = document.getElementById('exam-timer-badge');
      if (el) {
        el.textContent = `⏱️ ${formatTimeMMSS(Math.max(0, examTimeLeft))}`;
        if (examTimeLeft <= 60) el.classList.add('urgent');
      }
      if (examTimeLeft <= 0) {
        stopExamTimer();
        toast('⏰ Đã hết thời gian làm bài thi thử!', 'warning');
        if (activeLesson) {
          quizIdx = activeQuestions.length;
          renderLessonStep();
        }
      }
    }, 1000);
  }

  function openLessonModal(lesson, forceFresh = false) {
    SoundFX.click();
    stopExamTimer();
    activeLesson = lesson;
    activeQuestions = window.QuestionExpander
      ? QuestionExpander.getExpandedQuestions(lesson, 10, forceFresh)
      : lesson.questions;
    quizIdx = 0;
    quizCorrectCount = 0;
    quizCombo = 0;
    quizLifelines = 2;
    quizAnswered = false;
    quizShowHint = false;
    quizShowFormulaDrawer = false;
    lessonViewTab = (lesson.guide && !forceFresh && !lesson.timeLimitSeconds) ? 'guide' : 'practice';
    practiceInputMode = 'choice';

    document.getElementById('modal-lesson-tag').textContent = lesson.isGenerated
      ? lesson.subjectName
      : `${lesson.subjectName} • Lớp ${lesson.grade}${lesson.isAdvanced ? ' • Nâng Cao' : ''}`;
    document.getElementById('modal-lesson-title').textContent = lesson.title;
    document.getElementById('lesson-modal').classList.remove('hidden');
    if (lesson.timeLimitSeconds) startExamTimer(lesson.timeLimitSeconds);
    renderLessonStep();
    const modalBody = document.getElementById('modal-lesson-body');
    if (modalBody) modalBody.scrollTop = 0;
  }

  function closeLessonModal() {
    stopExamTimer();
    document.getElementById('lesson-modal').classList.add('hidden');
    activeLesson = null;
  }

  function renderDetailedGuideHtml(l) {
    const g = l.guide;
    const rulesHtml = g && g.rules && g.rules.length
      ? `
        <div class="guide-section">
          <h4 class="guide-section-title">📌 Quy tắc &amp; Phương pháp giải</h4>
          <div class="guide-rules-grid">
            ${g.rules.map(r => `
              <div class="guide-rule-card">
                <span class="guide-rule-badge">${esc(r.badge)}</span>
                <h5>${esc(r.title)}</h5>
                <p>${esc(r.body)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    const cheatSheetHtml = g && g.cheatSheet
      ? `
        <div class="guide-section">
          <h4 class="guide-section-title">${esc(g.cheatSheet.title)}</h4>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>${g.cheatSheet.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${g.cheatSheet.rows.map(row => `
                  <tr>${row.map((cell, ci) => `<td class="${ci === 1 ? 'guide-cell-highlight' : ''}">${esc(cell)}</td>`).join('')}</tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `
      : '';

    const examplesHtml = g && g.examples && g.examples.length
      ? `
        <div class="guide-section">
          <h4 class="guide-section-title">📝 Ví dụ mẫu giải chi tiết từng bước</h4>
          <div class="guide-examples-list">
            ${g.examples.map(ex => `
              <article class="guide-example-card">
                <div class="guide-ex-label">${esc(ex.label)}</div>
                <div class="guide-ex-problem"><strong>Đề bài:</strong> ${esc(ex.problem)}</div>
                <div class="guide-ex-solution">
                  <div class="guide-ex-sol-title">Bài giải:</div>
                  <ul class="guide-steps-list">
                    ${ex.steps.map(st => `<li>${esc(st)}</li>`).join('')}
                  </ul>
                  <div class="guide-ex-answer">✅ Đáp số: <strong>${esc(ex.answer)}</strong></div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      `
      : '';

    return `
      <div class="detailed-guide-wrap">
        ${g && g.summary ? `<div class="guide-summary-callout">🎯 ${esc(g.summary)}</div>` : ''}

        <div class="theory-box">
          <h4>📘 Kiến thức trọng tâm (${esc(l.source)})</h4>
          <ul class="theory-points">
            ${(l.theory || []).map(pt => `<li>${esc(pt)}</li>`).join('')}
          </ul>
          ${l.tip ? `<div class="theory-tip">${esc(l.tip)}</div>` : ''}
        </div>

        ${rulesHtml}
        ${cheatSheetHtml}
        ${examplesHtml}

        <div class="guide-cta-bar">
          <button type="button" id="btn-start-practice-from-guide" class="btn btn-primary btn-lg btn-block">
            ✏️ Đã hiểu rồi! Bắt đầu làm bài tập (${activeQuestions.length} câu) ➡️
          </button>
        </div>
      </div>
    `;
  }

  function renderSolutionFeedbackHtml(q, isCorrect, comboText, userTypedText = '') {
    const hasSteps = Array.isArray(q.steps) && q.steps.length > 0;
    const stepItems = hasSteps ? q.steps : [];
    const regularSteps = stepItems.filter(s => !s.startsWith('Đáp số:'));
    const answerLine = stepItems.find(s => s.startsWith('Đáp số:'));

    const headerTitle = isCorrect
      ? `🎉 Chính xác!${comboText}`
      : `😅 Chưa đúng rồi!${userTypedText ? ` (Bé nhập: ${esc(userTypedText)})` : ''}`;

    if (hasSteps) {
      return `
        <div class="explain-box detailed-explain ${isCorrect ? 'correct' : 'wrong'}">
          <div class="explain-header"><strong>${headerTitle}</strong></div>
          <div class="explain-sol-label">📝 Bài giải chi tiết:</div>
          <ul class="explain-steps-list">
            ${regularSteps.map(st => `<li>${esc(st)}</li>`).join('')}
          </ul>
          ${answerLine ? `<div class="explain-answer-pill">✅ ${esc(answerLine)}</div>` : ''}
        </div>
      `;
    }

    return `
      <div class="explain-box ${isCorrect ? 'correct' : 'wrong'}">
        <strong>${headerTitle}</strong> ${esc(q.explain)}
      </div>
    `;
  }

  function renderLessonStep() {
    const body = document.getElementById('modal-lesson-body');
    const l = activeLesson;
    if (!l) return;

    const hasGuideTab = Boolean(l.guide) || ((l.theory || []).length > 0 && !l.timeLimitSeconds);
    const modalTabsHtml = hasGuideTab && quizIdx < activeQuestions.length
      ? `
        <div class="lesson-modal-tabs">
          <button type="button" class="lesson-modal-tab ${lessonViewTab === 'guide' ? 'active' : ''}" data-ltab="guide">
            📘 Hướng dẫn chi tiết
          </button>
          <button type="button" class="lesson-modal-tab ${lessonViewTab === 'practice' ? 'active' : ''}" data-ltab="practice">
            ✏️ Làm bài tập (${Math.min(quizIdx + 1, activeQuestions.length)}/${activeQuestions.length})
          </button>
        </div>
      `
      : '';

    // Finished all questions
    if (quizIdx >= activeQuestions.length) {
      stopExamTimer();
      const user = AppStorage.getCurrentUser();
      const totalDone = activeQuestions.length || 1;
      const passed = l.isEndless ? quizCorrectCount > 0 : quizCorrectCount >= Math.ceil(totalDone / 2);
      const score10 = Math.round((quizCorrectCount / totalDone) * 100) / 10;
      let rewardHtml = '';
      if (user) {
        if (l.isEndless) {
          AppStorage.recordPracticeResult(user.id, quizIdx, quizCorrectCount, score10, 0, true);
          SoundFX.win();
          if (quizCorrectCount >= 5) launchConfetti();
          refreshHeaderStats();
          renderWorkspace();
          rewardHtml = `<p style="font-size:1.05rem; font-weight:800; color:#15803d; margin:10px 0;">♾️ Thành tích Marathon của riêng ${esc(user.fullName)} đã được lưu!</p>`;
        } else {
          AppStorage.recordPracticeResult(user.id, totalDone, quizCorrectCount, score10, 0, Boolean(l.isGenerated));
          if (passed) {
            const res = AppStorage.completeLesson(user.id, l.id, l.stars);
            SoundFX.win();
            launchConfetti();
            refreshHeaderStats();
            renderWorkspace();
            rewardHtml = res.isFirstTime
              ? `<p style="font-size:1.1rem; font-weight:800; color:#15803d; margin:10px 0;">🎁 Bé nhận được +${l.stars} Sao thưởng!</p>`
              : `<p style="font-size:1rem; font-weight:700; color:#4f46e5; margin:10px 0;">⭐ Bé ôn tập rất chăm chỉ! (+${Math.max(2, Math.floor(l.stars / 4))} Sao)</p>`;
          }
        }
      }

      const gradeLabel = score10 >= 9 ? '🏆 Xuất sắc' : score10 >= 7.5 ? '🌟 Giỏi' : score10 >= 5 ? '👍 Khá' : '💪 Cần cố gắng thêm';

      body.innerHTML = `
        <div class="lesson-result-box">
          <div class="big-emoji">${passed ? '🏆' : '💪'}</div>
          <h3>${l.isEndless ? 'Hoàn thành chặng Marathon Vô Hạn!' : (passed ? 'Hoàn thành xuất sắc!' : 'Cố gắng thêm chút nữa nhé!')}</h3>
          <p style="margin-top:8px; font-size:1.05rem;">
            Bé trả lời đúng <strong>${quizCorrectCount} / ${totalDone}</strong> câu hỏi • Điểm: <strong>${score10}/10</strong> (${gradeLabel})
          </p>
          ${rewardHtml}
          <div class="result-actions-row">
            ${l.isEndless
              ? `<button id="btn-new-endless" class="btn btn-warning">♾️ Chơi tiếp chặng mới</button>`
              : l.isGenerated
                ? `<button id="btn-new-gen-pack" class="btn btn-warning">🔄 Tạo bộ đề mới hoàn toàn</button>`
                : `<button id="btn-retry-lesson" class="btn btn-warning">🔄 Đổi 10 câu luyện tập mới</button>`
            }
            ${l.guide ? `<button id="btn-review-guide" class="btn btn-outline">📘 Xem lại hướng dẫn</button>` : ''}
            <button id="btn-go-games" class="btn btn-success">🎮 Giải trí với Trò chơi</button>
            <button id="btn-done-lesson" class="btn btn-primary">✅ Quay lại danh sách</button>
          </div>
        </div>
      `;

      const newEndlessBtn = body.querySelector('#btn-new-endless');
      if (newEndlessBtn) {
        newEndlessBtn.addEventListener('click', () => {
          SoundFX.click();
          startEndlessMarathon(l.endlessTopic || 'all');
        });
      }
      const newGenBtn = body.querySelector('#btn-new-gen-pack');
      if (newGenBtn) {
        newGenBtn.addEventListener('click', () => {
          SoundFX.click();
          startGeneratedPractice(l.packType);
        });
      }
      const retryBtn = body.querySelector('#btn-retry-lesson');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          openLessonModal(l, true);
        });
      }
      const reviewGuideBtn = body.querySelector('#btn-review-guide');
      if (reviewGuideBtn) {
        reviewGuideBtn.addEventListener('click', () => {
          SoundFX.click();
          quizIdx = 0;
          quizCorrectCount = 0;
          quizCombo = 0;
          quizAnswered = false;
          lessonViewTab = 'guide';
          renderLessonStep();
          body.scrollTop = 0;
        });
      }
      body.querySelector('#btn-go-games').addEventListener('click', () => {
        closeLessonModal();
        currentMode = 'games';
        refreshAll();
      });
      body.querySelector('#btn-done-lesson').addEventListener('click', closeLessonModal);
      return;
    }

    // TAB 1: DETAILED GUIDE VIEW
    if (lessonViewTab === 'guide' && hasGuideTab) {
      body.innerHTML = `
        ${modalTabsHtml}
        ${renderDetailedGuideHtml(l)}
      `;
      body.querySelectorAll('[data-ltab]').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.click();
          lessonViewTab = btn.dataset.ltab;
          renderLessonStep();
          body.scrollTop = 0;
        });
      });
      const startBtn = body.querySelector('#btn-start-practice-from-guide');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          SoundFX.click();
          lessonViewTab = 'practice';
          renderLessonStep();
          body.scrollTop = 0;
        });
      }
      return;
    }

    // TAB 2: INTERACTIVE PRACTICE VIEW
    const q = activeQuestions[quizIdx];
    const letters = ['A', 'B', 'C', 'D'];
    const canTypeAnswer = typeof q.answerNumber === 'number' && !Number.isNaN(q.answerNumber);
    const activeInputMode = canTypeAnswer ? practiceInputMode : 'choice';

    const quickFormulaHtml = quizShowFormulaDrawer
      ? `
        <div class="quick-formula-drawer">
          <div class="quick-formula-head">
            <strong>📖 Quy tắc nhanh</strong>
            <button type="button" id="btn-close-formula" class="btn-link-sm">Ẩn bớt ▲</button>
          </div>
          <ul class="theory-points" style="font-size:0.9rem;">
            ${(l.theory || []).map(pt => `<li>${esc(pt)}</li>`).join('')}
          </ul>
          ${l.tip ? `<div class="theory-tip" style="margin-top:8px;">${esc(l.tip)}</div>` : ''}
        </div>
      `
      : '';

    const practiceInteractionHtml = activeInputMode === 'typing'
      ? `
        <div class="typing-answer-box">
          <label for="typing-answer-input" class="typing-label">✏️ Nhập đáp số của bé:</label>
          <div class="typing-input-row">
            <input
              type="text"
              id="typing-answer-input"
              class="typing-answer-input"
              inputmode="numeric"
              pattern="[0-9]*"
              autocomplete="off"
              placeholder="Nhập số..."
            />
            ${q.unit ? `<span class="typing-unit-tag">${esc(q.unit)}</span>` : ''}
            <button type="button" id="btn-submit-typing" class="btn btn-primary typing-submit-btn">✅ Kiểm tra</button>
          </div>
          <div class="numpad-grid" aria-label="Bàn phím số nhanh">
            ${['1','2','3','4','5','6','7','8','9','⌫','0','Xóa'].map(k => `
              <button type="button" class="numpad-btn ${k === '⌫' || k === 'Xóa' ? 'numpad-fn' : ''}" data-numkey="${k}">${k}</button>
            `).join('')}
          </div>
        </div>
      `
      : `
        <div class="quiz-options">
          ${q.opts.map((opt, idx) => `
            <button class="quiz-opt-btn" data-idx="${idx}">
              <span class="opt-letter">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join('')}
        </div>
      `;

    body.innerHTML = `
      ${modalTabsHtml}
      ${quizIdx === 0 && !l.guide && (l.theory || []).length > 0 ? `
        <div class="theory-box">
          <h4>📘 Kiến thức trọng tâm (${esc(l.source)})</h4>
          <ul class="theory-points">
            ${l.theory.map(pt => `<li>${esc(pt)}</li>`).join('')}
          </ul>
          ${l.tip ? `<div class="theory-tip">${esc(l.tip)}</div>` : ''}
        </div>
      ` : ''}

      <div class="lesson-quiz-header" style="flex-wrap:wrap; gap:8px;">
        <span>${l.isEndless ? '♾️ Marathon Không Giới Hạn' : (l.timeLimitSeconds ? '📝 Thi thử bấm giờ' : '🎯 Vừa học vừa chơi')}</span>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          ${quizCombo >= 2 ? `<span class="pill-tag" style="background:#fef3c7; color:#b45309;">🔥 Combo x${quizCombo}</span>` : ''}
          ${l.timeLimitSeconds ? `<span id="exam-timer-badge" class="exam-timer-badge ${examTimeLeft <= 60 ? 'urgent' : ''}">⏱️ ${formatTimeMMSS(Math.max(0, examTimeLeft))}</span>` : ''}
          ${l.isEndless
            ? `<span>Câu #${quizIdx + 1} • ✅ Đúng ${quizCorrectCount}</span><button type="button" id="btn-stop-endless" class="btn btn-outline btn-sm">🏁 Dừng &amp; Lưu</button>`
            : `<span>Câu ${quizIdx + 1} / ${activeQuestions.length}</span>`
          }
        </div>
      </div>

      ${!l.isEndless ? `
        <div class="quiz-progress-toolbar">
          <div class="progress-bar-track" style="flex:1; background:#e2e8f0; margin-bottom:0; height:8px;">
            <div class="progress-bar-fill" style="width:${Math.round((quizIdx / activeQuestions.length) * 100)}%; background:linear-gradient(90deg,#6366f1,#ec4899);"></div>
          </div>
        </div>
      ` : ''}

      <div class="practice-tools-row">
        ${canTypeAnswer ? `
          <div class="input-mode-switch" role="group" aria-label="Chế độ trả lời">
            <button type="button" class="mode-switch-btn ${activeInputMode === 'choice' ? 'active' : ''}" data-imode="choice">🔘 Trắc nghiệm</button>
            <button type="button" class="mode-switch-btn ${activeInputMode === 'typing' ? 'active' : ''}" data-imode="typing">⌨️ Tự điền số</button>
          </div>
        ` : '<div></div>'}

        <div class="practice-helper-btns">
          ${q.hint ? `<button type="button" id="btn-quiz-hint" class="btn btn-outline btn-sm" ${quizShowHint ? 'disabled' : ''}>💡 Gợi ý</button>` : ''}
          ${(l.theory || []).length > 0 ? `<button type="button" id="btn-toggle-formula" class="btn btn-outline btn-sm">📖 ${quizShowFormulaDrawer ? 'Ẩn quy tắc' : 'Quy tắc'}</button>` : ''}
          ${activeInputMode === 'choice' ? `<button type="button" id="btn-lifeline-5050" class="btn btn-outline btn-sm" ${quizLifelines <= 0 ? 'disabled' : ''} title="Loại bỏ 2 đáp án sai">🎯 50:50 (${quizLifelines})</button>` : ''}
        </div>
      </div>

      ${quickFormulaHtml}

      <div class="quiz-question-text">${esc(q.q)}</div>

      ${quizShowHint && q.hint ? `<div class="riddle-hint-box">💡 <strong>Gợi ý từng bước:</strong> ${esc(q.hint)}</div>` : ''}

      ${practiceInteractionHtml}
      <div id="lesson-quiz-feedback"></div>
    `;

    // Tab switcher handler
    body.querySelectorAll('[data-ltab]').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        lessonViewTab = btn.dataset.ltab;
        renderLessonStep();
        body.scrollTop = 0;
      });
    });

    // Mode switch (Choice vs Typing)
    body.querySelectorAll('[data-imode]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        SoundFX.click();
        practiceInputMode = btn.dataset.imode;
        renderLessonStep();
      });
    });

    // Hint button
    const btnHint = body.querySelector('#btn-quiz-hint');
    if (btnHint) {
      btnHint.addEventListener('click', () => {
        SoundFX.click();
        quizShowHint = true;
        renderLessonStep();
      });
    }

    // Formula drawer toggle
    const btnFormula = body.querySelector('#btn-toggle-formula');
    if (btnFormula) {
      btnFormula.addEventListener('click', () => {
        SoundFX.click();
        quizShowFormulaDrawer = !quizShowFormulaDrawer;
        renderLessonStep();
      });
    }
    const btnCloseFormula = body.querySelector('#btn-close-formula');
    if (btnCloseFormula) {
      btnCloseFormula.addEventListener('click', () => {
        SoundFX.click();
        quizShowFormulaDrawer = false;
        renderLessonStep();
      });
    }

    const btnStopEndless = body.querySelector('#btn-stop-endless');
    if (btnStopEndless) {
      btnStopEndless.addEventListener('click', () => {
        SoundFX.click();
        if (quizIdx === 0 && !quizAnswered) {
          closeLessonModal();
          return;
        }
        activeQuestions = activeQuestions.slice(0, quizAnswered ? quizIdx + 1 : quizIdx);
        quizIdx = activeQuestions.length;
        renderLessonStep();
      });
    }

    function finalizeQuestionAnswer(isCorrect, userTypedText = '') {
      quizAnswered = true;
      const btn5050El = body.querySelector('#btn-lifeline-5050');
      if (btn5050El) btn5050El.disabled = true;
      const btnHintEl = body.querySelector('#btn-quiz-hint');
      if (btnHintEl) btnHintEl.disabled = true;
      body.querySelectorAll('[data-imode]').forEach(b => (b.disabled = true));

      let comboText = '';
      if (isCorrect) {
        quizCorrectCount++;
        quizCombo++;
        SoundFX.correct();
        if (l.isEndless && quizCorrectCount % 5 === 0) {
          const u = AppStorage.getCurrentUser();
          if (u) {
            AppStorage.recordPracticeResult(u.id, 0, 0, 0, 5, false);
            refreshHeaderStats();
            toast(`🎁 Cột mốc ${quizCorrectCount} câu đúng Marathon! +5 ⭐`, 'success');
          }
          launchConfetti();
        }
        if (quizCombo >= 3) {
          comboText = ` 🔥 Chuỗi ${quizCombo} câu đúng liên tiếp!`;
          if (quizCombo % 3 === 0) launchConfetti();
        }
      } else {
        quizCombo = 0;
        SoundFX.wrong();
      }

      const fb = body.querySelector('#lesson-quiz-feedback');
      fb.innerHTML = `
        ${renderSolutionFeedbackHtml(q, isCorrect, comboText, userTypedText)}
        <div class="next-q-bar">
          <button id="btn-next-q" class="btn btn-primary btn-lg">
            ${l.isEndless ? 'Sinh câu tiếp theo ♾️➡️' : (quizIdx + 1 < activeQuestions.length ? 'Câu tiếp theo ➡️' : 'Xem kết quả 🏆')}
          </button>
        </div>
      `;
      fb.querySelector('#btn-next-q').addEventListener('click', () => {
        SoundFX.click();
        if (l.isEndless) {
          const nextQ = PracticeGenerator.generateOneQuestion(l.grade, l.endlessTopic || 'all');
          activeQuestions.push(nextQ);
        }
        quizIdx++;
        quizShowHint = false;
        renderLessonStep();
        body.scrollTop = 0;
      });
      // Smoothly scroll feedback into view on small phone screens
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // 50:50 Lifeline handler
    const btn5050 = body.querySelector('#btn-lifeline-5050');
    if (btn5050) {
      btn5050.addEventListener('click', () => {
        if (quizAnswered || quizLifelines <= 0) return;
        quizLifelines--;
        btn5050.disabled = true;
        btn5050.textContent = `🎯 50:50 (${quizLifelines})`;
        SoundFX.pop();
        const wrongIndices = q.opts.map((_, i) => i).filter(i => i !== q.ans);
        const toHide = PracticeGenerator.shuffle(wrongIndices).slice(0, 2);
        toHide.forEach(idx => {
          const optBtn = body.querySelector(`.quiz-opt-btn[data-idx="${idx}"]`);
          if (optBtn) {
            optBtn.disabled = true;
            optBtn.style.opacity = '0.28';
            optBtn.style.textDecoration = 'line-through';
          }
        });
      });
    }

    quizAnswered = false;

    if (activeInputMode === 'typing') {
      const inp = body.querySelector('#typing-answer-input');
      const submitBtn = body.querySelector('#btn-submit-typing');

      function checkTyped() {
        if (quizAnswered) return;
        const raw = (inp.value || '').trim();
        if (!raw) {
          toast('Bé hãy nhập đáp số trước khi bấm Kiểm tra nhé!', 'warning');
          inp.focus();
          return;
        }
        const parsed = Number(raw.replace(/\s+/g, ''));
        const isCorrect = !Number.isNaN(parsed) && parsed === q.answerNumber;
        inp.disabled = true;
        submitBtn.disabled = true;
        body.querySelectorAll('.numpad-btn').forEach(b => (b.disabled = true));
        inp.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        finalizeQuestionAnswer(isCorrect, raw);
      }

      submitBtn.addEventListener('click', checkTyped);
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkTyped();
        }
      });
      body.querySelectorAll('.numpad-btn').forEach(kbtn => {
        kbtn.addEventListener('click', () => {
          if (quizAnswered) return;
          SoundFX.pop();
          const key = kbtn.dataset.numkey;
          if (key === '⌫') inp.value = inp.value.slice(0, -1);
          else if (key === 'Xóa') inp.value = '';
          else if (inp.value.length < 6) inp.value += key;
        });
      });
      // Focus on desktop (avoid forcing virtual keyboard open on touch devices)
      if (window.innerWidth > 768) setTimeout(() => inp.focus(), 60);
    } else {
      body.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (quizAnswered) return;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.ans;
          body.querySelectorAll('.quiz-opt-btn').forEach((b, i) => {
            b.disabled = true;
            if (i === q.ans) b.classList.add('correct');
            else if (i === chosen && !isCorrect) b.classList.add('wrong');
          });
          finalizeQuestionAnswer(isCorrect);
        });
      });
    }
  }

  // ---------------- VIEW 2.5: INFINITE PRACTICE & MOCK EXAM ----------------
  function buildVietnamesePool(grade, count = 10) {
    const dynamicTV = window.MultiSubjectRandom
      ? MultiSubjectRandom.generateVietnameseQuestions(grade, count)
      : [];
    const extra = window.TV_BANK?.[grade] || [];
    const fromLessons = AppStorage.getLessonsForGrade(grade)
      .filter(l => l.subject === 'tiengviet' || l.subjectName.toLowerCase().includes('tiếng việt'))
      .flatMap(l => l.questions || []);
    const merged = PracticeGenerator.shuffle([...dynamicTV, ...extra, ...fromLessons]);
    const unique = [];
    const seen = new Set();
    for (const q of merged) {
      if (unique.length >= count) break;
      if (!seen.has(q.q)) {
        seen.add(q.q);
        unique.push(window.MultiSubjectRandom ? MultiSubjectRandom.shuffleOptions(q) : q);
      }
    }
    return unique;
  }

  function buildSubjectPool(grade, subjects, count = 10) {
    const fromGrade = AppStorage.getLessonsForGrade(grade)
      .filter(l => subjects.includes(l.subject))
      .flatMap(l => l.questions || []);
    let pool = [...fromGrade];
    if (pool.length < count) {
      // Pull related elementary questions from neighboring grades if needed
      [1, 2, 3, 4, 5].forEach(g => {
        if (g === grade) return;
        const more = AppStorage.getLessonsForGrade(g)
          .filter(l => subjects.includes(l.subject))
          .flatMap(l => l.questions || []);
        pool.push(...more);
      });
    }
    return PracticeGenerator.shuffle(pool).slice(0, Math.min(count, pool.length));
  }

  function buildMixedExam(grade, total = 15) {
    const mathSgk = PracticeGenerator.generateMathSet(grade, 'sgk', 5);
    const mathAdv = PracticeGenerator.generateMathSet(grade, 'adv', 3);
    const tvQs = buildVietnamesePool(grade, 3);
    const otherQs = buildSubjectPool(grade, ['tienganh', 'khoahoc', 'daoduc', 'tinhoc', 'nghethuat', 'gdtc'], total - 11);
    return PracticeGenerator.shuffle([...mathSgk, ...mathAdv, ...tvQs, ...otherQs]);
  }

  function startEndlessMarathon(topic = 'all') {
    const topicLabels = {
      all: '🌈 Tổng hợp Mọi Môn',
      'math-adv': '🧠 Toán Tư Duy Nâng Cao',
      'math-sgk': '🔢 Toán SGK KNTT',
      tv: '✍️ Tiếng Việt',
      english: '🇬🇧 Tiếng Anh Global'
    };
    const firstQ = PracticeGenerator.generateOneQuestion(currentGrade, topic);
    const endlessLesson = {
      id: `endless-${topic}-g${currentGrade}-${Date.now()}`,
      grade: currentGrade,
      subject: topic === 'math-adv' ? 'nangcao' : 'toan',
      subjectName: `♾️ Luyện Vô Hạn • Lớp ${currentGrade}`,
      source: 'Marathon Vô Hạn',
      isAdvanced: topic === 'math-adv',
      isGenerated: true,
      isEndless: true,
      endlessTopic: topic,
      timeLimitSeconds: 0,
      title: `♾️ Luyện Tập Vô Hạn: ${topicLabels[topic] || 'Tổng hợp'} (Lớp ${currentGrade})`,
      desc: 'Sinh câu hỏi mới liên tục không bao giờ hết! Cứ mỗi 5 câu đúng tặng ngay +5 Sao thưởng.',
      stars: 5,
      theory: [
        'Chế độ Marathon Không Giới Hạn: mỗi lần bấm "Sinh câu tiếp theo" sẽ tạo ra 1 câu hỏi hoàn toàn mới.',
        'Cứ đúng mỗi 5 câu, bé được thưởng ngay +5 ⭐ vào tài khoản riêng của mình!',
        'Bé có thể bấm "🏁 Dừng & Lưu" bất cứ lúc nào để xem điểm và lưu thành tích.'
      ],
      tip: '💡 Có thể đổi sang chế độ "⌨️ Tự điền số" ở các câu Toán để rèn tính nhẩm siêu đỉnh!',
      questions: [firstQ]
    };
    openLessonModal(endlessLesson);
  }

  function startGeneratedPractice(packType) {
    let title = '';
    let tag = '';
    let questions = [];
    let stars = 25;
    let timeLimitSeconds = 0;

    if (packType === 'special-math') {
      title = `🎯 Chuyên đề HSG Nâng Cao Vô Hạn (Lớp ${currentGrade})`;
      tag = `Toán Tư Duy Chuyên Đề • Lớp ${currentGrade}`;
      if (window.SpecialMathGenerators) {
        const gradeKeys = {
          1: ['g1-thanh-phan-thay-doi', 'g1-xep-hang-them-bot', 'g1-quy-luat-bieu-tuong'],
          2: ['g2-so-hang-tong', 'g2-thay-doi-tong', 'g2-hieu-so-bi-tru', 'g2-cau-tao-so', 'g2-tinh-nhanh-tim-x', 'g2-tuoi-thoi-gian-trong-cay'],
          3: ['g3-thay-doi-tong-hieu-tich', 'g3-tinh-nguoc-rut-ve-don-vi', 'g3-hinh-hoc-chu-vi-dien-tich'],
          4: ['g4-tong-hieu-tong-ti-an', 'g4-day-so-gauss-tbc'],
          5: ['g5-chuyen-dong-gia-thiet-tam', 'g5-ti-so-phan-tram-hinh-hoc']
        };
        const keys = gradeKeys[currentGrade] || gradeKeys[2];
        const seen = new Set();
        let guard = 0;
        while (questions.length < 10 && guard < 120) {
          guard++;
          const k = keys[guard % keys.length];
          const fn = SpecialMathGenerators[k];
          if (!fn) continue;
          const item = fn();
          if (!seen.has(item.q)) {
            seen.add(item.q);
            questions.push(item);
          }
        }
      } else {
        questions = PracticeGenerator.generateMathSet(currentGrade, 'adv', 10);
      }
      stars = 35;
      timeLimitSeconds = 0;
    } else if (packType === 'math-sgk') {
      title = `🔢 Thi Thử Toán KNTT Lớp ${currentGrade} (Đề mới)`;
      tag = `Thi thử Toán • Lớp ${currentGrade}`;
      questions = PracticeGenerator.generateMathSet(currentGrade, 'sgk', 10);
      stars = 25;
      timeLimitSeconds = 15 * 60;
    } else if (packType === 'math-adv') {
      title = `🧠 Thi Thử HSG Toán Tư Duy Lớp ${currentGrade}`;
      tag = `Thi thử HSG • Lớp ${currentGrade}`;
      questions = PracticeGenerator.generateMathSet(currentGrade, 'adv', 10);
      stars = 35;
      timeLimitSeconds = 20 * 60;
    } else if (packType === 'tv-mix') {
      title = `✍️ Thi Thử Tiếng Việt & Nâng Cao Lớp ${currentGrade}`;
      tag = `Thi thử Tiếng Việt • Lớp ${currentGrade}`;
      questions = buildVietnamesePool(currentGrade, 10);
      stars = 25;
      timeLimitSeconds = 15 * 60;
    } else if (packType === 'english-mix') {
      title = `🇬🇧 Thi Thử Tiếng Anh Global Success Lớp ${currentGrade}`;
      tag = `Thi thử Tiếng Anh • Lớp ${currentGrade}`;
      questions = window.MultiSubjectRandom
        ? MultiSubjectRandom.generateEnglishQuestions(currentGrade, 10)
        : buildSubjectPool(currentGrade, ['tienganh'], 10);
      stars = 25;
      timeLimitSeconds = 15 * 60;
    } else if (packType === 'skills-mix') {
      title = `🌟 Thi Thử Đạo đức – Tin học – Nghệ thuật – Kỹ năng Lớp ${currentGrade}`;
      tag = `Thi thử Toàn diện • Lớp ${currentGrade}`;
      questions = buildSubjectPool(currentGrade, ['daoduc', 'tinhoc', 'nghethuat', 'gdtc', 'khoahoc'], 10);
      stars = 25;
      timeLimitSeconds = 15 * 60;
    } else {
      title = `📝 Đề Thi Thử Tổng Hợp 15 Câu Lớp ${currentGrade} (Tất cả môn)`;
      tag = `Thi thử Tổng hợp • Lớp ${currentGrade}`;
      questions = buildMixedExam(currentGrade, 15);
      stars = 45;
      timeLimitSeconds = 20 * 60;
    }

    const generatedLesson = {
      id: `gen-${packType}-g${currentGrade}-${Date.now()}`,
      grade: currentGrade,
      subject: packType === 'math-adv' ? 'nangcao' : 'toan',
      subjectName: tag,
      source: 'Đề thi thử vô hạn KNTT',
      isAdvanced: packType === 'math-adv',
      isGenerated: true,
      packType,
      timeLimitSeconds,
      title,
      desc: 'Đề thi thử được sinh mới tự động với đồng hồ bấm giờ và chấm điểm thang 10!',
      stars,
      theory: [
        packType === 'special-math'
          ? 'Bộ đề chuyên sâu gồm 10 câu hỏi mới tinh về Tìm thành phần chưa biết, Cấu tạo số & Sự thay đổi Tổng – Hiệu (có Gợi ý & Bài giải chi tiết từng bước).'
          : `Đề thi gồm ${questions.length} câu hỏi chuẩn Lớp ${currentGrade} • Thời gian: ${Math.round(timeLimitSeconds / 60)} phút.`,
        'Bấm "Tạo bộ đề mới hoàn toàn" sau khi nộp bài để luyện tiếp không giới hạn!'
      ],
      tip: '💡 Bình tĩnh đọc kỹ đề bài, kiểm tra lại phép tính trước khi bấm chọn đáp án nhé!',
      questions
    };

    openLessonModal(generatedLesson);
  }

  function renderInfiniteView(ws) {
    ws.innerHTML = `
      <div class="marathon-hero-card">
        <div class="marathon-hero-head">
          <div>
            <span class="pill-tag" style="background:#fef08a; color:#854d0e;">♾️ LÀM MÃI KHÔNG HẾT CÂU</span>
            <h3>Marathon Luyện Tập Vô Hạn • Lớp ${currentGrade}</h3>
            <p>Tự động sinh câu hỏi mới liên tục không giới hạn số câu! Cứ mỗi <strong>5 câu đúng</strong> tặng ngay <strong>+5 ⭐</strong> vào tài khoản riêng của bé.</p>
          </div>
        </div>
        <div class="marathon-topic-btns">
          <button class="btn btn-primary btn-start-endless" data-etopic="all">🌈 Marathon Tổng Hợp</button>
          <button class="btn btn-warning btn-start-endless" data-etopic="math-adv">🧠 Marathon Toán Tư Duy</button>
          <button class="btn btn-success btn-start-endless" data-etopic="math-sgk">🔢 Marathon Toán SGK</button>
          <button class="btn btn-outline btn-start-endless" data-etopic="tv">✍️ Marathon Tiếng Việt</button>
          <button class="btn btn-outline btn-start-endless" data-etopic="english">🇬🇧 Marathon Tiếng Anh</button>
        </div>
      </div>

      <div class="games-grid">
        <div class="game-card" style="border-color:#fbbf24; background:linear-gradient(180deg,#fff 70%,#fef3c7 100%);">
          <div class="game-icon-box" style="background:#fde68a;">🎯</div>
          <h3>Bộ Chuyên Đề HSG Nâng Cao Lớp ${currentGrade}</h3>
          <p>Sinh 10 câu hỏi chuyên sâu đúng chương trình Lớp ${currentGrade} (có Gợi ý, Bài giải chi tiết từng bước &amp; Tự điền số không giới hạn lượt)!</p>
          <div class="card-meta-row"><span>📝 Giải từng bước • ⭐ +35 sao</span></div>
          <button class="btn btn-warning btn-block btn-start-gen" data-pack="special-math">🎯 Luyện ngay 10 câu mới</button>
        </div>

        <div class="game-card" style="border-color:#86efac; background:linear-gradient(180deg,#fff 75%,#f0fdf4 100%);">
          <div class="game-icon-box" style="background:#dcfce7;">📝</div>
          <h3>Thi Thử Tổng Hợp (15 câu)</h3>
          <p>Trộn đủ Toán SGK + Toán Tư Duy + Tiếng Việt + Tiếng Anh + Khoa học/Đạo đức/Tin học. Bấm giờ 20 phút, chấm thang 10!</p>
          <div class="card-meta-row"><span>⏱️ 20 phút • ⭐ +45 sao</span></div>
          <button class="btn btn-success btn-block btn-start-gen" data-pack="mock-exam">🏆 Thi Thử Tổng Hợp</button>
        </div>

        <div class="game-card">
          <div class="game-icon-box" style="background:#dbeafe;">🔢</div>
          <h3>Thi Thử Toán KNTT (Vô hạn)</h3>
          <p>Tự động sinh 10 bài toán số liệu mới tinh bám sát SGK Kết nối tri thức Lớp ${currentGrade} mỗi lần bấm.</p>
          <div class="card-meta-row"><span>⏱️ 15 phút • ⭐ +25 sao</span></div>
          <button class="btn btn-primary btn-block btn-start-gen" data-pack="math-sgk">⚡ Tạo đề Toán mới</button>
        </div>

        <div class="game-card" style="border-color:#fde68a; background:linear-gradient(180deg,#fff 75%,#fffbeb 100%);">
          <div class="game-icon-box" style="background:#fef3c7;">🧠</div>
          <h3>Thi Thử HSG Toán Tư Duy</h3>
          <p>Tự động sinh 10 bài Toán tư duy logic, dãy số, tính ngược, Tổng–Tỉ, Gà–Chó, hình học nâng cao Lớp ${currentGrade}.</p>
          <div class="card-meta-row"><span>⏱️ 20 phút • ⭐ +35 sao</span></div>
          <button class="btn btn-warning btn-block btn-start-gen" data-pack="math-adv">🚀 Tạo đề HSG mới</button>
        </div>

        <div class="game-card">
          <div class="game-icon-box" style="background:#fce7f3;">✍️</div>
          <h3>Thi Thử Tiếng Việt &amp; Nâng Cao</h3>
          <p>Trộn ngẫu nhiên 10 câu chính tả, từ loại, từ ghép/láy, thành ngữ, biện pháp tu từ và câu ghép Lớp ${currentGrade}.</p>
          <div class="card-meta-row"><span>⏱️ 15 phút • ⭐ +25 sao</span></div>
          <button class="btn btn-primary btn-block btn-start-gen" data-pack="tv-mix">✨ Tạo đề Tiếng Việt</button>
        </div>

        <div class="game-card">
          <div class="game-icon-box" style="background:#ede9fe;">🇬🇧</div>
          <h3>Thi Thử Tiếng Anh Global</h3>
          <p>Trộn ngẫu nhiên 10 câu từ vựng, mẫu câu giao tiếp và ngữ pháp Tiếng Anh chuẩn sách Global Success.</p>
          <div class="card-meta-row"><span>⏱️ 15 phút • ⭐ +25 sao</span></div>
          <button class="btn btn-primary btn-block btn-start-gen" data-pack="english-mix">🇬🇧 Tạo đề Tiếng Anh</button>
        </div>

        <div class="game-card">
          <div class="game-icon-box" style="background:#ffedd5;">🌟</div>
          <h3>Thi Thử Đạo đức – Tin – Kỹ năng</h3>
          <p>Trộn 10 câu tổng hợp Khoa học, Lịch sử – Địa lý, Đạo đức, Tin học &amp; Công nghệ, Âm nhạc – Mỹ thuật, GDTC.</p>
          <div class="card-meta-row"><span>⏱️ 15 phút • ⭐ +25 sao</span></div>
          <button class="btn btn-primary btn-block btn-start-gen" data-pack="skills-mix">🌟 Tạo đề Toàn diện</button>
        </div>
      </div>
    `;

    ws.querySelectorAll('.btn-start-endless').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        startEndlessMarathon(btn.dataset.etopic);
      });
    });

    ws.querySelectorAll('.btn-start-gen').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        startGeneratedPractice(btn.dataset.pack);
      });
    });
  }

  // ---------------- VIEW 3: RIDDLES ARENA ----------------
  function renderRiddlesView(ws) {
    const user = AppStorage.getCurrentUser();
    const isInfMode = riddleScope === 'infinite' && window.InfiniteRiddleGenerator;
    let riddles = [];
    let r = null;

    if (isInfMode) {
      if (!infiniteRiddleCurrent || Number(infiniteRiddleCurrent.grade) !== Number(currentGrade)) {
        infiniteRiddleCurrent = window.InfiniteRiddleGenerator.generateOne(currentGrade);
      }
      r = infiniteRiddleCurrent;
    } else {
      riddles = riddleScope === 'grade'
        ? AppStorage.getRiddlesForGrade(currentGrade)
        : AppStorage.getAllRiddles();
      if (riddles.length === 0) {
        ws.innerHTML = `<div class="admin-card" style="text-align:center;">Chưa có câu đố cho lớp này.</div>`;
        return;
      }
      if (riddleIdx >= riddles.length) riddleIdx = 0;
      r = riddles[riddleIdx];
    }

    const solvedCount = (user.solvedRiddles || []).length;
    const letters = ['A', 'B', 'C', 'D'];

    ws.innerHTML = `
      <div class="riddle-arena">
        <div class="riddle-stats-bar">
          <div class="filter-pills">
            <button class="filter-pill ${riddleScope === 'grade' ? 'active' : ''}" data-rscope="grade">🎯 Đố vui Lớp ${currentGrade}</button>
            <button class="filter-pill ${riddleScope === 'all' ? 'active' : ''}" data-rscope="all">🌈 Tổng hợp (${AppStorage.getAllRiddles().length} câu)</button>
            <button class="filter-pill ${riddleScope === 'infinite' ? 'active' : ''}" data-rscope="infinite">⚡ Đố Vui Vô Hạn</button>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <span class="stat-chip" id="riddle-streak-chip">🔥 Chuỗi đúng: ${riddleStreak}</span>
            <span class="stat-chip" id="riddle-solved-chip">✅ Đã giải: ${solvedCount} câu</span>
          </div>
        </div>

        <div class="riddle-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span class="riddle-category">${esc(r.category)} • Lớp ${r.grade}</span>
            <span style="font-weight:800; color:var(--text-muted); font-size:0.88rem;">
              ${isInfMode ? '♾️ Câu sinh mới vô hạn' : `Câu ${riddleIdx + 1} / ${riddles.length}`}
            </span>
          </div>
          <div class="riddle-question">${esc(r.q)}</div>

          ${riddleShowHint ? `<div class="riddle-hint-box">💡 Gợi ý: ${esc(r.hint)}</div>` : ''}

          <div class="quiz-options">
            ${r.opts.map((opt, idx) => `
              <button class="quiz-opt-btn" data-ridx="${idx}">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join('')}
          </div>

          <div id="riddle-feedback"></div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px; flex-wrap:wrap; gap:10px;">
            <button id="btn-riddle-hint" class="btn btn-outline btn-sm" ${riddleShowHint ? 'disabled' : ''}>💡 Xem gợi ý</button>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${!isInfMode ? `<button id="btn-riddle-random" class="btn btn-outline btn-sm">🔀 Ngẫu nhiên</button><button id="btn-riddle-prev" class="btn btn-outline btn-sm">⬅️ Trước</button>` : ''}
              <button id="btn-riddle-next" class="btn btn-primary btn-sm">${isInfMode ? '⚡ Sinh câu đố mới ➡️' : 'Câu tiếp theo ➡️'}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    riddleAnswered = false;

    ws.querySelectorAll('[data-rscope]').forEach(btn => {
      btn.addEventListener('click', () => {
        riddleScope = btn.dataset.rscope;
        riddleIdx = 0;
        riddleShowHint = false;
        infiniteRiddleCurrent = null;
        AppStorage.saveRiddleState(user.id, { scope: riddleScope, idx: riddleIdx, streak: riddleStreak });
        renderRiddlesView(ws);
      });
    });

    ws.querySelector('#btn-riddle-hint').addEventListener('click', () => {
      SoundFX.click();
      riddleShowHint = true;
      renderRiddlesView(ws);
    });

    const rndBtn = ws.querySelector('#btn-riddle-random');
    if (rndBtn) {
      rndBtn.addEventListener('click', () => {
        SoundFX.click();
        riddleIdx = Math.floor(Math.random() * riddles.length);
        riddleShowHint = false;
        AppStorage.saveRiddleState(user.id, { idx: riddleIdx });
        renderRiddlesView(ws);
      });
    }

    const prevBtn = ws.querySelector('#btn-riddle-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        SoundFX.click();
        riddleIdx = (riddleIdx - 1 + riddles.length) % riddles.length;
        riddleShowHint = false;
        AppStorage.saveRiddleState(user.id, { idx: riddleIdx });
        renderRiddlesView(ws);
      });
    }

    ws.querySelector('#btn-riddle-next').addEventListener('click', () => {
      SoundFX.click();
      if (isInfMode) {
        infiniteRiddleCurrent = window.InfiniteRiddleGenerator.generateOne(currentGrade);
      } else {
        riddleIdx = (riddleIdx + 1) % riddles.length;
        AppStorage.saveRiddleState(user.id, { idx: riddleIdx });
      }
      riddleShowHint = false;
      renderRiddlesView(ws);
    });

    ws.querySelectorAll('[data-ridx]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (riddleAnswered) return;
        riddleAnswered = true;
        const chosen = Number(btn.dataset.ridx);
        const isCorrect = chosen === r.ans;

        ws.querySelectorAll('[data-ridx]').forEach((b, i) => {
          b.disabled = true;
          if (i === r.ans) b.classList.add('correct');
          else if (i === chosen && !isCorrect) b.classList.add('wrong');
        });

        const fb = ws.querySelector('#riddle-feedback');
        const streakChip = ws.querySelector('#riddle-streak-chip');
        const solvedChip = ws.querySelector('#riddle-solved-chip');
        if (isCorrect) {
          riddleStreak++;
          SoundFX.correct();
          const res = AppStorage.solveRiddle(user.id, r.id, 5);
          AppStorage.saveRiddleState(user.id, { streak: riddleStreak, idx: riddleIdx, scope: riddleScope });
          refreshHeaderStats();
          if (streakChip) streakChip.textContent = `🔥 Chuỗi đúng: ${riddleStreak}`;
          if (solvedChip && res && res.user) solvedChip.textContent = `✅ Đã giải: ${res.user.solvedRiddles.length} câu`;
          if (riddleStreak % 3 === 0) launchConfetti();
          fb.innerHTML = `
            <div class="explain-box correct">
              <strong>🎉 Siêu thông minh! (${res.isFirst ? '+5 ⭐' : '+1 ⭐'})</strong> ${esc(r.explain)}
            </div>
          `;
        } else {
          riddleStreak = 0;
          AppStorage.saveRiddleState(user.id, { streak: 0, idx: riddleIdx, scope: riddleScope });
          if (streakChip) streakChip.textContent = `🔥 Chuỗi đúng: 0`;
          SoundFX.wrong();
          fb.innerHTML = `
            <div class="explain-box wrong">
              <strong>😅 Tiếc quá!</strong> ${esc(r.explain)}
            </div>
          `;
        }
      });
    });
  }

  // ---------------- VIEW 4: GAMES HUB ----------------
  function renderGamesView(ws) {
    const user = AppStorage.getCurrentUser();
    const unlocked = isGamesUnlocked(user);
    const st = AppStorage.loadData().settings;
    const hs = user.highScores || {};

    const games = [
      {
        id: 'balloon',
        icon: '🎈',
        bg: '#ffe4e6',
        tag: `Chuẩn Lớp ${currentGrade}`,
        title: 'Bắn Bóng Phép Tính',
        desc: `Bấm thật nhanh quả bóng mang đáp án đúng theo trình độ Toán Lớp ${currentGrade} trong 45 giây để tạo Combo khủng!`,
        best: hs.balloon || 0
      },
      {
        id: 'rocket',
        icon: '🚀',
        bg: '#e0f2fe',
        tag: `Chuẩn Lớp ${currentGrade}`,
        title: 'Đua Tên Lửa Vũ Trụ',
        desc: `Lái tên lửa 3 làn bay qua đúng cổng phép tính Lớp ${currentGrade} (hỗ trợ cảm ứng, nút làn và phím mũi tên)!`,
        best: hs.rocket || 0
      },
      {
        id: 'wordmatch',
        icon: '🎯',
        bg: '#ede9fe',
        tag: `Chuẩn Lớp ${currentGrade}`,
        title: 'Ghép Từ Siêu Tốc',
        desc: `Thử thách 60 giây ghép cặp từ vựng Tiếng Anh – Việt Lớp ${currentGrade} hoặc Từ Đồng Nghĩa / Trái Nghĩa!`,
        best: hs.wordmatch || 0
      },
      {
        id: 'sliding',
        icon: '🧩',
        bg: '#fef9c3',
        tag: 'Tư duy Logic',
        title: 'Xếp Hình Trượt 3×3',
        desc: 'Trò chơi trượt ô kinh điển với 3 chủ đề Số 1–8, Thú cưng & Vũ trụ — rèn trí thông minh không gian!',
        best: hs.sliding || 0
      },
      {
        id: 'memory',
        icon: '🃏',
        bg: '#e0e7ff',
        tag: `Chuẩn Lớp ${currentGrade}`,
        title: 'Lật Thẻ Trí Nhớ',
        desc: `Rèn trí nhớ siêu phàm với 3 chủ đề: Động vật, Ghép Tiếng Anh và Ghép Phép tính theo Lớp ${currentGrade}!`,
        best: hs.memory || 0
      },
      {
        id: 'catcher',
        icon: '⭐',
        bg: '#fef3c7',
        tag: 'Phản xạ nhanh',
        title: 'Hứng Sao Vũ Trụ',
        desc: 'Điều khiển giỏ hứng thật nhiều Ngôi sao và Vương miện rơi từ bầu trời, khéo léo né Bom!',
        best: hs.catcher || 0
      },
      {
        id: 'mole',
        icon: '🐹',
        bg: '#dcfce7',
        tag: 'Phản xạ nhanh',
        title: 'Đập Chuột Nhanh Tay',
        desc: 'Thử tài phản xạ nhanh trong 30 giây: chạm chuột và ngôi sao vàng, tránh chạm bom!',
        best: hs.mole || 0
      },
      {
        id: 'snake',
        icon: '🐍',
        bg: '#fce7f3',
        tag: 'Kinh điển',
        title: 'Rắn Săn Táo Cổ Điển',
        desc: 'Điều khiển chú rắn đáng yêu ăn thật nhiều táo đỏ chín mọng (hỗ trợ cả bàn phím & nút bấm điện thoại).',
        best: hs.snake || 0
      }
    ];

    ws.innerHTML = `
      ${!unlocked ? `
        <div class="games-lock-banner">
          <div>
            <strong>🔒 Góc giải trí đang tạm khóa!</strong>
            <p style="font-size:0.9rem; color:#92400e; margin-top:4px;">
              Bé hãy hoàn thành ít nhất <strong>${st.minLessonsToUnlockGames} bài học</strong> để mở khóa tất cả 8 trò chơi nhé!
              (Hiện tại: ${user.completedLessons?.length || 0}/${st.minLessonsToUnlockGames} bài)
            </p>
          </div>
          <button id="btn-back-study" class="btn btn-warning">📖 Đi học ngay</button>
        </div>
      ` : `
        <div class="games-lock-banner" style="background:linear-gradient(135deg,#ecfdf5,#d1fae5); border-color:#34d399;">
          <div>
            <strong>🎉 Kho 8 Trò Chơi Giải Trí &amp; Tư Duy Lớp ${currentGrade}!</strong>
            <p style="font-size:0.9rem; color:#065f46; margin-top:2px;">Kỷ lục điểm cao và Sao thưởng được lưu riêng cho tài khoản <strong>${esc(user.fullName)}</strong>!</p>
          </div>
        </div>
      `}

      <div class="games-grid">
        ${games.map(g => `
          <div class="game-card">
            <div class="card-top-row">
              <div class="game-icon-box" style="background:${g.bg};">${g.icon}</div>
              <span class="source-tag">${esc(g.tag)}</span>
            </div>
            <h3>${g.title}</h3>
            <p>${g.desc}</p>
            <div class="card-meta-row">
              <span>🏆 Kỷ lục của bé: <strong>${g.best}</strong> điểm</span>
            </div>
            <button class="btn btn-success btn-block btn-play-game" data-gid="${g.id}" ${!unlocked ? 'disabled' : ''}>
              ${unlocked ? '🎮 Chơi ngay' : '🔒 Hoàn thành bài học để mở'}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    const backBtn = ws.querySelector('#btn-back-study');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        currentMode = 'lessons';
        refreshAll();
      });
    }

    ws.querySelectorAll('.btn-play-game').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        MiniGames.openGame(btn.dataset.gid, currentGrade);
      });
    });
  }

  // ---------------- VIEW 5: LEADERBOARD ----------------
  function renderLeaderboardView(ws) {
    const me = AppStorage.getCurrentUser();
    const students = AppStorage.loadData().users
      .filter(u => u.role === 'student')
      .sort((a, b) => (b.stars || 0) - (a.stars || 0));

    const gradeStudents = students.filter(u => Number(u.grade) === currentGrade);

    function renderRows(list) {
      if (list.length === 0) {
        return `<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted);">Chưa có học sinh nào trong lớp này. Admin có thể tạo thêm tài khoản!</td></tr>`;
      }
      return list.map((u, idx) => `
        <tr class="${u.id === me.id ? 'is-me' : ''}">
          <td><span class="rank-badge ${idx < 3 ? 'rank-' + (idx + 1) : ''}">${idx + 1}</span></td>
          <td>${esc(u.avatar)} <strong>${esc(u.fullName)}</strong> ${u.id === me.id ? '<span class="pill-tag">Bạn</span>' : ''}</td>
          <td>${esc(AppStorage.formatClassLabel(u))}</td>
          <td>${u.completedLessons?.length || 0} bài • ${u.solvedRiddles?.length || 0} đố vui</td>
          <td><strong style="color:#d97706;">⭐ ${u.stars || 0}</strong></td>
        </tr>
      `).join('');
    }

    ws.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr; gap:20px;">
        <div class="leaderboard-card">
          <h3>🌟 Bảng Vàng Lớp ${currentGrade}</h3>
          <table class="lb-table">
            <thead>
              <tr><th>Hạng</th><th>Học sinh</th><th>Lớp</th><th>Thành tích</th><th>Tổng Sao</th></tr>
            </thead>
            <tbody>${renderRows(gradeStudents)}</tbody>
          </table>
        </div>

        <div class="leaderboard-card">
          <h3>🏆 Bảng Xếp Hạng Toàn Trường (Lớp 1 – Lớp 5)</h3>
          <table class="lb-table">
            <thead>
              <tr><th>Hạng</th><th>Học sinh</th><th>Lớp</th><th>Thành tích</th><th>Tổng Sao</th></tr>
            </thead>
            <tbody>${renderRows(students)}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==================== INIT ====================
  function init() {
    AdminPanel.init();
    MiniGames.init();

    // Login form
    document.getElementById('login-form').addEventListener('submit', e => {
      e.preventDefault();
      const u = document.getElementById('login-username').value;
      const p = document.getElementById('login-password').value;
      const errEl = document.getElementById('login-error');
      const user = AppStorage.login(u, p);
      if (!user) {
        SoundFX.wrong();
        errEl.textContent = '❌ Sai tên đăng nhập hoặc mật khẩu! Vui lòng kiểm tra lại.';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');
      SoundFX.correct();
      enterApp(user);
    });

    // Grade tabs
    document.querySelectorAll('.grade-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const user = AppStorage.getCurrentUser();
        const g = Number(tab.dataset.grade);
        if (user.role !== 'admin' && !user.allowAllGrades && g !== Number(user.grade)) {
          SoundFX.wrong();
          toast(`🔒 Tài khoản của bé được Admin phân riêng cho Lớp ${user.grade}!`, 'warning');
          return;
        }
        SoundFX.click();
        currentGrade = g;
        subjectFilter = 'all';
        advancedFilter = 'all';
        riddleIdx = 0;
        riddleShowHint = false;
        refreshAll();
      });
    });

    // Mode tabs (desktop + mobile bottom nav)
    document.querySelectorAll('.mode-tab, .mobile-nav-btn').forEach(tab => {
      tab.addEventListener('click', () => {
        SoundFX.click();
        currentMode = tab.dataset.mode;
        refreshAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Sound toggle
    document.getElementById('btn-sound-toggle').addEventListener('click', e => {
      const on = SoundFX.toggle();
      e.target.textContent = on ? '🔊' : '🔇';
      toast(on ? 'Đã bật âm thanh vui nhộn 🔊' : 'Đã tắt âm thanh 🔇', 'info');
    });

    // Admin panel button
    document.getElementById('btn-admin-panel').addEventListener('click', () => {
      SoundFX.click();
      AdminPanel.open();
    });

    // Logout
    document.getElementById('btn-logout').addEventListener('click', () => {
      SoundFX.click();
      AppStorage.logout();
      document.getElementById('login-username').value = '';
      document.getElementById('login-password').value = '';
      showLoginScreen();
      toast('Đã đăng xuất tài khoản.', 'info');
    });

    // Lesson modal close
    document.getElementById('close-lesson-modal').addEventListener('click', closeLessonModal);
    document.querySelector('#lesson-modal .modal-backdrop').addEventListener('click', closeLessonModal);

    // Desktop keyboard shortcuts for fast, smooth practice
    document.addEventListener('keydown', e => {
      const lessonModal = document.getElementById('lesson-modal');
      if (!lessonModal || lessonModal.classList.contains('hidden')) return;

      if (e.key === 'Escape') {
        closeLessonModal();
        return;
      }

      if (lessonViewTab !== 'practice' || !activeLesson) return;

      const tag = (e.target && e.target.tagName) || '';
      const isTypingField = tag === 'INPUT' || tag === 'TEXTAREA';

      if (e.key === 'Enter' && quizAnswered) {
        const nextBtn = document.getElementById('btn-next-q');
        if (nextBtn) {
          e.preventDefault();
          nextBtn.click();
        }
        return;
      }

      if (!isTypingField && !quizAnswered && practiceInputMode === 'choice') {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined) {
          const optBtn = document.querySelector(`#modal-lesson-body .quiz-opt-btn[data-idx="${idx}"]`);
          if (optBtn && !optBtn.disabled) {
            e.preventDefault();
            optBtn.click();
          }
        }
      }
    });

    // Check existing session
    const existing = AppStorage.getCurrentUser();
    if (existing) enterApp(existing);
    else showLoginScreen();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { toast, launchConfetti, refreshAll, refreshHeaderStats };
})();
