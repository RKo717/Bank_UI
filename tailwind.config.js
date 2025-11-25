/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    main: '#153F2D',
                    light: '#2C5C45',
                    dark: '#0B261A',
                    contrast: '#FFFFFF',
                },
                secondary: {
                    main: '#FDBA74',
                    light: '#FFDDB3',
                    dark: '#C98A4B',
                    contrast: '#111827',
                },
                neutral: {
                    900: '#111827',
                    800: '#1F2937',
                    700: '#374151',
                    500: '#6B7280',
                    300: '#D1D5DB',
                    100: '#F3F4F6',
                    50: '#F9FAFB',
                },
                semantic: {
                    success: '#10B981',
                    warning: '#F59E0B',
                    error: '#EF4444',
                    info: '#3B82F6',
                }
            },
            fontFamily: {
                heading: ['"Plus Jakarta Sans"', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                sm: '0.375rem',
                md: '0.75rem',
                lg: '1.5rem',
                xl: '2rem',
                pill: '9999px',
            },
            boxShadow: {
                'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }
        },
    },
    plugins: [],
}
