import { S } from "../Squaremap.js";

const PINNED_KEY = "squaremap.sidebar.pinned";

class Pin {
    /** @type {boolean} */
    pinned;
    /** @type {HTMLImageElement} */
    element;

    /**
     * @param {boolean} def
     * @param {boolean} remember
     */
    constructor(def, remember) {
        this.pinned = def;
        if (remember) {
            try {
                const stored = window.localStorage.getItem(PINNED_KEY);
                if (stored === "true" || stored === "false") {
                    this.pinned = stored === "true";
                }
            } catch {
                // Storage is optional; the pin still works for this page.
            }
        }

        this.element = S.createElement("img", "pin", this);

        this.element.onclick = () => {
            this.toggle();
            if (remember) {
                try {
                    window.localStorage.setItem(PINNED_KEY, String(this.pinned));
                } catch {
                    // Storage is optional; the pin still works for this page.
                }
            }
        };

        this.pin(this.pinned);
    }
    toggle() {
        this.pin(!this.pinned);
    }
    pin(pin) {
        this.pinned = pin;
        this.element.className = pin ? "pinned" : "unpinned";
        this.element.src = `images/${this.element.className}.png`;
    }
}

export { Pin };
