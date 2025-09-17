// Game configuration
const tileCount = 24; // Grid is tileCount x tileCount
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const pauseBtn = document.getElementById('btn-pause');
const resetBtn = document.getElementById('btn-reset');
const speedRange = document.getElementById('speed');
const speedLabel = document.getElementById('speed-label');

const tileSize = Math.floor(canvas.width / tileCount);

// Game state
let snake = [{ x: 12, y: 12 }];
let direction = { x: 1, y: 0 }; // moving right initially
let nextDirection = { x: 1, y: 0 };
let food = spawnFood();
let isPaused = false;
let isGameOver = false;
let currentScore = 0;
let bestScore = Number(localStorage.getItem('snake.best') || '0');
bestEl.textContent = String(bestScore);

// Speed handling: value is ticks per second (game steps per second)
let ticksPerSecond = Number(speedRange.value);
let lastTickTime = 0;
speedLabel.textContent = String(ticksPerSecond);

// Input handling
window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (key === 'p') {
    togglePause();
    return;
  }
  if (key === 'r') {
    resetGame();
    return;
  }
  if (['arrowup', 'w'].includes(key)) setDirection(0, -1);
  else if (['arrowdown', 's'].includes(key)) setDirection(0, 1);
  else if (['arrowleft', 'a'].includes(key)) setDirection(-1, 0);
  else if (['arrowright', 'd'].includes(key)) setDirection(1, 0);
});

pauseBtn.addEventListener('click', togglePause);
resetBtn.addEventListener('click', resetGame);
speedRange.addEventListener('input', () => {
  ticksPerSecond = Number(speedRange.value);
  speedLabel.textContent = String(ticksPerSecond);
});

function setDirection(x, y) {
  if (isGameOver) return;
  // prevent reversing into self: only allow if not directly opposite of current direction
  const opposite = (nextDirection.x === -x && nextDirection.y === -y);
  if (!opposite) {
    nextDirection = { x, y };
  }
}

function togglePause() {
  if (isGameOver) return;
  isPaused = !isPaused;
  pauseBtn.setAttribute('aria-pressed', String(isPaused));
  pauseBtn.textContent = isPaused ? 'Pokračovat' : 'Pauza';
}

function resetGame() {
  snake = [{ x: 12, y: 12 }];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  food = spawnFood();
  isPaused = false;
  isGameOver = false;
  currentScore = 0;
  scoreEl.textContent = '0';
  pauseBtn.setAttribute('aria-pressed', 'false');
  pauseBtn.textContent = 'Pauza';
}

function spawnFood() {
  while (true) {
    const candidate = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount),
    };
    if (!snake.some((s) => s.x === candidate.x && s.y === candidate.y)) {
      return candidate;
    }
  }
}

function gameStep() {
  if (isPaused || isGameOver) return;
  direction = nextDirection;

  // compute new head position
  const newHead = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  // collision with walls
  if (newHead.x < 0 || newHead.y < 0 || newHead.x >= tileCount || newHead.y >= tileCount) {
    return gameOver();
  }
  // collision with self
  if (snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
    return gameOver();
  }

  // move snake
  snake.unshift(newHead);

  // check food
  if (newHead.x === food.x && newHead.y === food.y) {
    currentScore += 1;
    scoreEl.textContent = String(currentScore);
    if (currentScore > bestScore) {
      bestScore = currentScore;
      bestEl.textContent = String(bestScore);
      localStorage.setItem('snake.best', String(bestScore));
    }
    food = spawnFood();
  } else {
    snake.pop();
  }
}

function gameOver() {
  isGameOver = true;
}

function draw() {
  // background
  ctx.fillStyle = '#101418';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // grid (subtle)
  ctx.strokeStyle = '#1b2229';
  ctx.lineWidth = 1;
  for (let i = 1; i < tileCount; i++) {
    const p = i * tileSize + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(canvas.width, p);
    ctx.stroke();
  }

  // food
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(food.x * tileSize, food.y * tileSize, tileSize, tileSize);

  // snake
  for (let i = 0; i < snake.length; i++) {
    const s = snake[i];
    const isHead = i === 0;
    ctx.fillStyle = isHead ? '#34d399' : '#10b981';
    ctx.fillRect(s.x * tileSize, s.y * tileSize, tileSize, tileSize);
  }

  if (isGameOver) {
    drawOverlay('Konec hry', 'Stiskni R pro restart');
  } else if (isPaused) {
    drawOverlay('Pauza', 'Stiskni P pro pokračování');
  }
}

function drawOverlay(title, subtitle) {
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#e5e7eb';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 32px system-ui, -apple-system, Segoe UI, Roboto, Ubuntu';
  ctx.fillText(title, canvas.width / 2, canvas.height / 2 - 16);
  ctx.font = '16px system-ui, -apple-system, Segoe UI, Roboto, Ubuntu';
  ctx.fillText(subtitle, canvas.width / 2, canvas.height / 2 + 16);
}

function loop(timestamp) {
  const msPerTick = 1000 / ticksPerSecond;
  if (!lastTickTime) lastTickTime = timestamp;
  const delta = timestamp - lastTickTime;
  if (delta >= msPerTick) {
    lastTickTime = timestamp;
    gameStep();
  }
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

