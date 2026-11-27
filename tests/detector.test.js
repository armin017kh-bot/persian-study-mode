import { describe, it, expect } from "vitest";
import detector from "../src/core/detector.js";

describe("PersianDetector", () => {

    it("detects Persian text", () => {

        expect(detector.hasPersianText("سلام دنیا")).toBe(true);

    });

    it("rejects English text", () => {

        expect(detector.hasPersianText("Hello World")).toBe(false);

    });

    it("detects mixed text", () => {

        expect(detector.hasPersianText("Hello سلام")).toBe(true);

    });

});