/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./src/pages/**/*.{js,jsx,ts,tsx}",
      "./src/components/**/*.{js,jsx,ts,tsx}",
      "./src/contexts/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          medical: {
            blue: '#0066CC',
            green: '#00A859',
            red: '#E53935',
            purple: '#8E44AD',
            gray: {
              light: '#F5F7FA',
              dark: '#2C3E50'
            }
          }
        },
        fontFamily: {
          'lcd': ['"Segment7"', 'monospace'], 
          'interface': ['"Roboto Mono"', 'monospace']
        },
        animation: {
          'pulse-medical': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          'drip': 'drip 0.8s ease-out infinite',
          'flow': 'flow 1.5s linear infinite',
          'blink': 'blink 1s step-end infinite'
        },
        keyframes: {
          drip: {
            '0%': { transform: 'translateY(-10px)', opacity: '0' },
            '50%': { opacity: '1' },
            '100%': { transform: 'translateY(20px)', opacity: '0' }
          },
          flow: {
            '0%': { backgroundPosition: '0% 50%' },
            '100%': { backgroundPosition: '100% 50%' }
          },
          blink: {
            '0%, 100%': { opacity: '1' },
            '50%': { opacity: '0.3' }
          }
        }
      }
    },
    plugins: []
  }