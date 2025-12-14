import {Drawable} from "./Drawable";
import {settings} from "../core/settings";
import {IAnimatable} from "../../framework/types/IAnimatable";
import {Circle} from "../../framework/shapes/Circle";

/**
 * Background class represents the game's background.
 * It's including the map of the game and the dots.
 */
export class Background extends Drawable implements IAnimatable {
    readonly map: string[][];

    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
        super(canvas, ctx);

        /**
         * The map is a 2D array that represents the layout of the game's background.
         * Each symbol in the array corresponds to a different element in the game:
         *   'ctl' = corner top left
         *   'ctr' = corner top right
         *   'cbl' = corner bottom left
         *   'cbr' = corner bottom right
         *   '-' = horizontal section
         *   '|' = vertical section
         *   '.' = dot that the player can collect
         *   '' = empty space
        */
        this.map = [
            ['ctl', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', 'ctr', 'ctl', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', 'ctr'],
            ['|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|'],
            ['|', '.', 'ctl', '-', '-', 'ctr', '.', 'ctl', '-', '-', '-', 'ctr', '.', '|', '|', '.', 'ctl', '-', '-', '-', 'ctr', '.', 'ctl', '-', '-', 'ctr', '.', '|'],
            ['|', '.', '|', '', '', '|', '.', '|', '', '', '', '|', '.', '|', '|', '.', '|', '', '', '', '|', '.', '|', '', '', '|', '.', '|'],
            ['|', '.', 'cbl', '-', '-', 'cbr', '.', 'cbl', '-', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', '-', 'cbr', '.', 'cbl', '-', '-', 'cbr', '.', '|'],
            ['|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|'],
            ['|', '.', 'ctl', '-', '-', 'ctr', '.', 'ctl', 'ctr', '.', 'ctl', '-', '-', '-', '-', '-', '-', 'ctr', '.', 'ctl', 'ctr', '.', 'ctl', '-', '-', 'ctr', '.', '|'],
            ['|', '.', 'cbl', '-', '-', 'cbr', '.', '|', '|', '.', 'cbl', '-', '-', 'ctr', 'ctl', '-', '-', 'cbr', '.', '|', '|', '.', 'cbl', '-', '-', 'cbr', '.', '|'],
            ['|', '.', '.', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '.', '.', '|'],
            ['cbl', '-', '-', '-', '-', 'ctr', '.', '|', 'cbl', '-', '-', 'ctr', '.', '|', '|', '.', 'ctl', '-', '-', 'cbr', '|', '.', 'ctl', '-', '-', '-', '-', 'cbr'],
            ['', '', '', '', '', '|', '.', '|', 'ctl', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', 'ctr', '|', '.', '|', '', '', '', '', '', ''],
            ['', '', '', '', '', '|', '.', '|', '|', '.', '.', '.', '.', '', '', '.', '.', '.', '.', '|', '|', '.', '|', '', '', '', '', '', ''],
            ['', '', '', '', '', '|', '.', '|', '|', '.', 'ctl', '-', '-', '', '', '-', '-', 'ctr', '.', '|', '|', '.', '|', '', '', '', '', '', ''],
            ['-', '-', '-', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', '|', '', '', '', '', '', '', '|', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', '-', '-', '-'],
            ['', '', '', '', '', '', '.', '.', '.', '.', '|', '', '', '', '', '', '', '|', '.', '.', '.', '.', '', '', '', '', '', ''],
            ['-', '-', '-', '-', '-', 'ctr', '.', 'ctl', 'ctr', '.', '|', '', '', '', '', '', '', '|', '.', 'ctl', 'ctr', '.', 'ctl', '-', '-', '-', '-', '-'],
            ['', '', '', '', '', '|', '.', '|', '|', '.', 'cbl', '-', '-', '-', '-', '-', '-', 'cbr', '.', '|', '|', '.', '|', '', '', '', '', '', ''],
            ['', '', '', '', '', '|', '.', '|', '|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|', '|', '.', '|', '', '', '', '', '', ''],
            ['', '', '', '', '', '|', '.', '|', '|', '.', 'ctl', '-', '-', '-', '-', '-', '-', 'ctr', '.', '|', '|', '.', '|', '', '', '', '', '', ''],
            ['ctl', '-', '-', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', 'ctr', 'ctl', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', '-', '-', 'ctr'],
            ['|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|'],
            ['|', '.', 'ctl', '-', '-', 'ctr', '.', 'ctl', '-', '-', '-', 'ctr', '.', '|', '|', '.', 'ctl', '-', '-', '-', 'ctr', '.', 'ctl', '-', '-', 'ctr', '.', '|'],
            ['|', '.', 'cbl', '-', 'ctr', '|', '.', 'cbl', '-', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', '-', 'cbr', '.', '|', 'ctl', '-', 'cbr', '.', '|'],
            ['|', '.', '.', '.', '|', '|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|', '|', '.', '.', '.', '|'],
            ['cbl', '-', 'ctr', '.', '|', '|', '.', 'ctl', 'ctr', '.', 'ctl', '-', '-', '-', '-', '-', '-', 'ctr', '.', 'ctl', 'ctr', '.', '|', '|', '.', 'ctl', '-', 'cbr'],
            ['ctl', '-', 'cbr', '.', 'cbl', 'cbr', '.', '|', '|', '.', 'cbl', '-', '-', 'ctr', 'ctl', '-', '-', 'cbr', '.', '|', '|', '.', 'cbl', 'cbr', '.', 'cbl', '-', 'ctr'],
            ['|', '.', '.', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '|', '|', '.', '.', '.', '.', '.', '.', '|'],
            ['|', '.', 'ctl', '-', '-', '-', '-', 'cbr', 'cbl', '-', '-', 'ctr', '.', '|', '|', '.', 'ctl', '-', '-', 'cbr', 'cbl', '-', '-', '-', '-', 'ctr', '.', '|'],
            ['|', '.', 'cbl', '-', '-', '-', '-', '-', '-', '-', '-', 'cbr', '.', 'cbl', 'cbr', '.', 'cbl', '-', '-', '-', '-', '-', '-', '-', '-', 'cbr', '.', '|'],
            ['|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|'],
            ['cbl', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', '-', 'cbr'],
        ];
    }

    draw() {
        for (let i = 0; i < this.map.length; i++) {
            for (let j = 0; j < this.map[i].length; j++) {
                this.drawCircle(this.map[i][j], j, i);
            }
        }
    }

    update() {}

    clear() {}

    /**
     * This method is invoked whenever the game map contains a dot ('.').
     * Each dot on the map corresponds to a circle on the canvas.
     */
    drawCircle(symbol: string, x: number, y: number) {
        if (symbol === '.') {
            const circle = new Circle(
                this.ctx,
                settings.dots.color,
                {
                    x: x * settings.background.img.width + settings.background.img.width / 2,
                    y: y * settings.background.img.height + settings.background.img.height / 2
                },
                settings.dots.degree,
                settings.dots.radius,
                true
            );
            circle.draw();
        }
    }

    /**
     * This method is invoked whenever the player passes over a dot ('.').
     * It clears the circle from the canvas.
     */
    clearCircle(i: number, j: number) {
        const x = j * settings.background.img.width;
        const y = i * settings.background.img.height;
        const w = settings.background.img.width;
        const h = settings.background.img.height;

        this.ctx.clearRect(x, y, w, h);
    }
}