import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [
        laravel({
            input: "resources/js/app.jsx",
            refresh: true,
        }),
        react(),
    ],
    server: {
        host: "127.0.0.1", // ローカルホストに固定
        port: 5173, // 通常のVite用ポートに戻す
        hmr: {
            host: "localhost",
        },
    },
});
