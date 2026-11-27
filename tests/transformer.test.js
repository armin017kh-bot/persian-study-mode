import { describe, it, expect } from "vitest";
import transformer from "../src/core/transformer.js";
describe("Transformer", () => {

    it("finds only transformable text nodes", () => {

        document.body.innerHTML = `
            <main>
                <p>سلام دنیا</p>
                <script>سلام</script>
                <style>سلام</style>
                <pre>سلام</pre>
                <code>سلام</code>
            </main>
        `;

        const main = document.querySelector("main");

        const nodes = transformer.getTextNodes(main);

        expect(nodes.length).toBe(1);
        expect(nodes[0].textContent.trim()).toBe("سلام دنیا");

    });


    it("normalizes Persian characters", () => {

        document.body.innerHTML = `
            <main>
                <p>كلمه عربي ي تست</p>
            </main>
        `;

        const main = document.querySelector("main");

        const nodes = transformer.getTextNodes(main);

        transformer.transform(nodes);

        expect(main.textContent.trim()).toBe("کلمه عربی ی تست");

    });


    it("transforms Persian text nodes", () => {

        document.body.innerHTML = `
            <main>
                <p>كلمه عربي ي تست</p>
            </main>
        `;

        const main = document.querySelector("main");

        const nodes = transformer.getTextNodes(main);

        transformer.transform(nodes);

        expect(main.textContent.trim()).toBe("کلمه عربی ی تست");

    });


    it("does not transform English text nodes", () => {

        document.body.innerHTML = `
            <main>
                <p>Hello World</p>
            </main>
        `;

        const main = document.querySelector("main");

        const nodes = transformer.getTextNodes(main);

        transformer.transform(nodes);

        expect(main.textContent.trim()).toBe("Hello World");

    });


    it("keeps mixed Persian and English text intact", () => {

        document.body.innerHTML = `
            <main>
                <p>سلام Hello</p>
            </main>
        `;

        const main = document.querySelector("main");

        const nodes = transformer.getTextNodes(main);

        transformer.transform(nodes);

        expect(main.textContent.trim()).toBe("سلام Hello");

    });

it("normalizes Arabic characters to Persian characters", () => {

    expect(transformer.normalize("ي")).toBe("ی");

    expect(transformer.normalize("ك")).toBe("ک");

    expect(transformer.normalize("سلام")).toBe("سلام");

});
it("returns all non-empty transformable text nodes", () => {

    document.body.innerHTML = `
        <main>
            <p>سلام دنیا</p>
            <p>Hello World</p>
            <p>12345</p>
        </main>
    `;

    const main = document.querySelector("main");

    const nodes = transformer.getTextNodes(main);

    expect(nodes.length).toBe(3);

    expect(nodes[0].textContent.trim()).toBe("سلام دنیا");
    expect(nodes[1].textContent.trim()).toBe("Hello World");
    expect(nodes[2].textContent.trim()).toBe("12345");

});
it("normalizes Arabic yaa variant", () => {
    expect(transformer.normalize("على")).toBe("علی");
});
it("does not change already normalized Persian text", () => {
    const text = "این یک متن فارسی است.";
    
    expect(transformer.normalize(text)).toBe(text);
});
it("preserves English characters during normalization", () => {
    const text = "Hello Python JavaScript";
    
    expect(transformer.normalize(text)).toBe(text);
});
it("normalizes non-breaking spaces", () => {
    const text = "سلام\u00A0دنیا";

    expect(transformer.normalize(text)).toBe("سلام دنیا");
});
it("removes zero-width spaces", () => {
    const text = "سلام\u200Bدنیا";

    expect(transformer.normalize(text)).toBe("سلامدنیا");
});
it("does not transform text inside inline code", () => {
    document.body.innerHTML = `
        <main>
            <p>کد: <code>ي ك ى</code></p>
        </main>
    `;

    const main = document.querySelector("main");
    const nodes = transformer.getTextNodes(main);

    transformer.transform(nodes);

    expect(main.querySelector("code").textContent).toBe("ي ك ى");
});
it("does not transform text inside preformatted code", () => {
    document.body.innerHTML = `
        <main>
            <pre>ي ك ى</pre>
        </main>
    `;

    const main = document.querySelector("main");
    const nodes = transformer.getTextNodes(main);

    transformer.transform(nodes);

    expect(main.querySelector("pre").textContent).toBe("ي ك ى");
});
it("transforms normal text but preserves code", () => {
    document.body.innerHTML = `
        <main>
            <p>كلمه</p>
            <code>كلمه</code>
        </main>
    `;

    const main = document.querySelector("main");
    const nodes = transformer.getTextNodes(main);

    transformer.transform(nodes);

    expect(main.querySelector("p").textContent).toBe("کلمه");
    expect(main.querySelector("code").textContent).toBe("كلمه");
});
it("does not transform nested pre and code blocks", () => {
    document.body.innerHTML = `
        <main>
            <pre>
                <code>ي ك ى</code>
            </pre>
        </main>
    `;

    const main = document.querySelector("main");
    const nodes = transformer.getTextNodes(main);

    transformer.transform(nodes);

    expect(main.querySelector("code").textContent.trim()).toBe("ي ك ى");
});
it("preserves English text inside mixed Persian text", () => {
    const text = "برای نصب Python از دستور pip install استفاده کنید.";

    const result = transformer.normalize(text);

    expect(result).toBe(
        "برای نصب Python از دستور pip install استفاده کنید."
    );
});
it("preserves numbers and programming syntax in mixed Persian text", () => {
    const text = "برای نصب Python 3.12 از دستور pip install استفاده کنید.";

    const result = transformer.normalize(text);

    expect(result).toBe(
        "برای نصب Python 3.12 از دستور pip install استفاده کنید."
    );
});
it("does not transform nested code elements", () => {
    document.body.innerHTML = `
        <div>
            <p>برای اجرای کد زیر:</p>
            <pre>
                <code>
                    for i in range(10):
                        print(i)
                </code>
            </pre>
        </div>
    `;

    const nodes = transformer.getTextNodes(document.body);

    transformer.transform(nodes);

    const code = document.querySelector("code");

    expect(code.textContent).toContain("for i in range(10):");
    expect(code.textContent).toContain("print(i)");
});
it("does not modify pure English text", () => {
    const text = "Install Python using pip install.";

    const result = transformer.normalize(text);

    expect(result).toBe(text);
});
it("preserves Persian ZWNJ characters", () => {
    const text = "برنامه‌نویسی و خانه‌ها";

    const result = transformer.normalize(text);

    expect(result).toBe("برنامه‌نویسی و خانه‌ها");
});
it("preserves HTML structure around text nodes", () => {
    document.body.innerHTML = `
        <p>
            برای یادگیری
            <strong>Python</strong>
            از این مثال استفاده کنید.
        </p>
    `;

    const paragraph = document.querySelector("p");

    const nodes = transformer.getTextNodes(paragraph);

    transformer.transform(nodes);

    expect(paragraph.querySelector("strong")).not.toBeNull();
    expect(paragraph.querySelector("strong").textContent).toBe("Python");

    expect(paragraph.textContent).toContain("برای یادگیری");
    expect(paragraph.textContent).toContain("از این مثال استفاده کنید.");
});
it("preserves inline code inside mixed Persian text", () => {
    document.body.innerHTML = `
        <p>
            برای اجرای کد
            <code>python main.py</code>
            استفاده کنید.
        </p>
    `;

    const paragraph = document.querySelector("p");

    const nodes = transformer.getTextNodes(paragraph);

    transformer.transform(nodes);

    expect(paragraph.querySelector("code")).not.toBeNull();

    expect(paragraph.querySelector("code").textContent)
        .toBe("python main.py");

    expect(paragraph.textContent)
        .toContain("برای اجرای کد");

    expect(paragraph.textContent)
        .toContain("استفاده کنید.");
});
});