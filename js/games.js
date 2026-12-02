// =========================================================
// Entertainment Mini-Games Hub (Giải trí sau khi học)
// 1. Lật Thẻ Trí Nhớ (Memory Match)
// 2. Hứng Sao Vũ Trụ (Star Catcher Canvas)
// 3. Đập Chuột Nhanh Tay (Whack-a-Mole)
// 4. Rắn Săn Táo (Classic Snake Canvas)
// =========================================================

window.MiniGames = (function () {
  let cleanupFn = null;

  function stopCurrent() {
    if (typeof cleanupFn === 'function') {
      cleanupFn();
      cleanupFn = null;
    }
  }

  function openGame(gameId, grade = 2) {
    stopCurrent();
    const g = Number(grade) || 2;
    const modal = document.getElementById('game-modal');
    const titleEl = document.getElementById('modal-game-title');
    const bodyEl = document.getElementById('modal-game-body');
    modal.classList.remove('hidden');

    if (gameId === 'memory') {
      titleEl.textContent = `🃏 Lật Thẻ Trí Nhớ • Lớp ${g}`;
      startMemoryGame(bodyEl, g);
    } else if (gameId === 'catcher') {
      titleEl.textContent = '⭐ Hứng Sao Vũ Trụ';
      startCatcherGame(bodyEl);
    } else if (gameId === 'mole') {
      titleEl.textContent = '🐹 Đập Chuột Nhanh Tay';
      startMoleGame(bodyEl);
    } else if (gameId === 'snake') {
      titleEl.textContent = '🐍 Rắn Săn Táo';
      startSnakeGame(bodyEl);
    } else if (gameId === 'balloon') {
      titleEl.textContent = `🎈 Bắn Bóng Phép Tính • Lớp ${g}`;
      startBalloonMathGame(bodyEl, g);
    } else if (gameId === 'rocket') {
      titleEl.textContent = `🚀 Đua Tên Lửa Vũ Trụ • Lớp ${g}`;
      startRocketMathGame(bodyEl, g);
    } else if (gameId === 'sliding') {
      titleEl.textContent = '🧩 Xếp Hình Trượt 3×3';
      startSlidingPuzzleGame(bodyEl, g);
    } else if (gameId === 'wordmatch') {
      titleEl.textContent = `🎯 Ghép Từ Siêu Tốc • Lớp ${g}`;
      startWordMatchGame(bodyEl, g);
    }
  }

  function close() {
    stopCurrent();
    document.getElementById('game-modal').classList.add('hidden');
    if (window.App && window.App.refreshHeaderStats) window.App.refreshHeaderStats();
  }

  function init() {
    document.getElementById('close-game-modal').addEventListener('click', close);
    document.querySelector('#game-modal .modal-backdrop').addEventListener('click', close);
  }

  function recordScore(gameKey, score, bonusStars = 0) {
    const user = AppStorage.getCurrentUser();
    if (!user) return;
    const res = AppStorage.saveGameScore(user.id, gameKey, score, bonusStars);
    if (res && res.isRecord) {
      App.toast(`🏆 Kỷ lục mới: ${score} điểm! (+${bonusStars} ⭐)`, 'success');
    } else if (bonusStars > 0) {
      App.toast(`🎉 Hoàn thành trò chơi! (+${bonusStars} ⭐)`, 'info');
    }
    if (window.App && window.App.refreshHeaderStats) window.App.refreshHeaderStats();
  }

  // Helper: sinh phép tính phù hợp theo từng lớp (1–5) cho mini-game
  function genQuickMathPrompt(grade) {
    const g = Number(grade) || 2;
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    let text = '';
    let ans = 0;

    if (g === 1) {
      if (Math.random() < 0.55) {
        const a = rand(3, 12), b = rand(2, 8);
        text = `${a} + ${b}`;
        ans = a + b;
      } else {
        const a = rand(9, 19), b = rand(2, a - 1);
        text = `${a} − ${b}`;
        ans = a - b;
      }
    } else if (g === 2) {
      const r = Math.random();
      if (r < 0.35) {
        const a = rand(18, 56), b = rand(14, 34);
        text = `${a} + ${b}`;
        ans = a + b;
      } else if (r < 0.65) {
        const a = rand(42, 89), b = rand(13, 35);
        text = `${a} − ${b}`;
        ans = a - b;
      } else {
        const base = pick([2, 5]), k = rand(2, 10);
        text = `${base} × ${k}`;
        ans = base * k;
      }
    } else if (g === 3) {
      const r = Math.random();
      if (r < 0.45) {
        const a = rand(4, 9), b = rand(4, 9);
        text = `${a} × ${b}`;
        ans = a * b;
      } else if (r < 0.75) {
        const a = rand(4, 9), b = rand(3, 9);
        text = `${a * b} : ${a}`;
        ans = b;
      } else {
        const a = rand(10, 30), b = rand(3, 7), c = rand(2, 5);
        text = `${a} + ${b} × ${c}`;
        ans = a + b * c;
      }
    } else if (g === 4) {
      const r = Math.random();
      if (r < 0.35) {
        const a = rand(11, 24), b = rand(3, 6);
        text = `${a} × ${b}`;
        ans = a * b;
      } else if (r < 0.7) {
        const k = rand(3, 15);
        text = `25 × ${k} × 4`;
        ans = k * 100;
      } else {
        const avg = rand(12, 30), d = rand(2, 8);
        text = `TBC của ${avg - d} và ${avg + d}`;
        ans = avg;
      }
    } else {
      const r = Math.random();
      if (r < 0.4) {
        const pct = pick([10, 20, 25, 50]);
        const base = rand(2, 9) * 20;
        text = `${pct}% của ${base}`;
        ans = (base * pct) / 100;
      } else if (r < 0.7) {
        const a = rand(6, 18) * 2, h = rand(4, 10);
        text = `S△ đáy ${a}, cao ${h}`;
        ans = (a * h) / 2;
      } else {
        const n = rand(12, 45);
        text = `${n} : 0,5`;
        ans = n * 2;
      }
    }

    const opts = new Set([ans]);
    const deltas = [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10, 4, -4];
    let guard = 0;
    while (opts.size < 4 && guard < 50) {
      guard++;
      const cand = ans + pick(deltas);
      if (cand >= 0 && cand !== ans) opts.add(cand);
    }
    while (opts.size < 4) opts.add(ans + opts.size + 1);
    const arr = Array.from(opts);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return { text, ans, opts: arr };
  }

  // ==================== 1. MEMORY MATCH ====================
  function startMemoryGame(container, grade = 2) {
    let theme = 'animals';

    function buildMathPairs() {
      const pairs = [];
      const used = new Set();
      let guard = 0;
      while (pairs.length < 6 && guard < 40) {
        guard++;
        const p = genQuickMathPrompt(grade);
        if (!used.has(String(p.ans))) {
          used.add(String(p.ans));
          pairs.push([p.text, String(p.ans)]);
        }
      }
      return pairs;
    }

    const themes = {
      animals: [
        ['🐶', '🐶'], ['🐱', '🐱'], ['🐼', '🐼'],
        ['🦁', '🦁'], ['🦊', '🦊'], ['🐸', '🐸']
      ],
      english: [
        ['Cat', '🐱 Mèo'], ['Dog', '🐶 Chó'], ['Sun', '☀️ Mặt trời'],
        ['Apple', '🍎 Táo'], ['Star', '⭐ Sao'], ['Book', '📘 Sách']
      ],
      math: buildMathPairs()
    };

    function renderBoard() {
      const pairs = themes[theme];
      const deck = [];
      pairs.forEach((p, idx) => {
        deck.push({ pairId: idx, text: p[0], matched: false });
        deck.push({ pairId: idx, text: p[1], matched: false });
      });
      // Shuffle
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }

      let flipped = [];
      let moves = 0;
      let matchedPairs = 0;
      let lock = false;

      container.innerHTML = `
        <div class="game-hud">
          <div>
            Chủ đề:
            <select id="mem-theme" style="padding:5px 10px; border-radius:8px; border:2px solid #cbd5e1; font-weight:700;">
              <option value="animals" ${theme === 'animals' ? 'selected' : ''}>🐾 Động vật</option>
              <option value="english" ${theme === 'english' ? 'selected' : ''}>🇬🇧 Ghép Tiếng Anh</option>
              <option value="math" ${theme === 'math' ? 'selected' : ''}>🔢 Ghép Phép tính</option>
            </select>
          </div>
          <div>Số lượt lật: <span id="mem-moves">0</span></div>
          <button id="mem-restart" class="btn btn-outline btn-sm">🔄 Chơi lại</button>
        </div>
        <div class="memory-grid" id="mem-grid">
          ${deck.map((card, i) => `<button class="memory-card" data-idx="${i}">❓</button>`).join('')}
        </div>
        <div id="mem-status" style="font-weight:800; color:#4f46e5;">Hãy lật 2 thẻ giống nhau hoặc tương ứng nhau nhé!</div>
      `;

      container.querySelector('#mem-theme').addEventListener('change', e => {
        theme = e.target.value;
        renderBoard();
      });
      container.querySelector('#mem-restart').addEventListener('click', renderBoard);

      const cardsEl = container.querySelectorAll('.memory-card');
      cardsEl.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          if (lock || deck[idx].matched || flipped.includes(idx)) return;

          SoundFX.pop();
          btn.classList.add('flipped');
          btn.textContent = deck[idx].text;
          flipped.push(idx);

          if (flipped.length === 2) {
            moves++;
            container.querySelector('#mem-moves').textContent = moves;
            const [i1, i2] = flipped;
            if (deck[i1].pairId === deck[i2].pairId) {
              deck[i1].matched = true;
              deck[i2].matched = true;
              cardsEl[i1].classList.add('matched');
              cardsEl[i2].classList.add('matched');
              flipped = [];
              matchedPairs++;
              SoundFX.correct();

              if (matchedPairs === pairs.length) {
                const score = Math.max(20, 120 - moves * 4);
                SoundFX.win();
                App.launchConfetti();
                container.querySelector('#mem-status').textContent = `🎉 Xuất sắc! Bé hoàn thành sau ${moves} lượt — Đạt ${score} điểm!`;
                recordScore('memory', score, 5);
              }
            } else {
              lock = true;
              setTimeout(() => {
                cardsEl[i1].classList.remove('flipped');
                cardsEl[i2].classList.remove('flipped');
                cardsEl[i1].textContent = '❓';
                cardsEl[i2].textContent = '❓';
                flipped = [];
                lock = false;
              }, 750);
            }
          }
        });
      });
    }

    renderBoard();
    cleanupFn = () => {};
  }

  // ==================== 2. STAR CATCHER CANVAS ====================
  function startCatcherGame(container) {
    container.innerHTML = `
      <div class="game-hud">
        <div>Điểm: <span id="cat-score">0</span></div>
        <div>Mạng: <span id="cat-lives">❤️❤️❤️</span></div>
        <button id="cat-restart" class="btn btn-primary btn-sm">🔄 Chơi lại</button>
      </div>
      <canvas id="catcher-canvas" class="game-canvas" width="520" height="380"></canvas>
      <div style="font-size:0.88rem; color:var(--text-muted); font-weight:700;">
        Di chuột, chạm màn hình hoặc bấm mũi tên ⬅️ ➡️ để hứng ⭐ (+10), 👑 (+25) và né 💣 nhé!
      </div>
    `;

    const canvas = container.querySelector('#catcher-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = container.querySelector('#cat-score');
    const livesEl = container.querySelector('#cat-lives');

    let basketX = canvas.width / 2 - 42;
    const basketW = 84;
    const basketH = 22;
    let items = [];
    let score = 0;
    let lives = 3;
    let running = true;
    let rafId = null;
    let spawnTick = 0;
    const keys = { left: false, right: false };

    function reset() {
      items = [];
      score = 0;
      lives = 3;
      running = true;
      basketX = canvas.width / 2 - basketW / 2;
      scoreEl.textContent = '0';
      livesEl.textContent = '❤️❤️❤️';
    }

    function spawnItem() {
      const r = Math.random();
      let type = 'star';
      if (r < 0.24) type = 'bomb';
      else if (r > 0.86) type = 'crown';
      items.push({
        x: 24 + Math.random() * (canvas.width - 48),
        y: -20,
        speed: 2.3 + Math.random() * 2 + Math.min(2.2, score / 150),
        type
      });
    }

    function loop() {
      if (!running) return;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Move basket
      if (keys.left) basketX -= 6;
      if (keys.right) basketX += 6;
      basketX = Math.max(4, Math.min(canvas.width - basketW - 4, basketX));

      // Draw basket
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(basketX, canvas.height - 34, basketW, basketH, 10);
      ctx.fill();
      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.fillText('🧺', basketX + basketW / 2, canvas.height - 17);

      // Spawn
      spawnTick++;
      if (spawnTick % 36 === 0) spawnItem();

      // Update items
      ctx.font = '26px sans-serif';
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed;
        const emoji = it.type === 'bomb' ? '💣' : it.type === 'crown' ? '👑' : '⭐';
        ctx.fillText(emoji, it.x, it.y);

        // Collision with basket
        if (
          it.y >= canvas.height - 38 &&
          it.y <= canvas.height - 8 &&
          it.x >= basketX - 10 &&
          it.x <= basketX + basketW + 10
        ) {
          items.splice(i, 1);
          if (it.type === 'bomb') {
            lives--;
            SoundFX.wrong();
            livesEl.textContent = '❤️'.repeat(Math.max(0, lives)) || '💔';
            if (lives <= 0) {
              running = false;
              drawGameOver();
              recordScore('catcher', score, score >= 40 ? 5 : 2);
              return;
            }
          } else {
            score += it.type === 'crown' ? 25 : 10;
            scoreEl.textContent = score;
            SoundFX.pop();
          }
          continue;
        }

        if (it.y > canvas.height + 24) {
          items.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(loop);
    }

    function drawGameOver() {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Hết lượt rồi! 🎉', canvas.width / 2, canvas.height / 2 - 16);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(`Điểm của bé: ${score}`, canvas.width / 2, canvas.height / 2 + 22);
    }

    function onKeyDown(e) {
      if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
    }
    function onKeyUp(e) {
      if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
    }
    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const px = (e.clientX - rect.left) * scaleX;
      basketX = Math.max(4, Math.min(canvas.width - basketW - 4, px - basketW / 2));
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointermove', onPointerMove);

    container.querySelector('#cat-restart').addEventListener('click', () => {
      cancelAnimationFrame(rafId);
      reset();
      loop();
    });

    reset();
    loop();

    cleanupFn = () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPointerMove);
    };
  }

  // ==================== 3. WHACK-A-MOLE ====================
  function startMoleGame(container) {
    container.innerHTML = `
      <div class="game-hud">
        <div>Điểm: <span id="mole-score">0</span></div>
        <div>Thời gian: <span id="mole-time">30</span>s</div>
        <button id="mole-restart" class="btn btn-primary btn-sm">🔄 Chơi lại</button>
      </div>
      <div class="mole-grid" id="mole-grid">
        ${Array.from({ length: 9 }, (_, i) => `<div class="mole-hole" data-i="${i}">🕳️</div>`).join('')}
      </div>
      <div id="mole-status" style="font-weight:800; color:#15803d;">Bấm thật nhanh vào 🐹 (+10) và 🌟 (+20), đừng bấm vào 💣 nhé!</div>
    `;

    const holes = container.querySelectorAll('.mole-hole');
    const scoreEl = container.querySelector('#mole-score');
    const timeEl = container.querySelector('#mole-time');
    const statusEl = container.querySelector('#mole-status');

    let score = 0;
    let timeLeft = 30;
    let activeIdx = -1;
    let activeType = null;
    let popTimer = null;
    let countTimer = null;

    function clearHoles() {
      holes.forEach(h => {
        h.textContent = '🕳️';
        h.className = 'mole-hole';
      });
      activeIdx = -1;
      activeType = null;
    }

    function popRandom() {
      clearHoles();
      if (timeLeft <= 0) return;
      activeIdx = Math.floor(Math.random() * 9);
      const r = Math.random();
      activeType = r < 0.18 ? 'bomb' : r > 0.8 ? 'star' : 'mole';
      const h = holes[activeIdx];
      h.textContent = activeType === 'bomb' ? '💣' : activeType === 'star' ? '🌟' : '🐹';
      h.classList.add(activeType === 'bomb' ? 'bomb' : 'up');
    }

    function start() {
      clearInterval(popTimer);
      clearInterval(countTimer);
      score = 0;
      timeLeft = 30;
      scoreEl.textContent = '0';
      timeEl.textContent = '30';
      statusEl.textContent = 'Bấm thật nhanh vào 🐹 (+10) và 🌟 (+20), tránh 💣!';
      popRandom();
      popTimer = setInterval(popRandom, 820);
      countTimer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(popTimer);
          clearInterval(countTimer);
          clearHoles();
          SoundFX.win();
          statusEl.textContent = `🎉 Hết giờ! Tổng điểm của bé là ${score} điểm!`;
          recordScore('mole', score, score >= 50 ? 5 : 2);
        }
      }, 1000);
    }

    holes.forEach((h, idx) => {
      h.addEventListener('click', () => {
        if (idx !== activeIdx || timeLeft <= 0) return;
        if (activeType === 'bomb') {
          score = Math.max(0, score - 10);
          SoundFX.wrong();
        } else {
          score += activeType === 'star' ? 20 : 10;
          SoundFX.pop();
        }
        scoreEl.textContent = score;
        clearHoles();
      });
    });

    container.querySelector('#mole-restart').addEventListener('click', start);
    start();

    cleanupFn = () => {
      clearInterval(popTimer);
      clearInterval(countTimer);
    };
  }

  // ==================== 4. CLASSIC SNAKE ====================
  function startSnakeGame(container) {
    container.innerHTML = `
      <div class="game-hud">
        <div>Táo đã ăn: <span id="snake-score">0</span> 🍎</div>
        <button id="snake-restart" class="btn btn-primary btn-sm">🔄 Chơi lại</button>
      </div>
      <canvas id="snake-canvas" class="game-canvas" width="360" height="360"></canvas>
      <div class="dpad-controls">
        <div></div>
        <button class="dpad-btn" data-dir="up">⬆️</button>
        <div></div>
        <button class="dpad-btn" data-dir="left">⬅️</button>
        <button class="dpad-btn" data-dir="down">⬇️</button>
        <button class="dpad-btn" data-dir="right">➡️</button>
      </div>
    `;

    const canvas = container.querySelector('#snake-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = container.querySelector('#snake-score');
    const grid = 20;
    const tiles = canvas.width / grid;

    let snake, dir, nextDir, food, score, timer;

    function placeFood() {
      food = {
        x: Math.floor(Math.random() * tiles),
        y: Math.floor(Math.random() * tiles)
      };
    }

    function start() {
      clearInterval(timer);
      snake = [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: 7, y: 9 }];
      dir = { x: 1, y: 0 };
      nextDir = { x: 1, y: 0 };
      score = 0;
      scoreEl.textContent = '0';
      placeFood();
      timer = setInterval(tick, 145);
    }

    function setDirection(d) {
      if (d === 'up' && dir.y === 0) nextDir = { x: 0, y: -1 };
      if (d === 'down' && dir.y === 0) nextDir = { x: 0, y: 1 };
      if (d === 'left' && dir.x === 0) nextDir = { x: -1, y: 0 };
      if (d === 'right' && dir.x === 0) nextDir = { x: 1, y: 0 };
    }

    function tick() {
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      // Wall or self collision
      if (
        head.x < 0 || head.x >= tiles ||
        head.y < 0 || head.y >= tiles ||
        snake.some(s => s.x === head.x && s.y === head.y)
      ) {
        clearInterval(timer);
        SoundFX.wrong();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Rắn đụng tường rồi! 🐍', canvas.width / 2, canvas.height / 2 - 12);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(`Ăn được: ${score} quả táo`, canvas.width / 2, canvas.height / 2 + 22);
        recordScore('snake', score * 10, score >= 3 ? 5 : 1);
        return;
      }

      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score++;
        scoreEl.textContent = score;
        SoundFX.pop();
        placeFood();
      } else {
        snake.pop();
      }

      // Draw
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw food
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(food.x * grid + grid / 2, food.y * grid + grid / 2, grid / 2 - 2, 0, Math.PI * 2);
      ctx.fill();

      // Draw snake
      snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? '#4ade80' : '#22c55e';
        ctx.fillRect(seg.x * grid + 1, seg.y * grid + 1, grid - 2, grid - 2);
      });
    }

    function onKey(e) {
      if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); setDirection('up'); }
      if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); setDirection('down'); }
      if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); setDirection('left'); }
      if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); setDirection('right'); }
    }

    window.addEventListener('keydown', onKey);
    container.querySelectorAll('.dpad-btn').forEach(btn => {
      btn.addEventListener('click', () => setDirection(btn.dataset.dir));
    });
    container.querySelector('#snake-restart').addEventListener('click', start);

    start();

    cleanupFn = () => {
      clearInterval(timer);
      window.removeEventListener('keydown', onKey);
    };
  }

  // ==================== 5. BẮN BÓNG PHÉP TÍNH (BALLOON MATH) ====================
  function startBalloonMathGame(container, grade = 2) {
    const colors = [
      'linear-gradient(135deg,#f43f5e,#fb7185)',
      'linear-gradient(135deg,#3b82f6,#60a5fa)',
      'linear-gradient(135deg,#10b981,#34d399)',
      'linear-gradient(135deg,#f59e0b,#fbbf24)',
      'linear-gradient(135deg,#8b5cf6,#a78bfa)'
    ];

    container.innerHTML = `
      <div class="game-hud">
        <div>Điểm: <span id="bal-score">0</span></div>
        <div>🔥 Chuỗi: <span id="bal-combo">0</span></div>
        <div>⏱️ <span id="bal-time">45</span>s</div>
        <button id="bal-restart" class="btn btn-primary btn-sm">🔄 Chơi lại</button>
      </div>
      <div class="balloon-prompt-bar">
        <span>🎯 Bấm bóng có đáp án của:</span>
        <strong id="bal-prompt">...</strong>
      </div>
      <div id="balloon-arena" class="balloon-arena"></div>
      <div id="bal-status" style="font-weight:800; color:#4f46e5; text-align:center;">Bấm thật nhanh vào quả bóng bay chứa đáp án đúng (chuỗi càng dài điểm càng cao)!</div>
    `;

    const scoreEl = container.querySelector('#bal-score');
    const comboEl = container.querySelector('#bal-combo');
    const timeEl = container.querySelector('#bal-time');
    const promptEl = container.querySelector('#bal-prompt');
    const arena = container.querySelector('#balloon-arena');
    const statusEl = container.querySelector('#bal-status');

    let score = 0;
    let combo = 0;
    let timeLeft = 45;
    let currentPrompt = null;
    let timer = null;
    let finished = false;

    function spawnRound() {
      if (finished) return;
      currentPrompt = genQuickMathPrompt(grade);
      promptEl.textContent = `${currentPrompt.text} = ?`;
      arena.innerHTML = '';

      currentPrompt.opts.forEach((val, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'balloon-bubble';
        btn.style.background = colors[(i + Math.floor(Math.random() * colors.length)) % colors.length];
        btn.style.animationDelay = `${(i * 0.25).toFixed(2)}s`;
        btn.innerHTML = `<span class="bal-val">${val}</span><span class="bal-string"></span>`;
        btn.addEventListener('click', () => {
          if (finished) return;
          if (val === currentPrompt.ans) {
            combo++;
            const pts = 10 + Math.min(20, (combo - 1) * 3);
            score += pts;
            scoreEl.textContent = score;
            comboEl.textContent = combo;
            SoundFX.correct();
            statusEl.textContent = `💥 Bùm! Chính xác (+${pts} điểm)${combo >= 3 ? ` • 🔥 Combo x${combo}!` : ''}`;
            statusEl.style.color = '#15803d';
            btn.classList.add('popped');
            setTimeout(spawnRound, 180);
          } else {
            combo = 0;
            comboEl.textContent = '0';
            score = Math.max(0, score - 5);
            scoreEl.textContent = score;
            SoundFX.wrong();
            statusEl.textContent = `😅 Nhầm quả bóng rồi! Thử chọn lại nhé (−5 điểm)`;
            statusEl.style.color = '#dc2626';
            btn.classList.add('shake-wrong');
            setTimeout(() => btn.classList.remove('shake-wrong'), 350);
          }
        });
        arena.appendChild(btn);
      });
    }

    function start() {
      clearInterval(timer);
      score = 0;
      combo = 0;
      timeLeft = 45;
      finished = false;
      scoreEl.textContent = '0';
      comboEl.textContent = '0';
      timeEl.textContent = '45';
      statusEl.textContent = `Chế độ Lớp ${grade}: Bấm nhanh vào quả bóng mang đáp án đúng!`;
      statusEl.style.color = '#4f46e5';
      spawnRound();
      timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timer);
          finished = true;
          SoundFX.win();
          if (score >= 60) App.launchConfetti();
          arena.innerHTML = `<div class="mini-finish-banner">🎉 Hết giờ!<br/>Tổng điểm: <strong>${score}</strong> điểm</div>`;
          statusEl.textContent = `🏆 Tuyệt vời! Bé đạt ${score} điểm ở Bắn Bóng Phép Tính!`;
          statusEl.style.color = '#15803d';
          recordScore('balloon', score, score >= 60 ? 6 : 2);
        }
      }, 1000);
    }

    container.querySelector('#bal-restart').addEventListener('click', start);
    start();

    cleanupFn = () => {
      clearInterval(timer);
      finished = true;
    };
  }

  // ==================== 6. ĐUA TÊN LỬA VŨ TRỤ (ROCKET MATH LANES) ====================
  function startRocketMathGame(container, grade = 2) {
    container.innerHTML = `
      <div class="game-hud">
        <div>Điểm: <span id="rk-score">0</span></div>
        <div>Mạng: <span id="rk-lives">❤️❤️❤️</span></div>
        <button id="rk-restart" class="btn btn-primary btn-sm">🔄 Chơi lại</button>
      </div>
      <div class="balloon-prompt-bar" style="background:#0f172a; color:#fef08a; border-color:#38bdf8;">
        <span>🚀 Bay vào cổng đáp án đúng:</span>
        <strong id="rk-prompt" style="color:#fff;">...</strong>
      </div>
      <canvas id="rocket-canvas" class="game-canvas" width="480" height="360"></canvas>
      <div class="rocket-lane-controls">
        <button type="button" class="btn btn-outline rocket-lane-btn" data-lane="0">⬅️ Làn Trái</button>
        <button type="button" class="btn btn-outline rocket-lane-btn" data-lane="1">⬆️ Làn Giữa</button>
        <button type="button" class="btn btn-outline rocket-lane-btn" data-lane="2">➡️ Làn Phải</button>
      </div>
    `;

    const canvas = container.querySelector('#rocket-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = container.querySelector('#rk-score');
    const livesEl = container.querySelector('#rk-lives');
    const promptEl = container.querySelector('#rk-prompt');

    let lane = 1; // 0, 1, 2
    let score = 0;
    let lives = 3;
    let running = true;
    let rafId = null;
    let wave = null;
    let starsBg = Array.from({ length: 32 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: 1 + Math.random() * 2
    }));

    function spawnWave() {
      const p = genQuickMathPrompt(grade);
      // Pick 3 options including correct answer
      const wrong = p.opts.filter(v => v !== p.ans).slice(0, 2);
      const gates = [p.ans, ...wrong];
      for (let i = gates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [gates[i], gates[j]] = [gates[j], gates[i]];
      }
      promptEl.textContent = `${p.text} = ?`;
      wave = {
        y: -46,
        speed: 1.55 + Math.min(1.6, score / 180),
        gates,
        correctLane: gates.indexOf(p.ans),
        resolved: false
      };
    }

    function reset() {
      lane = 1;
      score = 0;
      lives = 3;
      running = true;
      scoreEl.textContent = '0';
      livesEl.textContent = '❤️❤️❤️';
      spawnWave();
    }

    function loop() {
      if (!running) return;
      ctx.fillStyle = '#0b1120';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Moving stars
      ctx.fillStyle = '#94a3b8';
      starsBg.forEach(st => {
        st.y += 1.8;
        if (st.y > canvas.height) {
          st.y = 0;
          st.x = Math.random() * canvas.width;
        }
        ctx.fillRect(st.x, st.y, st.s, st.s);
      });

      // Lane dividers
      const laneW = canvas.width / 3;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.setLineDash([8, 8]);
      ctx.lineWidth = 2;
      [1, 2].forEach(i => {
        ctx.beginPath();
        ctx.moveTo(laneW * i, 0);
        ctx.lineTo(laneW * i, canvas.height);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Draw gates
      if (wave) {
        wave.y += wave.speed;
        for (let i = 0; i < 3; i++) {
          const gx = i * laneW + 14;
          const gw = laneW - 28;
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(gx, wave.y, gw, 46, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 20px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(String(wave.gates[i]), gx + gw / 2, wave.y + 30);
        }

        // Check collision with rocket at y ~ 290
        if (!wave.resolved && wave.y + 46 >= 278) {
          wave.resolved = true;
          if (lane === wave.correctLane) {
            score += 20;
            scoreEl.textContent = score;
            SoundFX.correct();
          } else {
            lives--;
            SoundFX.wrong();
            livesEl.textContent = '❤️'.repeat(Math.max(0, lives)) || '💔';
            if (lives <= 0) {
              running = false;
              ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.fillStyle = '#fef08a';
              ctx.font = 'bold 28px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Hết nhiên liệu rồi! 🚀', canvas.width / 2, canvas.height / 2 - 14);
              ctx.fillStyle = '#fff';
              ctx.font = 'bold 20px sans-serif';
              ctx.fillText(`Tổng điểm: ${score}`, canvas.width / 2, canvas.height / 2 + 24);
              recordScore('rocket', score, score >= 60 ? 6 : 2);
              return;
            }
          }
          spawnWave();
        }
      }

      // Draw rocket
      const rx = lane * laneW + laneW / 2;
      ctx.font = '38px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🚀', rx, 322);

      rafId = requestAnimationFrame(loop);
    }

    function onKey(e) {
      if (e.key === 'ArrowLeft' || e.key === 'a') lane = Math.max(0, lane - 1);
      if (e.key === 'ArrowRight' || e.key === 'd') lane = Math.min(2, lane + 1);
      if (e.key === '1') lane = 0;
      if (e.key === '2') lane = 1;
      if (e.key === '3') lane = 2;
    }

    function onCanvasClick(e) {
      const rect = canvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      lane = relX < 1 / 3 ? 0 : relX < 2 / 3 ? 1 : 2;
    }

    window.addEventListener('keydown', onKey);
    canvas.addEventListener('pointerdown', onCanvasClick);
    container.querySelectorAll('.rocket-lane-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundFX.pop();
        lane = Number(btn.dataset.lane);
      });
    });
    container.querySelector('#rk-restart').addEventListener('click', () => {
      cancelAnimationFrame(rafId);
      reset();
      loop();
    });

    reset();
    loop();

    cleanupFn = () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
      canvas.removeEventListener('pointerdown', onCanvasClick);
    };
  }

  // ==================== 7. XẾP HÌNH TRƯỢT 3×3 (SLIDING PUZZLE) ====================
  function startSlidingPuzzleGame(container) {
    const THEMES = {
      numbers: ['1', '2', '3', '4', '5', '6', '7', '8', ''],
      animals: ['1 🐣', '2 🐱', '3 🐶', '4 🦊', '5 🐼', '6 🦁', '7 🐰', '8 🦄', ''],
      space: ['1 ☀️', '2 🌙', '3 ⭐', '4 🌍', '5 🪐', '6 🚀', '7 🛸', '8 ☄️', '']
    };
    let theme = 'numbers';
    let board = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // 8 is empty
    let moves = 0;
    let solved = false;

    function getNeighbors(idx) {
      const r = Math.floor(idx / 3), c = idx % 3;
      const out = [];
      if (r > 0) out.push(idx - 3);
      if (r < 2) out.push(idx + 3);
      if (c > 0) out.push(idx - 1);
      if (c < 2) out.push(idx + 1);
      return out;
    }

    function shuffleSolvable() {
      board = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      let empty = 8;
      let prev = -1;
      for (let step = 0; step < 55; step++) {
        const nbrs = getNeighbors(empty).filter(n => n !== prev);
        const pickIdx = nbrs[Math.floor(Math.random() * nbrs.length)];
        [board[empty], board[pickIdx]] = [board[pickIdx], board[empty]];
        prev = empty;
        empty = pickIdx;
      }
      // Avoid accidental already-solved shuffle
      if (board.every((v, i) => v === i)) {
        [board[7], board[8]] = [board[8], board[7]];
      }
      moves = 0;
      solved = false;
    }

    function render() {
      const labels = THEMES[theme];
      container.innerHTML = `
        <div class="game-hud">
          <div>
            Chủ đề:
            <select id="sl-theme" style="padding:5px 10px; border-radius:8px; border:2px solid #cbd5e1; font-weight:700;">
              <option value="numbers" ${theme === 'numbers' ? 'selected' : ''}>🔢 Số 1 – 8</option>
              <option value="animals" ${theme === 'animals' ? 'selected' : ''}>🐾 Thú cưng</option>
              <option value="space" ${theme === 'space' ? 'selected' : ''}>🚀 Vũ trụ</option>
            </select>
          </div>
          <div>Số bước: <strong id="sl-moves">${moves}</strong></div>
          <button id="sl-restart" class="btn btn-primary btn-sm">🔀 Trộn mới</button>
        </div>
        <div class="sliding-grid">
          ${board.map((tileVal, idx) => `
            <button type="button" class="sliding-tile ${tileVal === 8 ? 'is-empty' : ''} ${tileVal === idx && tileVal !== 8 ? 'is-right' : ''}" data-pos="${idx}">
              ${labels[tileVal]}
            </button>
          `).join('')}
        </div>
        <div id="sl-status" style="font-weight:800; color:#4f46e5; text-align:center;">
          ${solved ? `🏆 Siêu đỉnh! Bé xếp hoàn chỉnh chỉ trong ${moves} bước!` : 'Chạm vào ô nằm sát ô trống để trượt các số theo đúng thứ tự từ 1 đến 8!'}
        </div>
      `;

      container.querySelector('#sl-theme').addEventListener('change', e => {
        theme = e.target.value;
        shuffleSolvable();
        render();
      });
      container.querySelector('#sl-restart').addEventListener('click', () => {
        SoundFX.click();
        shuffleSolvable();
        render();
      });

      container.querySelectorAll('.sliding-tile').forEach(btn => {
        btn.addEventListener('click', () => {
          if (solved) return;
          const pos = Number(btn.dataset.pos);
          const emptyPos = board.indexOf(8);
          if (!getNeighbors(emptyPos).includes(pos)) return;
          [board[pos], board[emptyPos]] = [board[emptyPos], board[pos]];
          moves++;
          SoundFX.pop();
          if (board.every((v, i) => v === i)) {
            solved = true;
            const score = Math.max(30, 180 - moves * 2);
            SoundFX.win();
            App.launchConfetti();
            recordScore('sliding', score, 6);
          }
          render();
        });
      });
    }

    shuffleSolvable();
    render();
    cleanupFn = () => {};
  }

  // ==================== 8. GHÉP TỪ SIÊU TỐC (WORD MATCH) ====================
  function startWordMatchGame(container, grade = 2) {
    const WORD_BANKS = {
      english: {
        1: [['Red', 'Màu đỏ'], ['Blue', 'Xanh dương'], ['Cat', 'Con mèo'], ['Dog', 'Con chó'], ['Apple', 'Quả táo'], ['Sun', 'Mặt Trời'], ['Book', 'Quyển sách'], ['Bird', 'Con chim'], ['Fish', 'Con cá'], ['Duck', 'Con vịt']],
        2: [['Mother', 'Mẹ'], ['Father', 'Bố'], ['Sunny', 'Trời nắng'], ['Rainy', 'Trời mưa'], ['Milk', 'Sữa'], ['Bike', 'Xe đạp'], ['Twelve', 'Số 12'], ['Twenty', 'Số 20'], ['Cake', 'Bánh ngọt'], ['Friend', 'Bạn bè']],
        3: [['Ruler', 'Thước kẻ'], ['Doctor', 'Bác sĩ'], ['Farmer', 'Nông dân'], ['Kitchen', 'Nhà bếp'], ['Bedroom', 'Phòng ngủ'], ['Rabbit', 'Con thỏ'], ['Garden', 'Khu vườn'], ['Swimming', 'Bơi lội'], ['Drawing', 'Vẽ tranh'], ['Singing', 'Ca hát']],
        4: [['Library', 'Thư viện'], ['Breakfast', 'Bữa sáng'], ['Hospital', 'Bệnh viện'], ['Saturday', 'Thứ Bảy'], ['January', 'Tháng 1'], ['Cinema', 'Rạp phim'], ['Bakery', 'Tiệm bánh'], ['Playground', 'Sân chơi'], ['Wednesday', 'Thứ Tư'], ['December', 'Tháng 12']],
        5: [['Mountain', 'Ngọn núi'], ['Island', 'Hòn đảo'], ['Autumn', 'Mùa Thu'], ['Winter', 'Mùa Đông'], ['Pilot', 'Phi công'], ['Astronaut', 'Phi hành gia'], ['Train', 'Tàu hỏa'], ['Toothache', 'Đau răng'], ['Countryside', 'Nông thôn'], ['Beach', 'Bãi biển']]
      },
      vietnamese: [
        ['Chăm chỉ', 'Siêng năng (Đồng nghĩa)'], ['Dũng cảm', 'Can đảm (Đồng nghĩa)'],
        ['Nhanh nhẹn', 'Hoạt bát (Đồng nghĩa)'], ['Đoàn kết', 'Chia rẽ (Trái nghĩa)'],
        ['Cao lớn', 'Thấp bé (Trái nghĩa)'], ['Sáng sủa', 'Tối tăm (Trái nghĩa)'],
        ['Rộng rãi', 'Chật hẹp (Trái nghĩa)'], ['Khổng lồ', 'Tí hon (Trái nghĩa)'],
        ['Hiền lành', 'Dịu dàng (Đồng nghĩa)'], ['Thật thà', 'Trung thực (Đồng nghĩa)'],
        ['Yên tĩnh', 'Ồn ào (Trái nghĩa)'], ['Giữ gìn', 'Bảo vệ (Đồng nghĩa)']
      ]
    };

    let mode = 'english';
    let score = 0;
    let timeLeft = 60;
    let timer = null;
    let finished = false;
    let selectedLeft = null;
    let roundPairs = [];
    let rightOrder = [];
    let matchedSet = new Set();

    function pickRound() {
      const bank = mode === 'english' ? (WORD_BANKS.english[grade] || WORD_BANKS.english[2]) : WORD_BANKS.vietnamese;
      const copy = bank.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      roundPairs = copy.slice(0, 5);
      rightOrder = roundPairs.map((p, i) => ({ idx: i, text: p[1] }));
      for (let i = rightOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rightOrder[i], rightOrder[j]] = [rightOrder[j], rightOrder[i]];
      }
      matchedSet = new Set();
      selectedLeft = null;
    }

    function renderBoard() {
      container.innerHTML = `
        <div class="game-hud">
          <div>
            Chế độ:
            <select id="wm-mode" style="padding:5px 10px; border-radius:8px; border:2px solid #cbd5e1; font-weight:700;">
              <option value="english" ${mode === 'english' ? 'selected' : ''}>🇬🇧 Anh – Việt Lớp ${grade}</option>
              <option value="vietnamese" ${mode === 'vietnamese' ? 'selected' : ''}>✍️ Đồng / Trái nghĩa TV</option>
            </select>
          </div>
          <div>Điểm: <strong id="wm-score">${score}</strong></div>
          <div>⏱️ <strong id="wm-time">${timeLeft}</strong>s</div>
          <button id="wm-restart" class="btn btn-primary btn-sm">🔄 Chơi lại</button>
        </div>

        ${finished
          ? `<div class="mini-finish-banner">🎉 Hết giờ!<br/>Bé đạt <strong>${score}</strong> điểm ở Ghép Từ Siêu Tốc!</div>`
          : `
            <div class="wordmatch-columns">
              <div class="wordmatch-col">
                ${roundPairs.map((p, i) => `
                  <button type="button" class="wm-card ${selectedLeft === i ? 'selected' : ''} ${matchedSet.has(i) ? 'matched' : ''}" data-left="${i}" ${matchedSet.has(i) ? 'disabled' : ''}>
                    ${p[0]}
                  </button>
                `).join('')}
              </div>
              <div class="wordmatch-col">
                ${rightOrder.map(item => `
                  <button type="button" class="wm-card ${matchedSet.has(item.idx) ? 'matched' : ''}" data-right="${item.idx}" ${matchedSet.has(item.idx) ? 'disabled' : ''}>
                    ${item.text}
                  </button>
                `).join('')}
              </div>
            </div>
            <div id="wm-status" style="font-weight:800; color:#4f46e5; text-align:center;">Chọn 1 thẻ bên TRÁI rồi chạm vào cặp tương ứng bên PHẢI!</div>
          `
        }
      `;

      container.querySelector('#wm-mode').addEventListener('change', e => {
        mode = e.target.value;
        start();
      });
      container.querySelector('#wm-restart').addEventListener('click', start);

      if (finished) return;

      container.querySelectorAll('[data-left]').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.pop();
          selectedLeft = Number(btn.dataset.left);
          renderBoard();
        });
      });

      container.querySelectorAll('[data-right]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (selectedLeft === null) {
            App.toast('Hãy chọn 1 thẻ bên TRÁI trước nhé!', 'info');
            return;
          }
          const rightIdx = Number(btn.dataset.right);
          if (rightIdx === selectedLeft) {
            matchedSet.add(rightIdx);
            score += 15;
            selectedLeft = null;
            SoundFX.correct();
            if (matchedSet.size === roundPairs.length) {
              score += 20; // Round clear bonus!
              pickRound();
            }
            renderBoard();
          } else {
            score = Math.max(0, score - 5);
            selectedLeft = null;
            SoundFX.wrong();
            btn.classList.add('shake-wrong');
            setTimeout(renderBoard, 260);
          }
        });
      });
    }

    function start() {
      clearInterval(timer);
      score = 0;
      timeLeft = 60;
      finished = false;
      pickRound();
      renderBoard();
      timer = setInterval(() => {
        timeLeft--;
        const tEl = container.querySelector('#wm-time');
        if (tEl) tEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timer);
          finished = true;
          SoundFX.win();
          if (score >= 90) App.launchConfetti();
          renderBoard();
          recordScore('wordmatch', score, score >= 75 ? 6 : 2);
        }
      }, 1000);
    }

    start();
    cleanupFn = () => {
      clearInterval(timer);
      finished = true;
    };
  }

  return { init, openGame, close };
})();
