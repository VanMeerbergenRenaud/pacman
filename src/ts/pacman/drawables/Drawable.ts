/**
 * Drawable is an abstract class that provides a base for all drawable elements in the game.
 * It contains a reference to the canvas, the context of the canvas, and the sprite image.
 */
export abstract class Drawable {
    protected canvas: HTMLCanvasElement;
    protected ctx: CanvasRenderingContext2D;
    protected sprite: HTMLImageElement;

    /**
     * @param canvas - The canvas on which the drawable is drawn.
     * @param ctx - The context of the canvas.
     * @param sprite - The sprite image of the drawable (optional).
     */
    protected constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, sprite?: HTMLImageElement) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.sprite = sprite;
    }
}