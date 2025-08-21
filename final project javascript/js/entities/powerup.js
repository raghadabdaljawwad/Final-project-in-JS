import { Entity } from './entity.js';

export class PowerUp extends Entity {
  constructor(x, y, type='rapid'){
    super(x, y);
    this.type = type;         // 'rapid' | 'shield'
    this.w = 18; this.h = 18;
    this.vy = 140;
  }
  get rect(){ return { x: this.x, y: this.y, w: this.w, h: this.h }; }
  update(dt, ctx){
    this.y += this.vy * dt;
    if(this.y > ctx.canvas.height + 40) this.dead = true;
  }
  draw(ctx){
    ctx.save();
    ctx.fillStyle = this.type === 'shield' ? '#9be7ff' : '#7CFC00';
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.restore();
  }

  /**
   * تفعيل مؤقت باستخدام Closure
   * يعيد دالة "تعطيل" تلقائياً بعد المدة
   */
  apply(player, durationMs=5000){
    if(this.type === 'rapid'){
      const originalDelay = player.shootDelay;
      player.shootDelay = 120;
      const timer = setTimeout(() => { player.shootDelay = originalDelay; }, durationMs);
      return () => clearTimeout(timer);
    }
    if(this.type === 'shield'){
      player.shield = true;
      const timer = setTimeout(() => { player.shield = false; }, durationMs);
      return () => clearTimeout(timer);
    }
    return () => {};
  }
}
