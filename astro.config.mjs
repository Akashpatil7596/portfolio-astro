import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel/server";

export default defineConfig({
    integrations: [tailwind(), react()],
    output: "server",
    adapter: vercel({}),
    vite: {
        ssr: {
            noExternal: ["framer-motion"],
        },
    },
});
