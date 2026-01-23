import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Backgrounds
                'bg-app': '#0B0D10',
                'bg-panel': '#11151B',
                'bg-panel2': '#0F1318',

                // Text
                'text-primary': 'rgba(255, 255, 255, 0.92)',
                'text-secondary': 'rgba(255, 255, 255, 0.70)',
                'text-muted': 'rgba(255, 255, 255, 0.52)',
                'text-disabled': 'rgba(255, 255, 255, 0.35)',
                'text-inverse': '#0B0D10',

                // Brand
                'brand-lime': '#C4FF38',
                'brand-lime2': '#A7E82E',
                'brand-lime-glow': 'rgba(196, 255, 56, 0.20)',

                // Semantic
                'semantic-success': '#32D583',
                'semantic-warning': '#FDB022',
                'semantic-danger': '#F04438',
                'semantic-info': '#2E90FA',

                // Borders
                'border-default': 'rgba(255, 255, 255, 0.08)',
                'border-strong': 'rgba(255, 255, 255, 0.14)',
                'border-focus': 'rgba(196, 255, 56, 0.55)',
            },
            borderRadius: {
                'card': '16px',
                'button': '12px',
                'input': '12px',
                'pill': '999px',
            },
            boxShadow: {
                'card': '0 10px 30px rgba(0, 0, 0, 0.45)',
                'hover': '0 14px 40px rgba(0, 0, 0, 0.55)',
                'focus-glow': '0 0 0 4px rgba(196, 255, 56, 0.18)',
            },
            spacing: {
                '18': '72px',
                '22': '88px',
                'sidebar': '260px',
                'topbar': '64px',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
            },
            transitionTimingFunction: {
                'ease-out-expo': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
            },
            transitionDuration: {
                '180': '180ms',
                '260': '260ms',
            },
        },
    },
    plugins: [
        require('tailwindcss-animate'),
    ],
};

export default config;
