import { Entity } from './entity.js';
import { clamp } from '../utils.js';

export class Player extends Entity {
  constructor(x, y){
    super(x, y);
    this.w = 42; this.h = 42;
    this.speed = 320;
    this.color = '#23d5ab';
    this.shield = false;
  }
  get rect(){ return { x: this.x, y: this.y, w: this.w, h: this.h }; }
  move(dir, dt, w){
    const delta = this.speed * dt;
    if(dir < 0) this.x -= delta;
    if(dir > 0) this.x += delta;
    this.x = clamp(this.x, 0, w - this.w);
  }
  draw(ctx){
    ctx.save();
    ctx.fillStyle = this.shield ? '#9be7ff' : this.color;
    ctx.fillRect(this.x, this.y, this.w, this.h);

    ctx.fillStyle = '#fff';
    ctx.fillRect(this.x + this.w/2 - 2, this.y - 4, 4, 8);
    ctx.restore();
  }
}
