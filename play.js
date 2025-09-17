
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let gridSize = 25;
let snake = [{ x: 5, y: 5 }];
let direction = { x: 1, y: 0 };
let food = randomPosition();
let obstacles = generateObstacles(30); // harder with more obstacles
let score = 0;
let gameInterval;

// 🎨 Colors
const snakeColor = "#4CAF50";
const snakeHeadColor = "#2E7D32";
const foodColor = "red";
const obstacleColor = "#555"; // dark gray blocks

// 🎮 Start game loop
gameInterval = setInterval(gameLoop, 100);

// 🎮 Keyboard controls
window.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && direction.y === 0) direction = { x: 0, y: -1 };
  else if (e.key === "ArrowDown" && direction.y === 0) direction = { x: 0, y: 1 };
  else if (e.key === "ArrowLeft" && direction.x === 0) direction = { x: -1, y: 0 };
  else if (e.key === "ArrowRight" && direction.x === 0) direction = { x: 1, y: 0 };
});

// 📱 Mobile controls
document.getElementById("upBtn").addEventListener("click", () => {
  if (direction.y === 0) direction = { x: 0, y: -1 };
});
document.getElementById("downBtn").addEventListener("click", () => {
  if (direction.y === 0) direction = { x: 0, y: 1 };
});
document.getElementById("leftBtn").addEventListener("click", () => {
  if (direction.x === 0) direction = { x: -1, y: 0 };
});
document.getElementById("rightBtn").addEventListener("click", () => {
  if (direction.x === 0) direction = { x: 1, y: 0 };
});

// 🍎 Random position generator
function randomPosition() {
  return {
    x: Math.floor(Math.random() * (canvas.width / gridSize)),
    y: Math.floor(Math.random() * (canvas.height / gridSize))
  };
}

// 🚧 Generate obstacles
function generateObstacles(count) {
  let obs = [];
  for (let i = 0; i < count; i++) {
    obs.push(randomPosition());
  }
  return obs;
}

// 🕹️ Main game loop
function gameLoop() {
  let head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Check wall collision
  if (
    head.x < 0 || head.y < 0 ||
    head.x >= canvas.width / gridSize ||
    head.y >= canvas.height / gridSize
  ) return gameOver();

  // Check self collision
  if (snake.some((s, i) => i !== 0 && s.x === head.x && s.y === head.y)) return gameOver();

  // Check obstacle collision
  if (obstacles.some(o => o.x === head.x && o.y === head.y)) return gameOver();

  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    score++;
    document.getElementById("score").innerText = "Score: " + score;
    food = randomPosition();
  } else {
    snake.pop();
  }

  drawGame();
}

// 🎨 Draw everything
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw food
  ctx.fillStyle = foodColor;
  ctx.beginPath();
  ctx.arc(food.x * gridSize + gridSize / 2, food.y * gridSize + gridSize / 2, gridSize / 2.5, 0, 2 * Math.PI);
  ctx.fill();

  // Draw obstacles
  ctx.fillStyle = obstacleColor;
  obstacles.forEach(o => {
    ctx.fillRect(o.x * gridSize, o.y * gridSize, gridSize, gridSize);
  });

  // Draw snake
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? snakeHeadColor : snakeColor;
    ctx.fillRect(s.x * gridSize, s.y * gridSize, gridSize, gridSize);
  });
}

// ❌ Game Over
function gameOver() {
  clearInterval(gameInterval);

  let scores = JSON.parse(localStorage.getItem("snakeScores")) || [];
  let lowestTop5 = scores.length < 5 ? 0 : scores[scores.length - 1].score;

  if (score > lowestTop5) {
    let name = prompt("🎉 New High Score! Enter your name:");
    if (name) {
      scores.push({ name, score });
      scores.sort((a, b) => b.score - a.score);
      scores = scores.slice(0, 5); // Keep top 5
      localStorage.setItem("snakeScores", JSON.stringify(scores));
    }
    window.location.href = "scoreboard.html";
  } else {
    alert("Game Over! Your Score: " + score);
    window.location.href = "index.html";
  }
}
