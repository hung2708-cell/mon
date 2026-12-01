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

  function openGame(gameId) {
    stopCurrent();
    const modal = document.getElementById('game-modal');
    const titleEl = document.getElementById('modal-game-title');
    const bodyEl = document.getElementById('modal-game-body');
    modal.classList.remove('hidden');

    if (gameId === 'memory') {
      titleEl.textContent = '🃏 Lật Thẻ Trí Nhớ';
      startMemoryGame(bodyEl);
    } else if (gameId === 'catcher') {
      titleEl.textContent = '⭐ Hứng Sao Vũ Trụ';
      startCatcherGame(bodyEl);
    } else if (gameId === 'mole') {
      titleEl.textContent = '🐹 Đập Chuột Nhanh Tay';
      startMoleGame(bodyEl);
    } else if (gameId === 'snake') {
      titleEl.textContent = '🐍 Rắn Săn Táo';
      startSnakeGame(bodyEl);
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

  // ==================== 1. MEMORY MATCH ====================
  function startMemoryGame(container) {
    let theme = 'animals';

    const themes = {
      animals: [
        ['🐶', '🐶'], ['🐱', '🐱'], ['🐼', '🐼'],
        ['🦁', '🦁'], ['🦊', '🦊'], ['🐸', '🐸']
      ],
      english: [
        ['Cat', '🐱 Mèo'], ['Dog', '🐶 Chó'], ['Sun', '☀️ Mặt trời'],
        ['Apple', '🍎 Táo'], ['Star', '⭐ Sao'], ['Book', '📘 Sách']
      ],
      math: [
        ['3 + 4', '7'], ['6 × 2', '12'], ['15 − 6', '9'],
        ['8 × 5', '40'], ['20 : 4', '5'], ['9 + 9', '18']
      ]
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

  return { init, openGame, close };
})();
