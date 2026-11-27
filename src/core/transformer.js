import detector from "./detector.js";
class TextTransformer {

    getTextNodes(element = document.body) {

        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {

                    if (!node.textContent.trim()) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    const parent = node.parentElement;

                    if (
                        parent &&
                        ["SCRIPT", "STYLE", "CODE", "PRE"].includes(parent.tagName)
                    ) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    return NodeFilter.FILTER_ACCEPT;

                }
            }
        );

        const nodes = [];

        while (walker.nextNode()) {
            nodes.push(walker.currentNode);
        }

        return nodes;

    }

    transform(nodes) {

    for (const node of nodes) {

        if (!detector.hasPersianText(node.textContent)) {
            continue;
}

        node.textContent = this.normalize(node.textContent);

    }

}

    normalize(text) {

        return text
    .replace(/ي/g, "ی")
    .replace(/ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u00A0/g, " ")
    .replace(/\u200B/g, "");
    }

}

const transformer = new TextTransformer();

export default transformer;