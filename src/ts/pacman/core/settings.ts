import {Rgb} from "../../framework/colors/Rgb";

/**
 * The settings object contains all the configuration for the Pacman game.
 */
export const settings = {
    canvas: {
        gameID: 'game',
        backgroundID: 'background',
    },
    background: {
        img: {
            width: 20,
            height: 20,
        },
    },
    game: {
        isStarted: false,
        isFinished: false,
        isPaused: false,
        win: false,
        scoreInit: 0,
        scoreIncrease: 5,
        lives: 3,
    },
    pacman: {
        startPosition: {x: 275, y: 220},
        x: 275,
        y: 220,
        width: 16,
        height: 16,
        speed: 1.5,
        maxFrameInterval: 12,
        velocity: {x: 2, y: 2},
        frames: {
            right: [
                {sx: 454, sy: 0}, // right open
                {sx: 470, sy: 0}, // right close
            ],

            left: [
                {sx: 454, sy: 16}, // left open
                {sx: 470, sy: 16}, // left close
            ],

            up: [
                {sx: 454, sy: 32}, // up open
                {sx: 470, sy: 32}, // up close
            ],

            down: [
                {sx: 454, sy: 48}, // down open
                {sx: 470, sy: 48}, // down close
            ],

            lose: [
                {sx: 486, sy: 0}, // full close
                {sx: 502, sy: 0}, // close 90%
                {sx: 518, sy: 0}, // close 80%
                {sx: 534, sy: 0}, // close 70%
                {sx: 550, sy: 0}, // close 60%
                {sx: 566, sy: 0}, // close 50%
                {sx: 582, sy: 0}, // close 40%
                {sx: 598, sy: 0}, // close 30%
                {sx: 614, sy: 0}, // close 20%
                {sx: 630, sy: 0}, // close 10%
                {sx: 646, sy: 0}, // full open
                {sx: 662, sy: 0}, // dead, explode
            ],
        },
    },
    ghosts: {
        width: 16,
        height: 16,
        speed: 1,
        maxFrameInterval: 20,
        velocity: {x: 1, y: 1},
        colors: ['red', 'pink', 'cyan', 'orange'],
        red: {
            direction: 'right',
            position: {x: 100, y: 20},
            frames: {
                right: [
                    {sx: 454, sy: 64},
                    {sx: 471, sy: 64},
                ],
                left: [
                    {sx: 487, sy: 64},
                    {sx: 503, sy: 64},
                ],
                up: [
                    {sx: 519, sy: 64},
                    {sx: 535, sy: 64},
                ],
                down: [
                    {sx: 551, sy: 64},
                    {sx: 567, sy: 64},
                ],
            },
        },
        pink: {
            direction: 'down',
            position: {x: 20, y: 400},
            frames: {
                right: [
                    {sx: 454, sy: 80},
                    {sx: 471, sy: 80},
                ],
                left: [
                    {sx: 487, sy: 80},
                    {sx: 503, sy: 80},
                ],
                up: [
                    {sx: 519, sy: 80},
                    {sx: 535, sy: 80},
                ],
                down: [
                    {sx: 551, sy: 80},
                    {sx: 567, sy: 80},
                ],
            },
        },
        cyan: {
            direction: 'down',
            position: {x: 420, y: 500},
            frames: {
                right: [
                    {sx: 454, sy: 96},
                    {sx: 471, sy: 96},
                ],
                left: [
                    {sx: 487, sy: 96},
                    {sx: 503, sy: 96},
                ],
                up: [
                    {sx: 519, sy: 96},
                    {sx: 535, sy: 96},
                ],
                down: [
                    {sx: 551, sy: 96},
                    {sx: 567, sy: 96},
                ],
            },
        },
        orange: {
            direction: 'right',
            position: {x: 300, y: 20},
            frames: {
                right: [
                    {sx: 454, sy: 112},
                    {sx: 471, sy: 112},
                ],
                left: [
                    {sx: 487, sy: 112},
                    {sx: 503, sy: 112},
                ],
                up: [
                    {sx: 519, sy: 112},
                    {sx: 535, sy: 112},
                ],
                down: [
                    {sx: 551, sy: 112},
                    {sx: 567, sy: 112},
                ],
            },
        },
        specialBlue: {
            position: {x: 200, y: 20},
            frames: [
                {sx: 582, sy: 64},
                {sx: 598, sy: 64},
            ],
        },
        specialWhite: {
            position: {x: 240, y: 20},
            frames: [
                {sx: 614, sy: 64},
                {sx: 630, sy: 64},
            ],
        },
    },
    fruits: {
        width: 16,
        height: 16,
        frame: [
            {sx: 486, sy: 48}, // cherry
            {sx: 502, sy: 48}, // strawberry
            {sx: 518, sy: 48}, // orange
            {sx: 534, sy: 48}, // apple
            {sx: 550, sy: 48}, // melon
            {sx: 566, sy: 48}, // galaxian
            {sx: 582, sy: 48}, // bell
            {sx: 598, sy: 48}, // key
        ]
    },
    dots: {
        radius: 3,
        degree: 0,
        color: Rgb.white,
    }
}