import {settings} from "../core/settings";

/**
 * The FrameHandler class handles the animation frames for the pacman and the ghosts.
 */
export class FrameHandler {
    private step: number;
    private frameCount: number;
    private readonly maxAnimationStep: number;

    constructor(maxAnimationStep: number) {
        this.step = 0;
        this.frameCount = 0;
        this.maxAnimationStep = maxAnimationStep;
    }

    /**
     * This method increments the frame count and resets it when it reaches the maximum frame interval.
     */
    handle() {
        this.frameCount++;

        if (this.frameCount >= settings.ghosts.maxFrameInterval) {
            this.frameCount = 0;

            if (++this.step > this.maxAnimationStep) {
                this.step = 0;
            }
        }

        return this.step;
    }
}