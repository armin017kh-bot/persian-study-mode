import { defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";
import { copyFileSync, mkdirSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, "..");

export default defineConfig({
    build: {
        outDir: "dist",
        emptyOutDir: true,

        lib: {
            entry: resolve(__dirname, "content.js"),
            name: "PersianStudyMode",
            formats: ["iife"],
            fileName: () => "content.js",
        },

        rollupOptions: {
            output: {
                inlineDynamicImports: true,
            },
        },
    },

    plugins: [
        {
            name: "copy-extension-files",

            writeBundle() {

                const distPath = resolve(__dirname, "dist");

                copyFileSync(
                    resolve(__dirname, "manifest.json"),
                    resolve(distPath, "manifest.json")
                );

                copyFileSync(
                    resolve(__dirname, "background.js"),
                    resolve(distPath, "background.js")
                );

                const iconsPath = resolve(__dirname, "assets", "icons");
                const distIconsPath = resolve(distPath, "assets", "icons");

                mkdirSync(distIconsPath, { recursive: true });

                try {
                    copyFileSync(
                        resolve(iconsPath, "icon16.png"),
                        resolve(distIconsPath, "icon16.png")
                    );

                    copyFileSync(
                        resolve(iconsPath, "icon48.png"),
                        resolve(distIconsPath, "icon48.png")
                    );

                    copyFileSync(
                        resolve(iconsPath, "icon128.png"),
                        resolve(distIconsPath, "icon128.png")
                    );
                } catch {
                    console.log("ℹ️ Extension icons not found. Skipping icons.");
                }
            },
        },
    ],
});