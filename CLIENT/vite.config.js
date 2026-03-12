import path from "path"; // ← Node.js built-in (no install needed)
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // ← ADD THIS WHOLE BLOCK (just 5 lines)
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // ← Your existing proxy stays exactly the same (login/auth still works)
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          options.cookieDomainRewrite = { "*": "" };
          options.ws = true;
          options.auth = undefined;
          options.configure = (req, res, next) => {
            req.headers["x-forwarded-for"] = req.socket.remoteAddress;
            next();
          };
        },
      },
    },
  },
});
