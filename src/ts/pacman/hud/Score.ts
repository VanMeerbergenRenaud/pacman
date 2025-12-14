/**
 * The Score class represents the player's score in the game.
 * It maintains the current score and provides methods to increase and display the score.
 */
export class Score {
    private score: number;

    constructor(initialScore: number) {
        this.score = initialScore;
    }

    /**
     * This method increases the score by a specified amount.
     */
    increaseScore(amount: number) {
        this.score += amount;
    }

    /**
     * This method displays the current score in the HTML element with id 'score-value'.
     */
    displayScore() {
        let scoreElement = document.getElementById('score-value') as HTMLElement;
        scoreElement.innerHTML = this.score.toString();
    }

    /**
     * This method returns the current score.
     */
    getScore() {
        return this.score;
    }
}