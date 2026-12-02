// =========================================================
// Admin Center Controller
// Tạo tài khoản từng người, từng lớp, tạo hàng loạt, xem báo cáo,
// thêm bài học/đố vui tùy chỉnh & cài đặt hệ thống
// =========================================================

window.AdminPanel = (function () {
  const AVATARS = ['🐣', '🦊', '🐰', '🦁', '🦄', '🐼', '🐨', '🐯', '👦', '👧', '🧑‍🎓', '👑'];
  let activeTab = 'users';
  let filterGrade = 'all';
  let editingUserId = null;
  let selectedAvatar = '🐣';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function removeVietnameseTones(str) {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  function open() {
    const modal = document.getElementById('admin-modal');
    modal.classList.remove('hidden');
    editingUserId = null;
    render();
  }

  function close() {
    document.getElementById('admin-modal').classList.add('hidden');
    if (window.App && window.App.refreshAll) window.App.refreshAll();
  }

  function init() {
    document.getElementById('close-admin-modal').addEventListener('click', close);
    document.querySelector('#admin-modal .modal-backdrop').addEventListener('click', close);

    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.adminTab;
        document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        editingUserId = null;
        render();
      });
    });
  }

  function render() {
    const body = document.getElementById('admin-modal-body');
    if (activeTab === 'users') renderUsersTab(body);
    else if (activeTab === 'bulk') renderBulkTab(body);
    else if (activeTab === 'progress') renderProgressTab(body);
    else if (activeTab === 'content') renderContentTab(body);
    else if (activeTab === 'settings') renderSettingsTab(body);
  }

  // ---------------- TAB 1: USERS ----------------
  function renderUsersTab(container) {
    const data = AppStorage.loadData();
    const editingUser = editingUserId ? data.users.find(u => u.id === editingUserId) : null;
    if (editingUser) selectedAvatar = editingUser.avatar || '🐣';

    const filteredUsers = data.users.filter(u => {
      if (filterGrade === 'all') return true;
      if (filterGrade === 'admin') return u.role === 'admin';
      return u.role === 'student' && Number(u.grade) === Number(filterGrade);
    });

    container.innerHTML = `
      <div class="admin-grid-2">
        <div class="admin-card">
          <h4>${editingUser ? '✏️ Sửa tài khoản' : '➕ Tạo tài khoản mới'}</h4>
          <form id="admin-user-form">
            <div class="form-group">
              <label>Họ và tên học sinh / người dùng</label>
              <input type="text" id="au-fullname" value="${editingUser ? esc(editingUser.fullName) : ''}" placeholder="VD: Nguyễn Minh Khôi" required />
            </div>
            <div class="form-group">
              <label>Tên đăng nhập (không dấu)</label>
              <input type="text" id="au-username" value="${editingUser ? esc(editingUser.username) : ''}" placeholder="VD: khoi_lop3" required />
            </div>
            <div class="form-group">
              <label>Mật khẩu ${editingUser ? '(để trống nếu giữ nguyên)' : ''}</label>
              <input type="text" id="au-password" value="${editingUser ? '' : '123'}" placeholder="Nhập mật khẩu..." ${editingUser ? '' : 'required'} />
            </div>
            <div class="form-group">
              <label>Vai trò</label>
              <select id="au-role">
                <option value="student" ${!editingUser || editingUser.role === 'student' ? 'selected' : ''}>🎓 Học sinh</option>
                <option value="admin" ${editingUser && editingUser.role === 'admin' ? 'selected' : ''}>👑 Quản trị viên (Admin)</option>
              </select>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
              <div class="form-group">
                <label>Khối lớp (1 – 5)</label>
                <select id="au-grade">
                  ${[1, 2, 3, 4, 5].map(g => `<option value="${g}" ${editingUser && Number(editingUser.grade) === g ? 'selected' : ''}>Lớp ${g}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>Tên lớp chi tiết (VD: 2A, 3B)</label>
                <input type="text" id="au-classname" value="${editingUser ? esc(editingUser.className || '') : ''}" placeholder="VD: 2A" />
              </div>
            </div>
            <div class="form-group">
              <label>Chọn ảnh đại diện</label>
              <div class="avatar-picker" id="au-avatar-picker">
                ${AVATARS.map(av => `<button type="button" class="avatar-opt ${av === selectedAvatar ? 'selected' : ''}" data-av="${av}">${av}</button>`).join('')}
              </div>
            </div>
            <label class="checkbox-row">
              <input type="checkbox" id="au-allow-all" ${editingUser ? (editingUser.allowAllGrades ? 'checked' : '') : ''} />
              <span>Cho phép xem các khối lớp khác (mặc định khóa chỉ xem đúng lớp của học sinh)</span>
            </label>
            <div style="font-size:0.8rem; color:#475569; background:#eef2ff; padding:8px 10px; border-radius:10px; margin-bottom:10px;">
              🔒 Mỗi tài khoản có hồ sơ Sao, bài đã học, đố vui và kỷ lục trò chơi <strong>hoàn toàn độc lập</strong>, không ảnh hưởng tới tài khoản khác.
            </div>
            <div style="display:flex; gap:8px; margin-top:12px;">
              <button type="submit" class="btn btn-primary btn-block">${editingUser ? '💾 Lưu thay đổi' : '✅ Tạo tài khoản'}</button>
              ${editingUser ? '<button type="button" id="au-cancel-edit" class="btn btn-outline">Hủy</button>' : ''}
            </div>
          </form>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <h4>📋 Danh sách tài khoản (${filteredUsers.length})</h4>
            <div class="filter-pills">
              <button class="filter-pill ${filterGrade === 'all' ? 'active' : ''}" data-fg="all">Tất cả</button>
              ${[1, 2, 3, 4, 5].map(g => `<button class="filter-pill ${String(filterGrade) === String(g) ? 'active' : ''}" data-fg="${g}">Lớp ${g}</button>`).join('')}
              <button class="filter-pill ${filterGrade === 'admin' ? 'active' : ''}" data-fg="admin">Admin</button>
            </div>
          </div>

          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Người dùng</th>
                  <th>Tài khoản / MK</th>
                  <th>Lớp &amp; Quyền</th>
                  <th>Sao</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${filteredUsers.map(u => `
                  <tr>
                    <td>
                      <span style="font-size:1.25rem; margin-right:6px;">${esc(u.avatar)}</span>
                      <strong>${esc(u.fullName)}</strong>
                    </td>
                    <td><code>${esc(u.username)}</code> / <code>${esc(u.password)}</code></td>
                    <td>
                      ${u.role === 'admin'
                        ? '<span class="pill-tag tag-admin">Admin</span>'
                        : `<span class="pill-tag">${esc(AppStorage.formatClassLabel(u))}</span> ${u.allowAllGrades ? '<small>(Xem tất cả)</small>' : '<small style="color:#dc2626">(Chỉ lớp ' + u.grade + ')</small>'}`
                      }
                    </td>
                    <td>⭐ ${u.stars || 0}</td>
                    <td style="white-space:nowrap;">
                      <button class="btn btn-outline btn-sm btn-edit-user" data-id="${u.id}">Sửa</button>
                      ${u.role === 'student' ? `<button class="btn btn-outline btn-sm btn-reset-user" data-id="${u.id}" title="Đặt lại điểm/tiến độ riêng của học sinh này">🔄</button>` : ''}
                      <button class="btn btn-danger btn-sm btn-del-user" data-id="${u.id}">Xóa</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Bind avatar picker
    container.querySelectorAll('.avatar-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedAvatar = btn.dataset.av;
        container.querySelectorAll('.avatar-opt').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    // Bind filter buttons
    container.querySelectorAll('[data-fg]').forEach(btn => {
      btn.addEventListener('click', () => {
        filterGrade = btn.dataset.fg;
        renderUsersTab(container);
      });
    });

    // Bind cancel edit
    const cancelBtn = container.querySelector('#au-cancel-edit');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        editingUserId = null;
        renderUsersTab(container);
      });
    }

    // Bind form submit
    container.querySelector('#admin-user-form').addEventListener('submit', e => {
      e.preventDefault();
      const fullName = container.querySelector('#au-fullname').value;
      const username = container.querySelector('#au-username').value;
      const password = container.querySelector('#au-password').value;
      const role = container.querySelector('#au-role').value;
      const grade = Number(container.querySelector('#au-grade').value);
      const className = container.querySelector('#au-classname').value.trim();
      const allowAllGrades = container.querySelector('#au-allow-all').checked;

      let res;
      if (editingUserId) {
        const payload = { fullName, username, role, grade, className, avatar: selectedAvatar, allowAllGrades };
        if (password.trim()) payload.password = password.trim();
        res = AppStorage.updateUser(editingUserId, payload);
      } else {
        res = AppStorage.createUser({ fullName, username, password, role, grade, className, avatar: selectedAvatar, allowAllGrades });
      }

      if (!res.ok) {
        App.toast(res.error, 'error');
        return;
      }
      App.toast(editingUserId ? 'Đã cập nhật tài khoản!' : `Đã tạo tài khoản cho ${res.user.fullName} (${AppStorage.formatClassLabel(res.user)})!`, 'success');
      editingUserId = null;
      renderUsersTab(container);
    });

    // Edit, Reset & Delete actions
    container.querySelectorAll('.btn-edit-user').forEach(btn => {
      btn.addEventListener('click', () => {
        editingUserId = btn.dataset.id;
        renderUsersTab(container);
      });
    });

    container.querySelectorAll('.btn-reset-user').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!confirm('Đặt lại toàn bộ Sao, bài đã học và kỷ lục trò chơi của RIÊNG tài khoản này? (Không ảnh hưởng các tài khoản khác)')) return;
        const res = AppStorage.resetUserProgress(btn.dataset.id);
        if (res.ok) {
          App.toast(`Đã đặt lại tiến độ riêng của ${res.user.fullName}.`, 'info');
          renderUsersTab(container);
        }
      });
    });

    container.querySelectorAll('.btn-del-user').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!confirm('Bạn có chắc muốn xóa tài khoản này không?')) return;
        const res = AppStorage.deleteUser(btn.dataset.id);
        if (!res.ok) App.toast(res.error, 'error');
        else {
          App.toast('Đã xóa tài khoản.', 'info');
          renderUsersTab(container);
        }
      });
    });
  }

  // ---------------- TAB 2: BULK CREATE ----------------
  function renderBulkTab(container) {
    container.innerHTML = `
      <div class="admin-card" style="max-width:720px; margin:0 auto;">
        <h4>📋 Tạo tài khoản hàng loạt cho cả lớp</h4>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:14px;">
          Nhập danh sách họ tên học sinh (mỗi em 1 dòng). Hệ thống sẽ tự động tạo tên đăng nhập không dấu gắn với lớp đã chọn!
        </p>
        <form id="bulk-create-form">
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px;">
            <div class="form-group">
              <label>Chọn khối lớp</label>
              <select id="bulk-grade">
                ${[1, 2, 3, 4, 5].map(g => `<option value="${g}">Lớp ${g}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Tên lớp (VD: 2A, 3B)</label>
              <input type="text" id="bulk-classname" placeholder="VD: 2A" />
            </div>
            <div class="form-group">
              <label>Mật khẩu mặc định</label>
              <input type="text" id="bulk-pass" value="123456" required />
            </div>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="bulk-allow-all" />
            <span>Cho phép học sinh xem các lớp khác (mặc định khóa chỉ xem đúng lớp của em)</span>
          </label>
          <div class="form-group">
            <label>Danh sách học sinh (mỗi dòng 1 tên)</label>
            <textarea id="bulk-names" rows="6" placeholder="Nguyễn Bảo Ngọc&#10;Trần Đức Anh&#10;Lê Hoàng Nam"></textarea>
          </div>
          <button type="submit" class="btn btn-success btn-lg">🚀 Tạo danh sách tài khoản</button>
        </form>
        <div id="bulk-result" style="margin-top:16px;"></div>
      </div>
    `;

    container.querySelector('#bulk-create-form').addEventListener('submit', e => {
      e.preventDefault();
      const grade = Number(container.querySelector('#bulk-grade').value);
      const className = (container.querySelector('#bulk-classname').value || '').trim();
      const password = container.querySelector('#bulk-pass').value.trim() || '123456';
      const allowAllGrades = container.querySelector('#bulk-allow-all').checked;
      const lines = container.querySelector('#bulk-names').value
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);

      if (lines.length === 0) {
        App.toast('Vui lòng nhập ít nhất 1 tên học sinh.', 'warning');
        return;
      }

      const created = [];
      const errors = [];
      const classSlug = removeVietnameseTones(className || `l${grade}`).toLowerCase().replace(/[^a-z0-9]/g, '') || `l${grade}`;
      lines.forEach((fullName, idx) => {
        const slug = removeVietnameseTones(fullName)
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, '')
          .trim()
          .split(/\s+/)
          .slice(-2)
          .join('_');
        let username = `${slug}_${classSlug}`;
        const av = AVATARS[idx % (AVATARS.length - 1)];
        let res = AppStorage.createUser({ fullName, username, password, grade, className, role: 'student', avatar: av, allowAllGrades });
        if (!res.ok) {
          username = `${slug}_${classSlug}_${Math.floor(10 + Math.random() * 89)}`;
          res = AppStorage.createUser({ fullName, username, password, grade, className, role: 'student', avatar: av, allowAllGrades });
        }
        if (res.ok) created.push(res.user);
        else errors.push(`${fullName}: ${res.error}`);
      });

      const resultEl = container.querySelector('#bulk-result');
      resultEl.innerHTML = `
        <div class="explain-box correct">
          <strong>✅ Đã tạo thành công ${created.length} tài khoản Lớp ${grade}!</strong>
          <ul style="margin-top:8px; padding-left:20px;">
            ${created.map(u => `<li>${esc(u.fullName)} — Tài khoản: <code>${esc(u.username)}</code> / MK: <code>${esc(u.password)}</code></li>`).join('')}
          </ul>
          ${errors.length ? `<div style="color:#b91c1c; margin-top:8px;">Lỗi: ${errors.join('; ')}</div>` : ''}
        </div>
      `;
      App.toast(`Đã tạo ${created.length} tài khoản Lớp ${grade}!`, 'success');
    });
  }

  // ---------------- TAB 3: PROGRESS REPORT ----------------
  function renderProgressTab(container) {
    const data = AppStorage.loadData();
    const students = data.users.filter(u => u.role === 'student');
    const totalStars = students.reduce((sum, u) => sum + (u.stars || 0), 0);
    const totalLessonsDone = students.reduce((sum, u) => sum + (u.completedLessons?.length || 0), 0);
    const totalRiddles = students.reduce((sum, u) => sum + (u.solvedRiddles?.length || 0), 0);

    container.innerHTML = `
      <div class="stats-summary-grid">
        <div class="summary-tile"><div class="s-val">${students.length}</div><div class="s-lbl">Tổng học sinh</div></div>
        <div class="summary-tile"><div class="s-val">⭐ ${totalStars}</div><div class="s-lbl">Tổng Sao đạt được</div></div>
        <div class="summary-tile"><div class="s-val">${totalLessonsDone}</div><div class="s-lbl">Lượt hoàn thành bài</div></div>
        <div class="summary-tile"><div class="s-val">${totalRiddles}</div><div class="s-lbl">Câu đố đã giải</div></div>
      </div>

      <h4 style="margin-bottom:10px;">📊 Bảng theo dõi từng học sinh</h4>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Học sinh</th>
              <th>Lớp</th>
              <th>Bài đã học</th>
              <th>Đố vui đúng</th>
              <th>Tổng Sao</th>
              <th>Điểm Game cao nhất</th>
            </tr>
          </thead>
          <tbody>
            ${students.sort((a, b) => (b.stars || 0) - (a.stars || 0)).map(u => {
              const hs = u.highScores || {};
              const bestGame = Math.max(0, ...Object.values(hs).map(v => Number(v) || 0));
              const ps = u.practiceStats || {};
              const acc = ps.totalAnswered ? Math.round((ps.totalCorrect / ps.totalAnswered) * 100) : 0;
              return `
                <tr>
                  <td>${esc(u.avatar)} <strong>${esc(u.fullName)}</strong> <small>(${esc(u.username)})</small></td>
                  <td><span class="pill-tag">${esc(AppStorage.formatClassLabel(u))}</span></td>
                  <td>${u.completedLessons?.length || 0} bài ${ps.totalAnswered ? `<small>(${ps.totalCorrect}/${ps.totalAnswered} câu • ${acc}%)</small>` : ''}</td>
                  <td>${u.solvedRiddles?.length || 0} câu</td>
                  <td><strong>⭐ ${u.stars || 0}</strong></td>
                  <td>🎮 ${bestGame} điểm</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ---------------- TAB 4: ADD CUSTOM CONTENT ----------------
  function renderContentTab(container) {
    container.innerHTML = `
      <div class="admin-grid-2">
        <div class="admin-card">
          <h4>➕ Thêm Bài học SGK / Bài Nâng cao</h4>
          <form id="add-lesson-form">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
              <div class="form-group">
                <label>Lớp</label>
                <select id="cl-grade">${[1, 2, 3, 4, 5].map(g => `<option value="${g}">Lớp ${g}</option>`).join('')}</select>
              </div>
              <div class="form-group">
                <label>Phân loại</label>
                <select id="cl-type">
                  <option value="sgk">📖 Bài học SGK</option>
                  <option value="adv">🏆 Bài Nâng Cao</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Môn học</label>
              <select id="cl-subject">
                <option value="toan|Toán">Toán</option>
                <option value="tiengviet|Tiếng Việt">Tiếng Việt</option>
                <option value="tienganh|Tiếng Anh">Tiếng Anh</option>
                <option value="khoahoc|Khoa học / TNXH">Khoa học / TNXH</option>
                <option value="nangcao|Tư duy Nâng cao">Tư duy Nâng cao</option>
              </select>
            </div>
            <div class="form-group">
              <label>Tiêu đề bài học</label>
              <input type="text" id="cl-title" placeholder="VD: Luyện tập phép nhân nhẩm" required />
            </div>
            <div class="form-group">
              <label>Tóm tắt kiến thức</label>
              <textarea id="cl-theory" rows="2" placeholder="Nhập kiến thức trọng tâm..." required></textarea>
            </div>
            <div class="form-group">
              <label>Câu hỏi luyện tập</label>
              <input type="text" id="cl-q" placeholder="VD: 12 × 5 bằng bao nhiêu?" required />
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <input type="text" id="cl-a" placeholder="Đáp án A" required />
              <input type="text" id="cl-b" placeholder="Đáp án B" required />
              <input type="text" id="cl-c" placeholder="Đáp án C" required />
              <input type="text" id="cl-d" placeholder="Đáp án D" required />
            </div>
            <div class="form-group" style="margin-top:10px;">
              <label>Đáp án đúng</label>
              <select id="cl-ans">
                <option value="0">Đáp án A</option>
                <option value="1">Đáp án B</option>
                <option value="2">Đáp án C</option>
                <option value="3">Đáp án D</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary btn-block">💾 Lưu bài học</button>
          </form>
        </div>

        <div class="admin-card">
          <h4>🧩 Thêm Câu Hỏi Đố Vui mới</h4>
          <form id="add-riddle-form">
            <div class="form-group">
              <label>Lớp</label>
              <select id="cr-grade">${[1, 2, 3, 4, 5].map(g => `<option value="${g}">Lớp ${g}</option>`).join('')}</select>
            </div>
            <div class="form-group">
              <label>Chủ đề đố vui</label>
              <input type="text" id="cr-cat" value="🧠 Đố vui Admin" required />
            </div>
            <div class="form-group">
              <label>Nội dung câu đố</label>
              <textarea id="cr-q" rows="2" placeholder="Nhập câu đố vui..." required></textarea>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
              <input type="text" id="cr-a" placeholder="Đáp án A" required />
              <input type="text" id="cr-b" placeholder="Đáp án B" required />
              <input type="text" id="cr-c" placeholder="Đáp án C" required />
              <input type="text" id="cr-d" placeholder="Đáp án D" required />
            </div>
            <div class="form-group">
              <label>Đáp án đúng</label>
              <select id="cr-ans">
                <option value="0">Đáp án A</option>
                <option value="1">Đáp án B</option>
                <option value="2">Đáp án C</option>
                <option value="3">Đáp án D</option>
              </select>
            </div>
            <div class="form-group">
              <label>Gợi ý / Giải thích</label>
              <input type="text" id="cr-hint" placeholder="Nhập gợi ý cho bé..." />
            </div>
            <button type="submit" class="btn btn-success btn-block">➕ Thêm vào kho Đố Vui</button>
          </form>
        </div>
      </div>
    `;

    container.querySelector('#add-lesson-form').addEventListener('submit', e => {
      e.preventDefault();
      const grade = Number(container.querySelector('#cl-grade').value);
      const isAdvanced = container.querySelector('#cl-type').value === 'adv';
      const [subject, subjectName] = container.querySelector('#cl-subject').value.split('|');
      const lesson = {
        id: 'custom-l-' + Date.now(),
        grade,
        subject: isAdvanced ? 'nangcao' : subject,
        subjectName,
        source: 'Admin biên soạn',
        isAdvanced,
        title: container.querySelector('#cl-title').value.trim(),
        desc: 'Bài học bổ sung do Giáo viên / Phụ huynh tạo.',
        stars: isAdvanced ? 25 : 15,
        theory: [container.querySelector('#cl-theory').value.trim()],
        tip: '💡 Đọc kỹ câu hỏi và tự tin chọn đáp án đúng nhất nhé!',
        questions: [
          {
            q: container.querySelector('#cl-q').value.trim(),
            opts: [
              container.querySelector('#cl-a').value.trim(),
              container.querySelector('#cl-b').value.trim(),
              container.querySelector('#cl-c').value.trim(),
              container.querySelector('#cl-d').value.trim()
            ],
            ans: Number(container.querySelector('#cl-ans').value),
            explain: 'Tuyệt vời! Đây là đáp án chính xác.'
          }
        ]
      };
      AppStorage.addCustomLesson(lesson);
      App.toast(`Đã thêm "${lesson.title}" vào Lớp ${grade}!`, 'success');
      e.target.reset();
    });

    container.querySelector('#add-riddle-form').addEventListener('submit', e => {
      e.preventDefault();
      const grade = Number(container.querySelector('#cr-grade').value);
      const hint = container.querySelector('#cr-hint').value.trim() || 'Hãy suy nghĩ thật kỹ nhé!';
      const riddle = {
        id: 'custom-r-' + Date.now(),
        grade,
        category: container.querySelector('#cr-cat').value.trim(),
        q: container.querySelector('#cr-q').value.trim(),
        opts: [
          container.querySelector('#cr-a').value.trim(),
          container.querySelector('#cr-b').value.trim(),
          container.querySelector('#cr-c').value.trim(),
          container.querySelector('#cr-d').value.trim()
        ],
        ans: Number(container.querySelector('#cr-ans').value),
        hint,
        explain: hint
      };
      AppStorage.addCustomRiddle(riddle);
      App.toast(`Đã thêm câu đố vui vào Lớp ${grade}!`, 'success');
      e.target.reset();
    });
  }

  // ---------------- TAB 5: SETTINGS & BACKUP ----------------
  function renderSettingsTab(container) {
    const data = AppStorage.loadData();
    const st = data.settings;

    container.innerHTML = `
      <div class="admin-card" style="max-width:720px; margin:0 auto;">
        <h4>🛠️ Quy định học &amp; chơi</h4>
        <label class="checkbox-row">
          <input type="checkbox" id="st-req-lesson" ${st.requireLessonForGames ? 'checked' : ''} />
          <span>Yêu cầu học sinh hoàn thành bài học trước khi mở khóa Trò chơi giải trí</span>
        </label>
        <div class="form-group" style="max-width:260px;">
          <label>Số bài tối thiểu cần hoàn thành</label>
          <input type="number" id="st-min-lessons" min="1" max="10" value="${st.minLessonsToUnlockGames || 1}" />
        </div>
        <button id="btn-save-settings" class="btn btn-primary">💾 Lưu cài đặt</button>

        <hr style="margin:22px 0; border:none; border-top:1px solid #e2e8f0;" />

        <h4>📦 Sao lưu &amp; Khôi phục dữ liệu (JSON)</h4>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:12px;">
          Xuất toàn bộ danh sách tài khoản, điểm số và bài học tự tạo ra tệp JSON để chuyển sang máy tính khác.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button id="btn-export-json" class="btn btn-success">⬇️ Xuất dữ liệu (Export)</button>
          <label class="btn btn-outline" style="cursor:pointer;">
            ⬆️ Nhập dữ liệu (Import)
            <input type="file" id="input-import-json" accept=".json" class="hidden" />
          </label>
          <button id="btn-reset-data" class="btn btn-danger">🗑️ Khôi phục mặc định</button>
        </div>
      </div>
    `;

    container.querySelector('#btn-save-settings').addEventListener('click', () => {
      AppStorage.updateSettings({
        requireLessonForGames: container.querySelector('#st-req-lesson').checked,
        minLessonsToUnlockGames: Math.max(1, Number(container.querySelector('#st-min-lessons').value) || 1)
      });
      App.toast('Đã lưu cài đặt hệ thống!', 'success');
    });

    container.querySelector('#btn-export-json').addEventListener('click', () => {
      const blob = new Blob([AppStorage.exportAll()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vuon-tri-thuc-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      App.toast('Đã tải xuống tệp sao lưu JSON!', 'success');
    });

    container.querySelector('#input-import-json').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = AppStorage.importAll(reader.result);
        if (!res.ok) App.toast(res.error, 'error');
        else {
          App.toast('Khôi phục dữ liệu thành công!', 'success');
          render();
        }
      };
      reader.readAsText(file);
    });

    container.querySelector('#btn-reset-data').addEventListener('click', () => {
      if (!confirm('Toàn bộ tài khoản tự tạo và tiến độ sẽ trở về mặc định ban đầu. Bạn chắc chắn chứ?')) return;
      AppStorage.resetAll();
      window.location.reload();
    });
  }

  return { init, open, close };
})();
