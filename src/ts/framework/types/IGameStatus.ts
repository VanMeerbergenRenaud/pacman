import {Lives} from "../../pacman/hud/Lives";
import {Score} from "../../pacman/hud/Score";

export interface IGameStatus {
    isStarted: boolean;
    isPaused: boolean;
    isFinished: boolean;
    win: boolean;
    score: Score;
    lives: Lives;
    startGame: () => void;
    pauseGame: () => void;
    endGame: () => void;
}