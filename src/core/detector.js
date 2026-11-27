/**
 * Detects whether a text contains Persian characters.
 */

class PersianDetector {

    hasPersianText(text) {
        return /[\u0600-\u06FF]/.test(text);
    }

}

const detector = new PersianDetector();

export default detector;