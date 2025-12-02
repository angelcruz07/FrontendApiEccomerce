import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      // Cuando veas '/api' en una solicitud, redirige a la URL de destino
      "/api": {
        target: "http://212.1.213.118", // El servidor de la API
        changeOrigin: true, // Importante para cambiar el encabezado de origen
        rewrite: (path) => path.replace(/^\/api/, "/api"), // Asegura que el path sea correcto
      },
    },
  },
});
