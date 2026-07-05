import Game from './core/Game.js';
import LoadingScene from './scene/LoadingScene.js';
import MainMenu from './scene/MainMenu.js';
import GameScene from './scene/GameScene.js';

window.addEventListener('DOMContentLoaded', () => {
    // 1. Create central coordinator instance
    const game = new Game();

    // 2. Initialize graphics context canvas wrapper
    game.init('gameCanvas');

    // 3. Register Scene modules
    const loadingScene = new LoadingScene(game.eventBus, game.resourceManager);
    const mainMenuScene = new MainMenu(game.eventBus);
    const gameScene = new GameScene(game.eventBus, game.inputManager);

    game.sceneManager.registerScene('loading', loadingScene);
    game.sceneManager.registerScene('main_menu', mainMenuScene);
    game.sceneManager.registerScene('gameplay', gameScene);

    // 4. Trigger initial scene switch to MainMenu
    game.sceneManager.changeScene('main_menu');

    // 5. Start main tick execution loops
    game.start();
});
