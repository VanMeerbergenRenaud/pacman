import {settings} from "../core/settings";
import {IAnimatable} from "../../framework/types/IAnimatable";
import {GameStatus} from "../core/GameStatus";
import {Drawable} from "./Drawable";
import {Background} from "./Background";
import {Random} from "../../framework/helpers/Random";
import {FrameHandler} from "../handlers/FrameHandler";

/**
 * The Ghosts class represents the four different ghosts in the game.
 * It provides methods to draw, update and clear the ghosts as well as moving them and checking for collisions with walls.
 */
export class Ghosts extends Drawable implements IAnimatable {
    private gameStatus: GameStatus;
    private background: Background;
    private direction: string;
    private step: number;
    public ghostsColor: string[];
    private frameHandler: FrameHandler;

    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, sprite: HTMLImageElement, background: Background, gameStatus: GameStatus) {
        super(canvas, ctx, sprite);
        this.background = background;
        this.step = 0;
        this.direction = 'right';
        this.ghostsColor = settings.ghosts.colors;
        this.gameStatus = gameStatus;
        this.frameHandler = new FrameHandler(settings.ghosts.red.frames.right.length - 1);
    }

    draw() {
        for (const ghostColor of this.ghostsColor) {
            const frames = {
                'right': settings.ghosts[ghostColor].frames.right,
                'left': settings.ghosts[ghostColor].frames.left,
                'up': settings.ghosts[ghostColor].frames.up,
                'down': settings.ghosts[ghostColor].frames.down,
            };

            this.direction = settings.ghosts[ghostColor].direction;

            if (frames[this.direction]) {
                this.ctx.drawImage(
                    this.sprite,
                    frames[this.direction][this.step].sx,
                    frames[this.direction][this.step].sy,
                    settings.ghosts.width,
                    settings.ghosts.height,
                    settings.ghosts[ghostColor].position.x,
                    settings.ghosts[ghostColor].position.y,
                    settings.ghosts.width,
                    settings.ghosts.height,
                );
            }
        }
    }

    update() {
        if (this.gameStatus.isPaused) {
            return;
        }

        this.step = this.frameHandler.handle();
        this.moveGhosts();
        this.checkCollisionWithWalls();
    }

    clear() {}

    /**
     * This method moves the ghosts in their current direction.
     * It updates the position of each ghost based on their direction and speed.
     */
    private moveGhosts() {
        for (let ghostColor of this.ghostsColor) {
            this.direction = settings.ghosts[ghostColor].direction;

            switch (this.direction) {
                case 'right':
                    settings.ghosts[ghostColor].position.x += settings.ghosts.speed;
                    break;
                case 'left':
                    settings.ghosts[ghostColor].position.x -= settings.ghosts.speed;
                    break;
                case 'up':
                    settings.ghosts[ghostColor].position.y -= settings.ghosts.speed;
                    break;
                case 'down':
                    settings.ghosts[ghostColor].position.y += settings.ghosts.speed;
                    break;
                default:
                    console.log('Invalid direction for the ghost');
            }
        }
    }

    /**
     * This method checks for collisions between the ghosts and the walls.
     * If a ghost is about to hit a wall, it changes its direction to a random direction that is not blocked by another wall.
     */
    private checkCollisionWithWalls() {
        for (let ghostColor of this.ghostsColor) {
            const ghost = settings.ghosts[ghostColor];
            const x = ghost.position.x;
            const y = ghost.position.y;
            const direction = ghost.direction;

            switch (direction) {
                case 'right':
                    if (this.isWall(x + settings.ghosts.speed + settings.ghosts.width, y + settings.ghosts.height / 2)) {
                        ghost.direction = Random.getRandomDirection(['left', 'down']);
                    }
                    break;
                case 'left':
                    if (this.isWall(x - settings.ghosts.speed, y + settings.ghosts.height / 2)) {
                        ghost.direction = Random.getRandomDirection(['right', 'up']);
                    }
                    break;
                case 'up':
                    if (this.isWall(x + settings.ghosts.width / 2, y - settings.ghosts.speed)) {
                        ghost.direction = Random.getRandomDirection(['left', 'down']);
                    }
                    break;
                case 'down':
                    if (this.isWall(x + settings.ghosts.width / 2, y + settings.ghosts.speed + settings.ghosts.height)) {
                        ghost.direction = Random.getRandomDirection(['right', 'up']);
                    }
                    break;
                default:
                    console.log('Invalid direction');
            }
        }
    }

    /**
     * This method checks if a given position is a wall.
     * It uses the background map to determine if the position is a wall.
     * @param x - The x-coordinate of the position.
     * @param y - The y-coordinate of the position.
     * @returns True if the position is a wall, false otherwise.
     */
    private isWall(x: number, y: number) {
        const map = this.background.map;
        const i = Math.floor(y / settings.background.img.height);
        const j = Math.floor(x / settings.background.img.width);

        return map[i][j] !== '.' && map[i][j] !== '';
    }
}