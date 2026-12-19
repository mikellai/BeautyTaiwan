import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const prefix = (process.env.PAGES_BASE_PATH ?? "").replace(/^\/+|\/+$/g, "");
export default defineConfig({
  plugins: [react()],
  base: prefix ? "/" + prefix + "/" : "/",
});
