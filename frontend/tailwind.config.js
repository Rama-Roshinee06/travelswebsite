/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            colors: {
                'primary-pink': '#FF8D9D',
                'soft-pink': '#FFC4CB',
                'premium-cream': '#FEF7E7',
                'soft-lavender': '#E5D9F2',
                'soft-blue': '#D1E9F6',
                'soft-green': '#D1F2EB',
            },
            fontFamily: {
                'sans': ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                '3xl': '1.5rem',
                '4xl': '2rem',
                '5xl': '2.5rem',
            }
        },
    },
    plugins: [],
}
