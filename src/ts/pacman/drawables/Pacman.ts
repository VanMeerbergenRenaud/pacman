import {Drawable} from "./Drawable";
import {settings} from "../core/settings";
import {IAnimatable} from "../../framework/types/IAnimatable";
import {Background} from "./Background";
import {GameStatus} from "../core/GameStatus";
import {Ghosts} from "./Ghosts";
import {Score} from "../hud/Score";
import {FrameHandler} from "../handlers/FrameHandler";

/**
 * The Pacman class represents the player's character in the game.
 * It provides methods to draw, update and clear the Pacman as well as moving it and checking for collisions with walls, dots, and ghosts.
 */
export class Pacman extends Drawable implements IAnimatable {
    private gameStatus: GameStatus;
    private background: Background;
    private readonly ghosts: Ghosts;
    private step: number;
    private velocity: { x: number; y: number };
    private direction: string;
    private score: Score;
    private frameHandler: FrameHandler;

    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, sprite: HTMLImageElement, background: Background, gameStatus: GameStatus, ghosts: Ghosts, score: Score) {
        super(canvas, ctx, sprite);
        this.gameStatus = gameStatus;
        this.background = background;
        this.ghosts = ghosts;
        this.step = 0;
        this.velocity = settings.pacman.velocity;
        this.direction = 'right';
        this.score = score;
        this.frameHandler = new FrameHandler(settings.pacman.frames.right.length - 1);
    }

    draw() {
        const frames = {
            'right': settings.pacman.frames.right,
            'left': settings.pacman.frames.left,
            'up': settings.pacman.frames.up,
            'down': settings.pacman.frames.down,
        };

        if (frames[this.direction]) {
            this.ctx.drawImage(
                this.sprite,
                frames[this.direction][this.step].sx,
                frames[this.direction][this.step].sy,
                settings.pacman.width,
                settings.pacman.height,
                settings.pacman.x,
                settings.pacman.y,
                settings.pacman.width,
                settings.pacman.height,
            );
        }
    }

    update() {
        this.step = this.frameHandler.handle();

        this.checkMapBounds();
        this.checkCollisionWithWalls();
        this.checkCollisionWithDots();
        this.checkCollisionWithGhosts(this.ghosts);
    }

    clear() {}

    /**
     * This method moves the Pacman character in a specific direction.
     */
    move(direction: string) {
        if (this.gameStatus.isPaused) {
            return; // If game is paused, freeze the Pacman
        }

        this.direction = direction;
        switch (direction) {
            case 'right':
                settings.pacman.x += this.velocity.x;
                break;
            case 'left':
                settings.pacman.x -= this.velocity.x;
                break;
            case 'up':
                settings.pacman.y -= this.velocity.y;
                break;
            case 'down':
                settings.pacman.y += this.velocity.y;
                break;
            default:
                console.log('Invalid direction for the pacman');
        }
    }

    /**
     * This method checks if Pacman is within the map bounds.
     * If not, it adjusts Pacman position to the opposite side of the map.
     */
    private checkMapBounds() {
        const mapWidth = this.background.map[0].length * settings.background.img.width;
        const mapHeight = this.background.map.length * settings.background.img.height;

        if (settings.pacman.x < 0) {
            settings.pacman.x = mapWidth - settings.pacman.width;
        } else if (settings.pacman.x + settings.pacman.width > mapWidth) {
            settings.pacman.x = 0;
        }

        if (settings.pacman.y < 0) {
            settings.pacman.y = mapHeight - settings.pacman.height;
        } else if (settings.pacman.y + settings.pacman.height > mapHeight) {
            settings.pacman.y = 0;
        }
    }

    /**
     * This method checks if the Pacman has collided with a wall.
     * If so, it adjusts the Pacman position to prevent it from moving into the wall.
     * @param x - The x-coordinate of the wall.
     * @param y - The y-coordinate of the wall.
     * @param w - The width of the wall.
     * @param h - The height of the wall.
     * @param direction - The direction of the Pacman.
     */
    private checkCollisionWithWall(x: number, y: number, w: number, h: number, direction: string) {
        if (settings.pacman.x < x + w &&
            settings.pacman.y < y + h &&
            settings.pacman.x + settings.pacman.width > x &&
            settings.pacman.y + settings.pacman.height > y) {

            switch (direction) {
                case 'right':
                    settings.pacman.x = x - settings.pacman.width;
                    break;
                case 'left':
                    settings.pacman.x = x + w;
                    break;
                case 'up':
                    settings.pacman.y = y + h;
                    break;
                case 'down':
                    settings.pacman.y = y - settings.pacman.height;
                    break;
                default:
                    console.log('Invalid direction for the pacman');
            }
        }
    }

    /**
     * This method checks if the Pacman has collided with any walls on the map.
     */
    private checkCollisionWithWalls() {
        for (let i = 0; i < this.background.map.length; i++) {
            for (let j = 0; j < this.background.map[i].length; j++) {
                if (this.background.map[i][j] !== '.' && this.background.map[i][j] !== '') {
                    const x = j * settings.background.img.width;
                    const y = i * settings.background.img.height;
                    // If the space between the walls is too small, the pacman will be stuck.
                    // So we need to reduce by 2px the width and height.
                    const w = settings.background.img.width - 2;
                    const h = settings.background.img.height - 2;

                    this.checkCollisionWithWall(x, y, w, h, this.direction);
                }
            }
        }
    }

    /**
     * This method checks if the Pacman has collided with any dots on the map.
     * If so, it removes the dot, increases the score, and checks if the game has been won.
     */
    private checkCollisionWithDots() {
        for (let i = 0; i < this.background.map.length; i++) {
            for (let j = 0; j < this.background.map[i].length; j++) {
                if (this.background.map[i][j] === '.') {
                    const x = j * settings.background.img.width + settings.background.img.width / 2;
                    const y = i * settings.background.img.height + settings.background.img.height / 2;

                    if (settings.pacman.x < x + settings.dots.radius &&
                        settings.pacman.y < y + settings.dots.radius &&
                        settings.pacman.x + settings.pacman.width > x - settings.dots.radius &&
                        settings.pacman.y + settings.pacman.height > y - settings.dots.radius) {

                        this.background.map[i][j] = ''; // remove the circles from the map
                        this.background.clearCircle(i, j);

                        this.score.increaseScore(settings.game.scoreIncrease);
                        this.score.displayScore();

                        this.checkWinCondition();
                    }
                }
            }
        }
    }

    /**
     * This method checks if Pacman has collided with any ghosts.
     * If so, it handles the collision.
     */
    private checkCollisionWithGhosts(ghosts: Ghosts) {
        for (let ghostColor of ghosts.ghostsColor) {
            const ghost = settings.ghosts[ghostColor];
            if (settings.pacman.x < ghost.position.x + settings.ghosts.width &&
                settings.pacman.y < ghost.position.y + settings.ghosts.height &&
                settings.pacman.x + settings.pacman.width > ghost.position.x &&
                settings.pacman.y + settings.pacman.height > ghost.position.y) {

                this.handleGhostCollision();
                break;
            }
        }
    }

    /**
     * This method handles the collision with a ghost.
     * It pauses the game, handles the game status, and logs the collision.
     */
    private handleGhostCollision() {
        this.gameStatus.pauseGame();
        this.gameStatus.handleGameStatus('loseLife');
        console.log('Pacman hit a ghost. Life lost.');
    }

    /**
     * This method checks if all dots have been eaten, which would mean the game is won.
     * @returns Returns true if all dots have been eaten, false otherwise.
     */
    private isWin() {
        for (let i = 0; i < this.background.map.length; i++) {
            for (let j = 0; j < this.background.map[i].length; j++) {
                if (this.background.map[i][j] === '.') {
                    return false; // if there is at least one dot, the game is not won
                }
            }
        }

        return true;
    }

    /**
     * This method checks if the game has been won after eating a dot.
     * If so, it handles the game status.
     */
    private checkWinCondition() {
        if (this.isWin()) {
            this.gameStatus.win = true;
            this.gameStatus.handleGameStatus('winning');
        }
    }
}