import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    cyan: "#00d2ff",
                    orange: "#ff8c00",
                },
                accent: {
                    lime: "#b3ff00",
                },
                background: "#05080f",
                foreground: "#f8fafc",
            },
            backgroundImage: {
                'brand-gradient': "linear-gradient(135deg, #00d2ff, #ff8c00)",
                'neon-gradient': "linear-gradient(135deg, #00d2ff, #ff8c00, #b3ff00)",
            },
            boxShadow: {
                'neon-cyan': "0 0 20px rgba(0, 210, 255, 0.3)",
                'neon-orange': "0 0 20px rgba(255, 140, 0, 0.3)",
            }
        },
    },
    plugins: [],
};
export default config;
