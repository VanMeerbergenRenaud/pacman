/**
 * The Lives class represents the lives of the pacman in the game.
 * It maintains the number of lives and provides methods to decrease and display the lives.
 */
export class Lives {
    private lives: number;

    constructor(initialLives: number) {
        this.lives = initialLives;
    }

    /**
     * This method decreases the number of lives by a specified amount.
     */
    decreaseLives(amount: number) {
        this.lives -= amount;
    }

    /**
     * This method displays the current number of lives in the HTML element with id 'lives-value'.
     */
    displayLives() {
        let livesElement = document.getElementById('lives-value') as HTMLElement;
        livesElement.innerHTML = this.lives.toString();
    }

    /**
     * This method returns the current number of lives.
     */
    getLives() {
        return this.lives;
    }
}