// =========================================================
// Storage & Account Management (localStorage)
// Hỗ trợ tài khoản Admin tạo cho từng người, từng lớp + Lưu tiến độ
// =========================================================

window.AppStorage = (function () {
  const STORAGE_KEY = 'vuon_tri_thuc_tieu_hoc_v1';
  const SESSION_KEY = 'vuon_tri_thuc_session_v1';

  function createDefaultData() {
    return {
      users: [
        {
          id: 'u-admin',
          username: 'admin',
          password: 'admin123',
          fullName: 'Quản trị viên',
          role: 'admin',
          grade: 1,
          avatar: '👑',
          allowAllGrades: true,
          stars: 100,
          completedLessons: [],
          solvedRiddles: [],
          highScores: { memory: 0, catcher: 0, mole: 0, snake: 0 },
          createdAt: new Date().toISOString()
        },
        {
          id: 'u-g1',
          username: 'be_an',
          password: '123',
          fullName: 'Nguyễn Gia An',
          role: 'student',
          grade: 1,
          avatar: '🐣',
          allowAllGrades: true,
          stars: 20,
          completedLessons: ['g1-toan-1'],
          solvedRiddles: ['r1-1'],
          highScores: { memory: 80, catcher: 0, mole: 0, snake: 0 },
          createdAt: new Date().toISOString()
        },
        {
          id: 'u-g2',
          username: 'be_binh',
          password: '123',
          fullName: 'Trần Minh Bình',
          role: 'student',
          grade: 2,
          avatar: '🦊',
          allowAllGrades: true,
          stars: 25,
          completedLessons: ['g2-toan-1'],
          solvedRiddles: ['r2-1'],
          highScores: { memory: 0, catcher: 60, mole: 0, snake: 0 },
          createdAt: new Date().toISOString()
        },
        {
          id: 'u-g3',
          username: 'be_chi',
          password: '123',
          fullName: 'Lê Khánh Chi',
          role: 'student',
          grade: 3,
          avatar: '🐰',
          allowAllGrades: true,
          stars: 30,
          completedLessons: ['g3-toan-1'],
          solvedRiddles: ['r3-2'],
          highScores: { memory: 0, catcher: 0, mole: 12, snake: 0 },
          createdAt: new Date().toISOString()
        },
        {
          id: 'u-g4',
          username: 'be_dung',
          password: '123',
          fullName: 'Phạm Tiến Dũng',
          role: 'student',
          grade: 4,
          avatar: '🦁',
          allowAllGrades: true,
          stars: 35,
          completedLessons: ['g4-toan-1'],
          solvedRiddles: ['r4-1'],
          highScores: { memory: 0, catcher: 0, mole: 0, snake: 10 },
          createdAt: new Date().toISOString()
        },
        {
          id: 'u-g5',
          username: 'be_han',
          password: '123',
          fullName: 'Vũ Ngọc Hân',
          role: 'student',
          grade: 5,
          avatar: '🦄',
          allowAllGrades: true,
          stars: 45,
          completedLessons: ['g5-toan-1'],
          solvedRiddles: ['r5-1'],
          highScores: { memory: 95, catcher: 90, mole: 18, snake: 14 },
          createdAt: new Date().toISOString()
        }
      ],
      customLessons: [],
      customRiddles: [],
      settings: {
        requireLessonForGames: false,
        minLessonsToUnlockGames: 1
      }
    };
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const def = createDefaultData();
        saveData(def);
        return def;
      }
      const parsed = JSON.parse(raw);
      if (!parsed.users || !Array.isArray(parsed.users) || parsed.users.length === 0) {
        const def = createDefaultData();
        saveData(def);
        return def;
      }
      parsed.customLessons = parsed.customLessons || [];
      parsed.customRiddles = parsed.customRiddles || [];
      parsed.settings = parsed.settings || { requireLessonForGames: false, minLessonsToUnlockGames: 1 };
      return parsed;
    } catch (e) {
      const def = createDefaultData();
      saveData(def);
      return def;
    }
  }

  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getCurrentUserId() {
    return localStorage.getItem(SESSION_KEY);
  }

  function setCurrentUserId(id) {
    if (id) localStorage.setItem(SESSION_KEY, id);
    else localStorage.removeItem(SESSION_KEY);
  }

  function getCurrentUser() {
    const id = getCurrentUserId();
    if (!id) return null;
    const data = loadData();
    return data.users.find(u => u.id === id) || null;
  }

  function login(username, password) {
    const data = loadData();
    const cleanUser = (username || '').trim().toLowerCase();
    const found = data.users.find(
      u => u.username.toLowerCase() === cleanUser && u.password === password
    );
    if (!found) return null;
    setCurrentUserId(found.id);
    return found;
  }

  function quickLogin(userId) {
    const data = loadData();
    const found = data.users.find(u => u.id === userId);
    if (!found) return null;
    setCurrentUserId(found.id);
    return found;
  }

  function logout() {
    setCurrentUserId(null);
  }

  function createUser({ username, password, fullName, grade, role, avatar, allowAllGrades }) {
    const data = loadData();
    const cleanUsername = username.trim().toLowerCase().replace(/\s+/g, '_');
    if (!cleanUsername || !password || !fullName.trim()) {
      return { ok: false, error: 'Vui lòng điền đầy đủ Họ tên, Tên đăng nhập và Mật khẩu.' };
    }
    if (data.users.some(u => u.username.toLowerCase() === cleanUsername)) {
      return { ok: false, error: `Tên đăng nhập "${cleanUsername}" đã tồn tại!` };
    }
    const newUser = {
      id: 'u-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      username: cleanUsername,
      password: password,
      fullName: fullName.trim(),
      role: role === 'admin' ? 'admin' : 'student',
      grade: Number(grade) || 1,
      avatar: avatar || '👦',
      allowAllGrades: role === 'admin' ? true : Boolean(allowAllGrades),
      stars: 0,
      completedLessons: [],
      solvedRiddles: [],
      highScores: { memory: 0, catcher: 0, mole: 0, snake: 0 },
      createdAt: new Date().toISOString()
    };
    data.users.push(newUser);
    saveData(data);
    return { ok: true, user: newUser };
  }

  function updateUser(userId, updates) {
    const data = loadData();
    const idx = data.users.findIndex(u => u.id === userId);
    if (idx === -1) return { ok: false, error: 'Không tìm thấy tài khoản.' };
    const u = data.users[idx];
    if (updates.username) {
      const clean = updates.username.trim().toLowerCase().replace(/\s+/g, '_');
      if (data.users.some(other => other.id !== userId && other.username.toLowerCase() === clean)) {
        return { ok: false, error: 'Tên đăng nhập đã được sử dụng.' };
      }
      u.username = clean;
    }
    if (updates.fullName !== undefined) u.fullName = updates.fullName.trim();
    if (updates.password) u.password = updates.password;
    if (updates.grade !== undefined) u.grade = Number(updates.grade);
    if (updates.role !== undefined) u.role = updates.role;
    if (updates.avatar !== undefined) u.avatar = updates.avatar;
    if (updates.allowAllGrades !== undefined) u.allowAllGrades = Boolean(updates.allowAllGrades);
    saveData(data);
    return { ok: true, user: u };
  }

  function deleteUser(userId) {
    const data = loadData();
    const target = data.users.find(u => u.id === userId);
    if (!target) return { ok: false, error: 'Không tìm thấy tài khoản.' };
    const admins = data.users.filter(u => u.role === 'admin');
    if (target.role === 'admin' && admins.length <= 1) {
      return { ok: false, error: 'Không thể xóa tài khoản Admin duy nhất!' };
    }
    data.users = data.users.filter(u => u.id !== userId);
    saveData(data);
    return { ok: true };
  }

  function completeLesson(userId, lessonId, earnedStars) {
    const data = loadData();
    const u = data.users.find(x => x.id === userId);
    if (!u) return null;
    const isFirstTime = !u.completedLessons.includes(lessonId);
    if (isFirstTime) {
      u.completedLessons.push(lessonId);
      u.stars += earnedStars;
    } else {
      u.stars += Math.max(2, Math.floor(earnedStars / 4));
    }
    saveData(data);
    return { user: u, isFirstTime };
  }

  function solveRiddle(userId, riddleId, bonusStars = 5) {
    const data = loadData();
    const u = data.users.find(x => x.id === userId);
    if (!u) return null;
    const isFirst = !u.solvedRiddles.includes(riddleId);
    if (isFirst) {
      u.solvedRiddles.push(riddleId);
      u.stars += bonusStars;
    } else {
      u.stars += 1;
    }
    saveData(data);
    return { user: u, isFirst };
  }

  function saveGameScore(userId, gameKey, score, rewardStars = 0) {
    const data = loadData();
    const u = data.users.find(x => x.id === userId);
    if (!u) return null;
    u.highScores = u.highScores || { memory: 0, catcher: 0, mole: 0, snake: 0 };
    const isRecord = score > (u.highScores[gameKey] || 0);
    if (isRecord) u.highScores[gameKey] = score;
    if (rewardStars > 0) u.stars += rewardStars;
    saveData(data);
    return { user: u, isRecord };
  }

  function addCustomLesson(lesson) {
    const data = loadData();
    data.customLessons.push(lesson);
    saveData(data);
  }

  function addCustomRiddle(riddle) {
    const data = loadData();
    data.customRiddles.push(riddle);
    saveData(data);
  }

  function updateSettings(newSettings) {
    const data = loadData();
    data.settings = { ...data.settings, ...newSettings };
    saveData(data);
    return data.settings;
  }

  function getLessonsForGrade(grade) {
    const base = (window.CURRICULUM_DATA[grade]?.lessons || []);
    const custom = loadData().customLessons.filter(l => Number(l.grade) === Number(grade));
    return [...base, ...custom];
  }

  function getRiddlesForGrade(grade) {
    const base = window.RIDDLES_DATA.filter(r => Number(r.grade) === Number(grade));
    const custom = loadData().customRiddles.filter(r => Number(r.grade) === Number(grade));
    return [...base, ...custom];
  }

  function getAllRiddles() {
    return [...window.RIDDLES_DATA, ...loadData().customRiddles];
  }

  function exportAll() {
    return JSON.stringify(loadData(), null, 2);
  }

  function importAll(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || !Array.isArray(parsed.users)) {
        return { ok: false, error: 'Tệp JSON không đúng định dạng.' };
      }
      saveData(parsed);
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'Lỗi đọc JSON: ' + e.message };
    }
  }

  function resetAll() {
    const def = createDefaultData();
    saveData(def);
    setCurrentUserId(null);
  }

  return {
    loadData,
    getCurrentUser,
    login,
    quickLogin,
    logout,
    createUser,
    updateUser,
    deleteUser,
    completeLesson,
    solveRiddle,
    saveGameScore,
    addCustomLesson,
    addCustomRiddle,
    updateSettings,
    getLessonsForGrade,
    getRiddlesForGrade,
    getAllRiddles,
    exportAll,
    importAll,
    resetAll
  };
})();
