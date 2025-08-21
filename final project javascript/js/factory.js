import { Ball } from './entities/ball.js';
import { PowerUp } from './entities/powerup.js';

export const Factory = {
  ball: (cfg) => new Ball(cfg.x, cfg.y, cfg.speed, cfg.radius),
  powerup: (cfg) => new PowerUp(cfg.x, cfg.y, cfg.type)
};
