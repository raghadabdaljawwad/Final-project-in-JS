import { Entity } from './entity.js';

export class Bullet extends Entity {
  constructor(x, y){
    super(x, y);
    this.w = 4; this.h = 10;
    this.vy = -520; 
  }
  get rect(){ return { x: this.x, y: this.y, w: this.w, h: this.h }; }
  update(dt, ctx){
    this.y += this.vy * dt;
    if(this.y + this.h < 0) this.dead = true;
  }
  draw(ctx){
    ctx.save();
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.restore();
  }
}
