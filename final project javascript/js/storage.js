const KEY = 'star_runner_highscore';
export const getHighScore = () => Number(localStorage.getItem(KEY) || 0);
export const setHighScore = v => localStorage.setItem(KEY, String(v));
