import { Entity } from './entity.js';

export class Ball extends Entity {
  constructor(x, y, speed=2, radius=16){
    super(x, y);
    this.vy = speed * 60; 
    this.r = radius;
    this.color = '#ff5d6c';
  }
  draw(ctx){
    ctx.save();
    const g = ctx.createRadialGradient(this.x, this.y, 4, this.x, this.y, this.r);
    g.addColorStop(0, '#fff');
    g.addColorStop(1, this.color);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2); ctx.fill();
    ctx.restore();
  }
  update(dt, ctx){
    this.y += this.vy * dt;
  
    if(this.y - this.r > ctx.canvas.height){
      this.y = -this.r - Math.random()*200;
    }
  }
  get bbox(){
    return { x: this.x - this.r, y: this.y - this.r, w: this.r*2, h: this.r*2 };
  }
}
