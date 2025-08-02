const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const scoreDisplay = document.getElementById("score");

const box = 20;
let score = 0;
let snake, direction, food, gameInterval;

function initGame() {
  score = 0;
  direction = "RIGHT";
  snake = [{ x: 9 * box, y: 10 * box }];
  food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box,
  };
  document.getElementById("score").textContent = "Score: 0";

  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(draw, 200);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snake.forEach((segment, i) => {
    ctx.fillStyle = i === 0 ? "#0f0" : "#0a0";
    ctx.fillRect(segment.x, segment.y, box, box);
  });

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let head = { ...snake[0] };
  if (direction === "LEFT") head.x -= box;
  if (direction === "RIGHT") head.x += box;
  if (direction === "UP") head.y -= box;
  if (direction === "DOWN") head.y += box;

  if (
    head.x < 0 || head.x >= canvas.width ||
    head.y < 0 || head.y >= canvas.height ||
    snake.some(seg => seg.x === head.x && seg.y === head.y)
  ) {
    alert("💀 Game Over! Final Score: " + score);
    location.reload();
  }

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = "Score: " + score;
    food = {
      x: Math.floor(Math.random() * 19 + 1) * box,
      y: Math.floor(Math.random() * 19 + 1) * box,
    };
  } else {
    snake.pop();
  }

  snake.unshift(head);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  canvas.style.display = "block";
  scoreDisplay.style.display = "block";
  initGame();
});

function simulateKey(key) {
  document.dispatchEvent(new KeyboardEvent('keydown', { key }));
}

document.getElementById('up').addEventListener('touchstart', () => simulateKey('ArrowUp'));
document.getElementById('down').addEventListener('touchstart', () => simulateKey('ArrowDown'));
document.getElementById('left').addEventListener('touchstart', () => simulateKey('ArrowLeft'));
document.getElementById('right').addEventListener('touchstart', () => simulateKey('ArrowRight'));
