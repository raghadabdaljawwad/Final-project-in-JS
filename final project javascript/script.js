import levelsData from './levels.json' assert { type: 'json' };

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const playerImg = new Image();
playerImg.src = './assets/player.png';

const enemyImg = new Image();
enemyImg.src = './assets/enemy.png';

const bulletImg = new Image();
bulletImg.src = './assets/bullet.png';

let player = { x: 400, y: 500, width: 50, height: 50 };
let bullets = [];
let enemies = levelsData.levels[0].enemies.map(e => ({ ...e, width: 50, height: 50 }));


let keys = {};
window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);


window.addEventListener('keydown', e => {
  if(e.key === ' ') {
    bullets.push({ x: player.x + 20, y: player.y, width: 10, height: 20 });
  }
});


function update() {
  
  if(keys['ArrowLeft']) player.x -= 5;
  if(keys['ArrowRight']) player.x += 5;


  bullets.forEach(b => b.y -= 10);
  bullets = bullets.filter(b => b.y > 0);

 
  bullets.forEach((b, i) => {
    enemies.forEach((e, j) => {
      if(b.x < e.x + e.width && b.x + b.width > e.x &&
         b.y < e.y + e.height && b.y + b.height > e.y){
        enemies.splice(j, 1);
        bullets.splice(i, 1);
      }
    });
  });

  draw();
  requestAnimationFrame(update);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);


  ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);

  
  enemies.forEach(e => ctx.drawImage(enemyImg, e.x, e.y, e.width, e.height));


  bullets.forEach(b => ctx.drawImage(bulletImg, b.x, b.y, b.width, b.height));
}


update();
