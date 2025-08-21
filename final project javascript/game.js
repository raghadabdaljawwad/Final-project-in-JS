import { Player } from './js/entities/player.js';
import { Enemy } from './enemy.js';
import { Bullet } from './js/entities/bullet.js';
import { PowerUp } from './powerup.js';
import { loadLevels } from './levelLoader.js';
import { checkCollision } from './utils.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
document.getElementById('highScore').textContent = highScore;

const player = new Player(canvas.width/2 - 20, canvas.height - 50);
let enemies = [];
let bullets = [];
let powerups = [];
let levels = [];
let currentLevel = 0;

async function init() {
  levels = await loadLevels();
  spawnLevel(currentLevel);
  requestAnimationFrame(gameLoop);
}

function spawnLevel(levelIndex) {
  enemies = levels[levelIndex].enemies.map(e => new Enemy(e.x, e.y, e.speed));
  powerups = levels[levelIndex].powerups?.map(p => new PowerUp(p.x, p.y, p.type)) || [];
}


function activatePowerUp(type) {
  if(type === 'speed') {
    const originalSpeed = player.speed;
    player.speed = 10;
    setTimeout(() => { player.speed = originalSpeed; }, 5000);
  } else if(type === 'shield') {
    player.shield = true;
    setTimeout(() => { player.shield = false; }, 5000);
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  player.draw(ctx);


  bullets.forEach((b, i) => {
    b.update();
    b.draw(ctx);
    enemies.forEach((enemy, j) => {
      if(checkCollision(b, enemy)) {
        enemies.splice(j, 1);
        bullets.splice(i, 1);
        score += 10;
      }
    });
  });

 
  enemies.forEach((enemy, i) => {
    enemy.update();
    enemy.draw(ctx);
    if(checkCollision(player, enemy)) {
      if(!player.shield){
        alert('Game Over! Score: ' + score);
        if(score > highScore) localStorage.setItem('highScore', score);
        location.reload();
      } else {
        enemies.splice(i, 1);
      }
    }
  });


  powerups.forEach((p, i) => {
    p.update();
    p.draw(ctx);
    if(checkCollision(player, p)) {
      activatePowerUp(p.type);
      powerups.splice(i, 1);
    }
  });

  document.getElementById('score').textContent = score;
  requestAnimationFrame(gameLoop);
}


document.addEventListener('keydown', e => {
  if(e.key === 'ArrowLeft') player.move('left', canvas.width);
  if(e.key === 'ArrowRight') player.move('right', canvas.width);
  if(e.key === ' ') bullets.push(new Bullet(player.x + player.width/2 - 2, player.y));
});

init();
