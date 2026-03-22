import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                sentinel: "#4F46E5",
                emerald: "#10B981",
                dark: "#050510",
                panel: "rgba(255, 255, 255, 0.05)"
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
            backdropBlur: {
                'md': '10px'
            }
        },
    },
    plugins: [],
};
export default config;
