import { settings } from "./settings";
import { IAnimatable } from "../../framework/types/IAnimatable";
import { GameStatus } from "./GameStatus";
import { KeysHandler } from "../handlers/KeysHandler";
import { Pacman } from "../drawables/Pacman";
import { Background } from "../drawables/Background";
import { Ghosts } from "../drawables/Ghosts";
import { Score } from "../hud/Score";
import { Lives } from "../hud/Lives";

/**
 * The Game class represents the main game logic for a Pacman game.
 * It handles the initialization of the game, loading of game elements, and the game loop.
 */
export class Game {
    private backgroundCanvas: HTMLCanvasElement;
    private backgroundCtx: CanvasRenderingContext2D;
    private gameCanvas: HTMLCanvasElement;
    private gameCtx: CanvasRenderingContext2D;
    private sprite: HTMLImageElement;
    private originalBackground: HTMLImageElement;
    private drawables: IAnimatable[] = [];
    private readonly gameStatus: GameStatus;
    private keysHandler: KeysHandler;
    private background: Background;
    private pacman: Pacman;
    private ghosts: Ghosts;
    private readonly score: Score;
    private readonly lives: Lives;

    /**
     * The constructor initializes the game status, score, and lives.
     * It also initializes the start screen.
     */
    constructor() {
        this.score = new Score(settings.game.scoreInit);
        this.lives = new Lives(settings.game.lives);
        this.gameStatus = new GameStatus(this.score, this.lives);

        this.initializeStartScreen();
    }

    /**
     * This method initializes the start screen and adds a click event listener to it.
     * When the start screen is clicked, it is hidden and the game elements are loaded.
     */
    private initializeStartScreen() {
        const startScreen = document.getElementById('start-screen');
        const canvasContainer = document.getElementById('canvas-container');

        startScreen.addEventListener('click', () => {
            canvasContainer.classList.remove('hidden');
            startScreen.classList.add('hidden');

            this.gameStatus.startGame();

            if (this.gameStatus.isStarted) {
                this.loadGameElements();
            }
        });
    }

    /**
     * This method loads the game elements by setting up the canvases, loading the images,
     * initializing the drawable objects, and initializing the game buttons.
     */
    private loadGameElements() {
        this.setupCanvases();
        this.loadImages();
        this.initializeDrawables();
        this.gameStatus.initializeButtons();
    }

    /**
     * This method sets up the game and background canvases and their contexts.
     */
    private setupCanvases() {
        this.gameCanvas = document.getElementById(settings.canvas.gameID) as HTMLCanvasElement;
        this.gameCtx = this.gameCanvas.getContext('2d') as CanvasRenderingContext2D;

        this.backgroundCanvas = document.getElementById(settings.canvas.backgroundID) as HTMLCanvasElement;
        this.backgroundCtx = this.backgroundCanvas.getContext('2d') as CanvasRenderingContext2D;
    }

    /**
     * This method loads the background and sprite images and adds load event listeners to them.
     * When the images are loaded, the game elements are drawn and the game loop is started.
     */
    private loadImages() {
        this.originalBackground = new Image();
        this.originalBackground.src = './src/img/sprites/background.png';

        this.originalBackground.addEventListener('load', () => {
            this.backgroundCtx.drawImage(this.originalBackground, 0, 0, this.backgroundCanvas.width, this.backgroundCanvas.height);
            this.background.draw();
        });

        this.sprite = new Image();
        this.sprite.src = './src/img/sprites/sprite.png';

        this.sprite.addEventListener('load', () => {
            this.keysHandler.keyEvents();
            this.animate();
        });
    }

    /**
     * This method initializes the drawable objects (background, ghosts, and pacman) and the keys handler.
     */
    private initializeDrawables() {
        this.background = new Background(this.backgroundCanvas, this.backgroundCtx);
        this.ghosts = new Ghosts(this.gameCanvas, this.gameCtx, this.sprite, this.background, this.gameStatus);
        this.pacman = new Pacman(this.gameCanvas, this.gameCtx, this.sprite, this.background, this.gameStatus, this.ghosts, this.score);

        this.drawables = [
            this.ghosts,
            this.pacman,
        ];

        this.keysHandler = new KeysHandler(this.pacman, this.gameStatus);
    }

    /**
     * This method represents the game loop.
     * It clears the game canvas, draws and updates the drawable objects, and executes the action of the last key pressed.
     */
    private animate() {
        window.requestAnimationFrame(this.animate.bind(this));
        this.gameCtx.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

        this.drawables.forEach((drawable) => {
            drawable.draw();
            drawable.update();
        });

        this.keysHandler.executeActionOfLastKeyPressed();
    }
}
