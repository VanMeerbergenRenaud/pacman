import {Shape} from "./Shape";
import {IColor} from "../types/IColor";
import {IPosition} from "../types/IPosition";
import {ICircle} from "../types/ICircle";

export class Circle extends Shape implements ICircle {
    public readonly radius: number;

    constructor(ctx: CanvasRenderingContext2D, color: IColor, position: IPosition, degree: number, radius: number, isFilled: boolean = true) {
        super(ctx, color, position, degree, isFilled);
        this.radius = radius;
    }

    public draw() {
        this.ctx.beginPath();
        this.ctx.arc(this.position.x, this.position.y, this.radius, 0, 2 * Math.PI);
        this.ctx.closePath();
        this.fillOrStroke();
    }
}