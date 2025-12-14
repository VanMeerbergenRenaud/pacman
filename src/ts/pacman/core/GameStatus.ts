import {IGameStatus} from "../../framework/types/IGameStatus";
import {settings} from "./settings";
import {Popup} from "../overlays/Popup";
import {Lives} from "../hud/Lives";
import {Score} from "../hud/Score";

/**
 * GameStatus represents the current status of the game.
 * It includes whether the game has started, is paused, or is finished.
 * It also keeps track of the player's score, lives, and whether the player has won.
 */
export class GameStatus implements IGameStatus {
    public isStarted: boolean;
    public isPaused: boolean;
    public isFinished: boolean;
    public win: boolean;
    public score: Score;
    public lives: Lives;
    public popup: Popup; // add a modal to display messages to the player

    /**
     * @param score - The player's score.
     * @param lives - The player's lives.
     */
    constructor(score: Score, lives: Lives) {
        this.isStarted = settings.game.isStarted;
        this.isPaused = settings.game.isPaused;
        this.isFinished = settings.game.isFinished;
        this.win = settings.game.win;
        this.score = score;
        this.lives = lives;
        this.popup = new Popup();
    }

    /**
     * This method starts the game.
     */
    startGame() {
        this.isStarted = true;
        this.isFinished = false;
    }

    /**
     * This method pauses the game.
     */
    pauseGame() {
        this.isPaused = true;
        this.showPausePopup();
    }

    /**
     * This method ends the game.
     * Depending on the game status, it shows the appropriate popup.
     */
    endGame() {
        this.isPaused = true;

        if (this.win && this.lives.getLives() > 0) {
            this.showWinPopup();
        } else if (!this.win && this.lives.getLives() > 0) {
            this.showLoseLifePopup();
        } else if (!this.win && this.lives.getLives() === 0) {
            this.showGameOverPopup();
        } else {
            console.log('Invalid game status');
        }
    }

    /**
     * This method restarts the game by reloading the page.
     * Not the best way to restart the game, but it works for now.
     */
    restartGame() {
        window.location.reload();
    }

    /**
     * This method manages the game's current status based on the provided status string.
     * This method is responsible for controlling the game's flow and transitions between different game states.
     *
     * It can be one of the following:
     *      'winning' - The player has won the game.
     *      'losing' - The player has lost the game.
     *      'loseLife' - The player has lost a life.
     *      'onPause' - The game is paused.
     *
     * Any other value is considered invalid.
     */
    handleGameStatus(status: string) {
        switch (status) {
            case 'winning':
                this.win = true;
                this.isFinished = true;
                this.endGame();
                break;

            case 'losing':
                this.win = false;
                this.isFinished = true;
                this.endGame();
                break;

            case 'loseLife':
                this.win = false;
                this.isFinished = true;
                this.loseOneLife();
                this.endGame();
                break;

            case 'onPause':
                this.win = false;
                this.isFinished = false;
                this.pauseGame();
                break;

            default:
                console.log('Invalid game status');
        }
    }

    /**
     * This method decreases the player's lives by one.
     * If the player has no lives left, it handles the game status as 'losing'.
     */
    private loseOneLife() {
        settings.pacman.x = settings.pacman.startPosition.x;
        settings.pacman.y = settings.pacman.startPosition.y;

        this.lives.decreaseLives(1);
        this.lives.displayLives();

        if (this.lives.getLives() === 0) {
            this.handleGameStatus('losing');
        }
    }

    /**
     * This method initializes the buttons for the game and the popups.
     */
    initializeButtons() {
        this.popup.buttons.pause.addEventListener('click', () => this.handleGameStatus('onPause'));

        this.popup.buttons.continue.addEventListener('click', () => this.popup.hidePopup());
        this.popup.buttons.restart.addEventListener('click', () => this.popup.hidePopup());
        this.popup.buttons.next.addEventListener('click', () => this.popup.hidePopup());
    }

    /**
     * This method shows the popup when the player wins the game.
     */
    private showWinPopup() {
        this.popup.showPopup(`Bravo, vous avez gagné avec un score de ${this.score.getScore()} !`, false, false, true);
        this.popup.buttons.next.addEventListener('click', () => {
            this.restartGame();
        });
    }

    /**
     * This method shows the popup when the player loses the game.
     */
    private showGameOverPopup() {
        this.popup.showPopup('Dommage, vous avez perdu !', false, true, false);
        this.popup.buttons.restart.addEventListener('click', () => {
            this.restartGame();
        });
    }

    /**
     * This method shows the popup when the player loses a life.
     */
    private showLoseLifePopup() {
        this.popup.showPopup(`Dommage, vous avez perdu une vie, plus que ${this.lives.getLives()} au compteur !`, false, true, false);
        this.popup.buttons.restart.addEventListener('click', () => {
            this.isPaused = false;
        });
    }

    /**
     * This method shows the popup when the game is paused.
     */
    private showPausePopup() {
        this.popup.showPopup('Jeu en pause', true, false, false);
        this.popup.buttons.continue.addEventListener('click', () => {
            this.isPaused = false;
        });
    }
}