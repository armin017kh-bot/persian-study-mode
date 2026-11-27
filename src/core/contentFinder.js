class ContentFinder {

    find() {

        const semanticSelectors = [
            "main",
            "article",
            "[role='main']"
        ];

        for (const selector of semanticSelectors) {

            const element = document.querySelector(selector);

            if (element) {
                return element;
            }

        }

        const contentSelectors = [
            ".content",
            ".main-content",
            ".post-content"
        ];

        for (const selector of contentSelectors) {

            const element = document.querySelector(selector);

            if (element && this.isValid(element)) {
                return element;
            }

        }

        return this.findLargestContent();

    }

    isValid(element) {

        const text = element.textContent?.trim();

        if (!text) {
            return false;
        }

        return text.length >= 200;

    }

    findLargestContent() {

        const elements = document.querySelectorAll(
            "div, section"
        );

        let bestElement = null;
        let bestLength = 0;

        for (const element of elements) {

            if (!this.isValid(element)) {
                continue;
            }

            const text = element.textContent.trim();

            const childContainers = element.querySelectorAll(
                "div, section"
            );

            if (childContainers.length > 0) {
                continue;
            }

            if (text.length > bestLength) {

                bestLength = text.length;
                bestElement = element;

            }

        }

        return bestElement || document.body;

    }

}

const contentFinder = new ContentFinder();

export default contentFinder;