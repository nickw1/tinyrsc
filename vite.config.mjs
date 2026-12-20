import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';



export default defineConfig({
    plugins: [
        react()
    ],
    build: {
        lib: {
            entry: { 
                main: './framework/main.ts', 
                client: './framework/client.ts',
                server: './framework/server.ts',
            },
            name: 'tinyrsc',
            fileName: (format, entryName) => `tinyrsc.${entryName == "main" ? "": `${entryName}.`}${format}.js`,
            formats: ["es"]
        },

        minify: false,
        rolldownOptions: {
            external: id => id.startsWith("node:") || id.startsWith("@vitejs/") || ['react', 'react-dom', 'vite'].indexOf(id) >= 0
        }
    },
});