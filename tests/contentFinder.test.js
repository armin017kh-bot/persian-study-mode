import { describe, it, expect, beforeEach } from "vitest";
import contentFinder from "../src/core/contentFinder.js";

describe("ContentFinder", () => {

    beforeEach(() => {
        document.body.innerHTML = "";
    });

    it("finds main element", () => {

        document.body.innerHTML = `
            <header>Header</header>

            <main>
                ${"<p>Persian study content.</p>".repeat(20)}
            </main>

            <footer>Footer</footer>
        `;

        const result = contentFinder.find();

        expect(result.tagName).toBe("MAIN");

    });

    it("finds article when main does not exist", () => {

        document.body.innerHTML = `
            <header>Header</header>

            <article>
                ${"<p>Article content.</p>".repeat(20)}
            </article>

            <footer>Footer</footer>
        `;

        const result = contentFinder.find();

        expect(result.tagName).toBe("ARTICLE");

    });

    it("finds role main", () => {

        document.body.innerHTML = `
            <div role="main">
                ${"<p>Main content.</p>".repeat(20)}
            </div>
        `;

        const result = contentFinder.find();

        expect(result.getAttribute("role")).toBe("main");

    });

    it("falls back to body when no main content element exists", () => {

        document.body.innerHTML = `
            <header>Header</header>

            <p>
                ${"Some page content. ".repeat(20)}
            </p>

            <footer>Footer</footer>
        `;

        const result = contentFinder.find();

        expect(result).toBe(document.body);

    });

    it("prioritizes main over article", () => {

        document.body.innerHTML = `
            <article>
                ${"<p>Article content.</p>".repeat(20)}
            </article>

            <main>
                ${"<p>Main content.</p>".repeat(20)}
            </main>
        `;

        const result = contentFinder.find();

        expect(result.tagName).toBe("MAIN");

    });
it("prefers main over generic content containers", () => {
    document.body.innerHTML = `
        <div class="content">
            متن عمومی صفحه
        </div>

        <main>
            محتوای اصلی مقاله
        </main>
    `;

    const result = contentFinder.find();

    expect(result.tagName).toBe("MAIN");
});
it("finds article as main content", () => {
    document.body.innerHTML = `
        <header>Header</header>

        <article>
            محتوای اصلی مقاله
        </article>

        <footer>Footer</footer>
    `;

    const result = contentFinder.find();

    expect(result.tagName).toBe("ARTICLE");
});
it("finds element with main role", () => {
    document.body.innerHTML = `
        <header>Header</header>

        <div role="main">
            محتوای اصلی
        </div>

        <footer>Footer</footer>
    `;

    const result = contentFinder.find();

    expect(result.getAttribute("role")).toBe("main");
});
it("ignores generic content containers that are too short", () => {
    document.body.innerHTML = `
        <div class="content">
            متن کوتاه
        </div>
    `;

    const result = contentFinder.find();

    expect(result).toBe(document.body);
});
it("finds the largest content container when semantic selectors are unavailable", () => {
    document.body.innerHTML = `
        <div>
            متن کوتاه
        </div>

        <section>
            این بخش متن بیشتری دارد و باید به عنوان محتوای اصلی انتخاب شود.
            این بخش متن بیشتری دارد و باید به عنوان محتوای اصلی انتخاب شود.
            این بخش متن بیشتری دارد و باید به عنوان محتوای اصلی انتخاب شود.
        </section>
    `;

    const result = contentFinder.find();

    expect(result.tagName).toBe("SECTION");
});
it("selects main content without selecting header, nav, aside, or footer", () => {
    document.body.innerHTML = `
        <header>Header</header>

        <nav>Navigation</nav>

        <main>
            محتوای اصلی مقاله
        </main>

        <aside>Sidebar</aside>

        <footer>Footer</footer>
    `;

    const result = contentFinder.find();

    expect(result.tagName).toBe("MAIN");
    expect(result.textContent).toContain("محتوای اصلی مقاله");
    expect(result.textContent).not.toContain("Header");
    expect(result.textContent).not.toContain("Navigation");
    expect(result.textContent).not.toContain("Sidebar");
    expect(result.textContent).not.toContain("Footer");
});
it("does not select a large wrapper containing unrelated page sections", () => {

    document.body.innerHTML = `
        <div class="page-wrapper">

            <div class="header">
                Header content that should not be selected.
            </div>

            <div class="navigation">
                Navigation content that should not be selected.
            </div>

            <section class="article-content">
                محتوای اصلی مقاله که باید انتخاب شود.
                این متن بخشی از محتوای اصلی مقاله است.
                این متن بخشی از محتوای اصلی مقاله است.
                این متن بخشی از محتوای اصلی مقاله است.
                این متن بخشی از محتوای اصلی مقاله است.
                این متن بخشی از محتوای اصلی مقاله است.
            </section>

            <div class="sidebar">
                Sidebar content that should not be selected.
            </div>

            <div class="footer">
                Footer content that should not be selected.
            </div>

        </div>
    `;

    const result = contentFinder.find();

    expect(result.className).toBe("article-content");

});
it("selects the largest independent content container", () => {

    document.body.innerHTML = `
        <div class="small-content">
            این یک محتوای مستقل کوتاه‌تر است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
        </div>

        <section class="large-content">
            این محتوای اصلی و بزرگ‌تر است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
            این متن برای آزمایش انتخاب محتوای اصلی نوشته شده است.
        </section>
    `;

    const result = contentFinder.find();

    expect(result.className).toBe("large-content");

});
it("prefers a meaningful content container over body", () => {
    document.body.innerHTML = `
        <header>
            سربرگ سایت
        </header>

        <div class="page-wrapper">
            <div class="article">
                این محتوای اصلی مقاله است.
                این متن برای آزمایش fallback نوشته شده است.
                این متن برای آزمایش fallback نوشته شده است.
                این متن برای آزمایش fallback نوشته شده است.
                این متن برای آزمایش fallback نوشته شده است.
                این متن برای آزمایش fallback نوشته شده است.
            </div>

            <aside>
                تبلیغات و مطالب جانبی
            </aside>
        </div>

        <footer>
            پاورقی سایت
        </footer>
    `;

    const result = contentFinder.find();

    expect(result.className).toBe("article");
});
it("chooses the article over larger unrelated sections", () => {
    document.body.innerHTML = `
        <div class="advertisement">
            تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات
            تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات
            تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات
            تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات
            تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات تبلیغات
        </div>

        <div class="recommendations">
            مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی
            مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی
            مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی
            مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی مطالب پیشنهادی
        </div>

        <article class="main-article">
            این محتوای اصلی مقاله است.
            این متن مربوط به مقاله اصلی است.
            این متن مربوط به مقاله اصلی است.
        </article>

        <div class="related">
            مطالب مرتبط مطالب مرتبط مطالب مرتبط مطالب مرتبط
        </div>
    `;

    const result = contentFinder.find();

    expect(result.className).toBe("main-article");
});
});