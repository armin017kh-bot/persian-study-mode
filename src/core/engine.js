import transformer from "./transformer.js";
import detector from "./detector.js";
import contentFinder from "./contentFinder.js";
import styleManager from "../ui/styleManager.js";
import readerMode from "../ui/readerMode.js";

class PersianStudyEngine {

    start() {

        const text = document.body.textContent;

        if (detector.hasPersianText(text)) {

            console.log("✅ Persian text detected.");

            const content = contentFinder.find();

            console.log("📄 Main content found:", content);

            styleManager.apply(content);

            readerMode.apply(content);

            const nodes = transformer.getTextNodes(content);

            console.log(nodes);

            transformer.transform(nodes);

        

        } else {

            console.log("❌ No Persian text detected.");

        }

    }

}

const engine = new PersianStudyEngine();

export default engine;