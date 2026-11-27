import { describe, it, expect, beforeEach } from "vitest";
import readerMode from "../src/ui/readerMode.js";

describe("ReaderMode", () => {

    beforeEach(() => {
        document.body.innerHTML = "";
    });

    it("applies reading styles to an element", () => {

        const element = document.createElement("main");

        document.body.appendChild(element);

        readerMode.apply(element);

        expect(element.style.lineHeight).toBe("2");
        expect(element.style.fontSize).toBe("18px");
        expect(element.style.maxWidth).toBe("900px");
        expect(element.style.margin).toBe("40px auto");
        expect(element.style.padding).toBe("20px");

    });

});