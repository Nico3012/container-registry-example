import { initAmbientStarfield, initGlobalUI, initCommandPalette } from "./js/ui.js";
import { initHero3D } from "./js/hero3d.js";
import { initScaleExplorer } from "./js/scale.js";
import { initAtlas } from "./js/atlas.js";
import { initBlackHoleLab } from "./js/blackhole.js";
import { initOrrery } from "./js/orrery.js";
import { initSlingshotGame } from "./js/game.js";
import { initQuiz } from "./js/quiz.js";

// Boot all independent cosmic modules
initAmbientStarfield();
initGlobalUI();
initCommandPalette();
initHero3D();
initScaleExplorer();
initAtlas();
initBlackHoleLab();
initOrrery();
initSlingshotGame();
initQuiz();
