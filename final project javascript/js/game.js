import { bus } from './eventBus.js';
import { Factory } from './factory.js';
import { loadLevels } from './levelLoader.js';
import { getHighScore, setHighScore } from './storage.js';
import { circleRectCollide, rectsOverlap, now } from './utils.js';
import { Player } from './entities/player.js';
import { Bullet } from './entities/bullet.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const ui = {
  score: document.getElementById('score'),
  high: document.getElementById('highScore'),
  level: document.getElementById('level'),
  startOverlay: document.getElementById('overlay'),
  gameOver: document.getElementById('gameover'),
  finalScore: document.getElementById('finalScore'),
  finalHigh: document.getElementById('finalHigh'),
  btnStart: document.getElementById('btnStart'),
  btnRestart: document.getElementById('btnRestart')
};


let running = false;
let score = 0, highScore = getHighScore();
let levelIndex = 0, levels = [];
let entities = []; 
let bullets = [];
let player;
let inputDir = 0;
let lastShot = 0;


const SHOOT_BASE_DELAY = 260;

let shootDelay = SHOOT_BASE_DELAY;


ui.high.textContent = highScore;


(async function bootstrap(){
  try{
    const [lvls] = await Promise.all([
      loadLevels(),
      
      new Promise(res => setTimeout(res, 0))
    ]);
    levels = lvls;
    setupStartUI();
  }catch(e){
    console.error(e);
    alert('Failed to initialize game. See console.');
  }
})();

function setupStartUI(){
  ui.startOverlay.classList.add('show');
  ui.btnStart.onclick = () => {
    ui.startOverlay.classList.remove('show');
    startGame();
  };
  ui.btnRestart.onclick = () => {
    ui.gameOver.classList.remove('show');
    startGame();
  };
}

function startGame(){
  
  running = true;
  score = 0;
  levelIndex = 0;
  bullets.length = 0;
  entities.length = 0;
  player = new Player(canvas.width/2 - 21, canvas.height - 70);
  player.shootDelay = SHOOT_BASE_DELAY; 

  loadLevel(levelIndex);
  ui.level.textContent = levelIndex + 1;
  lastTime = now();
  requestAnimationFrame(loop);
}


function loadLevel(i){
  entities.length = 0;
  const lvl = levels[i] || levels[levels.length - 1];
  (lvl.balls || []).forEach(cfg => entities.push(Factory.ball(cfg)));
  (lvl.powerups || []).forEach(cfg => entities.push(Factory.powerup(cfg)));
}


bus.on('score:add', v => {
  score += v;
  ui.score.textContent = score;
  if(score > highScore){
    highScore = score;
    ui.high.textContent = highScore;
  }
});

bus.on('level:clear', () => {
  levelIndex++;
  if(levelIndex >= levels.length){

    levelIndex = 0;
  }
  loadLevel(levelIndex);
  ui.level.textContent = levelIndex + 1;
});

bus.on('game:over', () => {
  running = false;
  if(score > getHighScore()) setHighScore(score);
  ui.finalScore.textContent = score;
  ui.finalHigh.textContent = Math.max(score, getHighScore());
  ui.gameOver.classList.add('show');
});


addEventListener('keydown', e => {
  if(e.key === 'ArrowLeft') inputDir = -1;
  if(e.key === 'ArrowRight') inputDir = 1;
  if(e.code === 'Space') tryShoot(); 
});
addEventListener('keyup', e => {
  if((e.key === 'ArrowLeft' && inputDir < 0) || (e.key === 'ArrowRight' && inputDir > 0)) inputDir = 0;
});

function tryShoot(){
  const t = now();
  const delay = player.shootDelay ?? shootDelay;
  if(t - lastShot < delay) return;
  lastShot = t;

  const bx = player.x + player.w/2 - 2;
  const by = player.y - 10;
  bullets.push(new Bullet(bx, by));
}


let lastTime = 0;
function loop(ts){
  if(!running) return;
  const dt = Math.min(0.033, (ts - lastTime) / 1000);
  lastTime = ts;

  
  player.move(inputDir, dt, canvas.width);
  entities.forEach(e => e.update(dt, ctx));
  bullets.forEach(b => b.update(dt, ctx));


  for(let i = entities.length - 1; i >= 0; i--){
    const e = entities[i];

    if(e.r){
      for(let j = bullets.length - 1; j >= 0; j--){
        const b = bullets[j];
        if(rectsOverlap(b.rect, e.bbox)){
          entities.splice(i,1);
          bullets.splice(j,1);
          bus.emit('score:add', 10);
          break;
        }
      }

      if(circleRectCollide(e.x, e.y, e.r, player.x, player.y, player.w, player.h)){
        if(player.shield){

          entities.splice(i,1);
        }else{
          bus.emit('game:over');
          render(); 
          return;
        }
      }
    }else if(e.rect){ 
      if(rectsOverlap(player, e.rect)){
      
        const cancel = e.apply(player, 5000);

        e.dead = true;
      }
    }
  }

  // تنظيف الكائنات الميتة
  entities = entities.filter(e => !e.dead);
  bullets = bullets.filter(b => !b.dead);

  // إن انتهت كل الكرات → المستوى التالي
  if(!entities.some(e => e.r)){ // لا توجد كرات
    bus.emit('level:clear');
  }

  // رسم
  render();
  requestAnimationFrame(loop);
}

function render(){
  ctx.clearRect(0,0,canvas.width, canvas.height);

  // خلفية نجوم سريعة
  drawStarField(ctx);

  // رسم الكائنات
  player.draw(ctx);
  entities.forEach(e => e.draw(ctx));
  bullets.forEach(b => b.draw(ctx));
}

// خلفية بسيطة
let starSeed = 0;
function drawStarField(ctx){
  const { width:w, height:h } = ctx.canvas;
  starSeed += 1;
  ctx.save();
  ctx.globalAlpha = 0.6;
  for(let i=0;i<120;i++){
    const x = (i*73 + starSeed*0.9) % w;
    const y = (i*131 + starSeed*1.3) % h;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();
}

// كي تعمل rectsOverlap مع player بسهولة
Object.defineProperties(player || {}, {
  x: { get(){ return this._x; }, set(v){ this._x = v; } },
  y: { get(){ return this._y; }, set(v){ this._y = v; } },
  w: { get(){ return this._w; }, set(v){ this._w = v; } },
  h: { get(){ return this._h; }, set(v){ this._h = v; } }
});
