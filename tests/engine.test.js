import { describe, it, expect, beforeEach } from "vitest";
import engine from "../src/core/engine.js";

describe("PersianStudyEngine", () => {

    beforeEach(() => {
        document.body.innerHTML = "";
    });

    it("processes Persian main content correctly", () => {

        document.body.innerHTML = `
            <header>
                <p>این Header نباید تغییر کند.</p>
            </header>

            <main>
    <h1>آموزش برنامه نویسی</h1>

    <p>
        این یک متن فارسی برای آزمایش Reader Mode است. هدف این تست بررسی عملکرد
        موتور اصلی افزونه و اطمینان از این است که محتوای اصلی صفحه به درستی
        شناسایی شود و حالت مطالعه و جهت راست به چپ روی آن اعمال شود.
        این متن عمداً طولانی‌تر نوشته شده است تا شرط حداقل طول محتوای اصلی
        در ContentFinder را پاس کند و بتوانیم رفتار واقعی موتور را بررسی کنیم.
    </p>

    <pre>
        const message = "Hello";
    </pre>
</main>

            <footer>
                <p>این Footer نباید تغییر کند.</p>
            </footer>
        `;

        engine.start();

        const main = document.querySelector("main");
        const header = document.querySelector("header");
        const footer = document.querySelector("footer");
        const code = document.querySelector("pre");

        expect(main.style.direction).toBe("rtl");
        expect(main.style.textAlign).toBe("right");

        expect(main.style.lineHeight).toBe("2");
        expect(main.style.fontSize).toBe("18px");
        expect(main.style.maxWidth).toBe("900px");

        expect(header.textContent).not.toContain("⭐");
        expect(footer.textContent).not.toContain("⭐");

        expect(code.textContent).not.toContain("⭐");

        

    });
it("does nothing when page has no Persian text", () => {

    document.body.innerHTML = `
        <header>Header</header>

        <main>
            <p>Hello World</p>
        </main>

        <footer>Footer</footer>
    `;

    engine.start();

    const main = document.querySelector("main");

    expect(main.style.direction).toBe("");
    expect(main.style.lineHeight).toBe("");
    expect(main.textContent.trim()).toBe("Hello World");

});
it("processes only the main content", () => {

    document.body.innerHTML = `
        <header>كلمة في Header</header>

        <main>
            <p>كلمة في Main</p>
        </main>

        <footer>كلمة في Footer</footer>
    `;

    engine.start();

    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");

    expect(header.textContent.trim()).toBe("كلمة في Header");
    expect(main.textContent.trim()).toBe("کلمة فی Main");
    expect(footer.textContent.trim()).toBe("كلمة في Footer");

});
it("does not transform code blocks", () => {

    document.body.innerHTML = `
        <main>
            <p>كلمه فارسی</p>

            <pre>const ك = "ي";</pre>

            <code>كلمه ي</code>
        </main>
    `;

    engine.start();

    const main = document.querySelector("main");
    const pre = document.querySelector("pre");
    const code = document.querySelector("code");

    expect(main.querySelector("p").textContent).toBe("کلمه فارسی");
    expect(pre.textContent.trim()).toBe('const ك = "ي";');
    expect(code.textContent.trim()).toBe("كلمه ي");

});
it("applies reading styles to the main content", () => {

    document.body.innerHTML = `
        <main>
            <p>سلام دنیا</p>
        </main>
    `;

    engine.start();

    const main = document.querySelector("main");

    expect(main.style.direction).toBe("rtl");
    expect(main.style.textAlign).toBe("right");
    expect(main.style.lineHeight).toBe("2");
    expect(main.style.fontSize).toBe("18px");
    expect(main.style.maxWidth).toBe("900px");
    expect(main.style.margin).toBe("40px auto");
    expect(main.style.padding).toBe("20px");

});
it("integrates content finding, transformation, and reading styles", () => {
    document.body.innerHTML = `
        <header>
            این بخش نباید تغییر کند.
        </header>

        <nav>
            منوی سایت
        </nav>

        <main>
            <h1>آموزش Python</h1>

            <p>
                برای نصب Python از دستور ي استفاده کنید.
            </p>

            <pre>
                <code>
                    for i in range(10):
                        print(i)
                </code>
            </pre>
        </main>

        <aside>
            تبلیغات
        </aside>
    `;

    engine.start();

    const main = document.querySelector("main");
    const header = document.querySelector("header");
    const code = document.querySelector("code");

    expect(main.style.direction).toBe("rtl");
    expect(main.style.textAlign).toBe("right");

    expect(main.textContent).toContain(
    "برای نصب Python از دستور ی استفاده کنید."
);

    expect(header.style.direction).not.toBe("rtl");

    expect(code.textContent).toContain("for i in range(10):");
    expect(code.textContent).toContain("print(i)");
});
it("does not modify an English-only page", () => {
    document.body.innerHTML = `
        <header>
            English header
        </header>

        <main>
            <h1>Python Tutorial</h1>
            <p>
                Learn Python programming with practical examples.
            </p>
        </main>
    `;

    engine.start();

    const main = document.querySelector("main");

    expect(main.style.direction).toBe("");
    expect(main.style.textAlign).toBe("");
    expect(main.style.lineHeight).toBe("");
    expect(main.style.fontSize).toBe("");
});
it("falls back safely when no semantic main content exists", () => {
    document.body.innerHTML = `
        <header>
            سربرگ سایت
        </header>

        <div class="small-content">
            متن فارسی کوتاه
        </div>

        <footer>
            پاورقی سایت
        </footer>
    `;

    engine.start();

    expect(document.body.style.direction).toBe("rtl");
    expect(document.body.style.textAlign).toBe("right");
});
});