import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// Pretendard (the only face) is vendored in src/assets/fonts/pretendard and imported by Base.astro: its dynamic
// subset cuts Hangul into unicode-range slices, so a page fetches only the slices its text uses.
// Fontsource's Pretendard has Latin only. Code uses the platform's monospace stack.
export default defineConfig({
  markdown: {
    // Both themes are emitted as CSS variables; [slug].astro picks one by the system scheme and sets the ground.
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" }, defaultColor: false },
  },
  integrations: [react()],
});
