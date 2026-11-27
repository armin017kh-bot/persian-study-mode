class DOMObserver {

    constructor(callback) {

        this.callback = callback;

        this.observer = null;

        this.timeoutId = null;
        this.delay = 100;

    }

    start() {

        this.observer = new MutationObserver(() => {

            clearTimeout(this.timeoutId);

            this.timeoutId = setTimeout(() => {

                this.callback();

            }, this.delay);

        });

        this.observer.observe(document.body, {

            childList: true,
            subtree: true

        });

    }

    stop() {

        if (this.observer) {

            this.observer.disconnect();

        }

    }

}

export default DOMObserver;