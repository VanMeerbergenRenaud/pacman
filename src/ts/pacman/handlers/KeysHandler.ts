import {Pacman} from "../drawables/Pacman";
import {GameStatus} from "../core/GameStatus";

/**
 * The KeysHandler class manages keyboard events for game control.
 * It tracks key presses and uses Pacman and GameStatus references to adjust game behavior accordingly.
 */
export class KeysHandler {
    private readonly keys: {} = {};
    private lastKey: string;
    private pacman: Pacman;
    private gameStatus: GameStatus;

    /**
     * @param pacman - The Pacman object that the keys will control.
     * @param gameStatus - The GameStatus object to check the game's current status.
     */
    constructor(pacman: Pacman, gameStatus: GameStatus) {
        this.pacman = pacman;
        this.gameStatus = gameStatus;

        // Define the keys and their corresponding actions.
        this.keys = {
            'ArrowUp': {
                pressed: false,
                action: () => {
                    this.pacman.move('up');
                }
            },
            'ArrowDown': {
                pressed: false,
                action: () => {
                    this.pacman.move('down');
                }
            },
            'ArrowLeft': {
                pressed: false,
                action: () => {
                    this.pacman.move('left');
                }
            },
            'ArrowRight': {
                pressed: false,
                action: () => {
                    this.pacman.move('right');
                }
            }
        }

        this.lastKey = '';
    }

    /**
     * This method handles a keyboard event.
     * If the key is recognized, it updates its pressed status in the keys object.
     */
    handleKeyEvent(e: KeyboardEvent, isKeyDown: boolean) {
        if (this.keys[e.key]) {
            if (isKeyDown) {
                this.keys[e.key].pressed = true;
                this.lastKey = e.key;
            }
        } else {
            console.log('Invalid key, only arrow keys are allowed.');
        }
    }

    /**
     * This method adds event listeners for keyup and keydown events.
     */
    keyEvents() {
        window.addEventListener('keyup', (e) => this.handleKeyEvent(e, false));
        window.addEventListener('keydown', (e) => this.handleKeyEvent(e, true));
    }

    /**
     * This method executes the action of the last key pressed.
     * If the game is not paused or finished and the key is still pressed, it executes the action.
     */
    executeActionOfLastKeyPressed() {
        const lastKey = this.lastKey;

        if (this.gameStatus.isPaused && this.gameStatus.isFinished) {
            this.keys[lastKey].pressed = false;
        } else if (this.keys[lastKey] && this.keys[lastKey].pressed) {
            this.keys[lastKey].action();
        }
    }
}