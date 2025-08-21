import Game from "./game.js";
import { loadHighScore } from "./storage.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const game = new Game(canvas, ctx);

document.getElementById("highScore").innerText = "High Score: " + loadHighScore();

game.start();
