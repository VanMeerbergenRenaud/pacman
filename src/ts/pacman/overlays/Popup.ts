/**
 * The Popup class represents a modal overlay in the game.
 * It maintains references to the modal HTML element and its buttons.
 * It provides methods to show and hide the modal with specific messages and buttons.
 */
export class Popup {
    popup: HTMLElement;
    popupText: HTMLElement;
    buttons: {
        pause: HTMLElement,
        continue: HTMLElement,
        restart: HTMLElement,
        next: HTMLElement,
    };

    constructor() {
        this.popup = document.getElementById('popup');
        this.popupText = document.getElementById('popup-message');
        this.buttons = {
            pause: document.getElementById('game-pause'),
            continue: document.getElementById('game-continue'),
            restart: document.getElementById('game-restart'),
            next: document.getElementById('game-next'),
        };
    }

    /**
     * This method shows the popup with a specific message and buttons.
     * @param message - The message to display in the popup.
     * @param showContinue - Whether to show the continue button.
     * @param showRestart - Whether to show the restart button.
     * @param showNext - Whether to show the next button.
     */
    showPopup(message: string, showContinue: boolean, showRestart: boolean, showNext: boolean) {
        this.popupText.innerHTML = message;
        this.popup.classList.remove('hidden');

        this.buttons.continue.classList.toggle('hidden', !showContinue);
        this.buttons.restart.classList.toggle('hidden', !showRestart);
        this.buttons.next.classList.toggle('hidden', !showNext);
    }

    /**
     * This method hides the popup.
     */
    hidePopup() {
        this.popup.classList.add('hidden');
    }
}