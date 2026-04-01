/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		fontFamily: {
  			sans: ['Inter', 'system-ui', 'sans-serif'],
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			glass: {
  				light: 'rgba(255, 255, 255, 0.08)',
  				medium: 'rgba(255, 255, 255, 0.12)',
  				heavy: 'rgba(255, 255, 255, 0.18)',
  				border: 'rgba(255, 255, 255, 0.15)',
  			},
  			accent: {
  				blue: '#60a5fa',
  				purple: '#a78bfa',
  				cyan: '#22d3ee',
  				pink: '#f472b6',
  			},
  		},
  		backdropBlur: {
  			glass: '20px',
  		},
  		animation: {
  			'float': 'float 6s ease-in-out infinite',
  			'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
  			'slide-up': 'slide-up 0.6s ease-out',
  			'fade-in': 'fade-in 0.8s ease-out',
  			'shimmer': 'shimmer 2s linear infinite',
  		},
  		keyframes: {
  			float: {
  				'0%, 100%': { transform: 'translateY(0px)' },
  				'50%': { transform: 'translateY(-20px)' },
  			},
  			'glow-pulse': {
  				'0%, 100%': { opacity: '0.4' },
  				'50%': { opacity: '0.8' },
  			},
  			'slide-up': {
  				'0%': { transform: 'translateY(30px)', opacity: '0' },
  				'100%': { transform: 'translateY(0)', opacity: '1' },
  			},
  			'fade-in': {
  				'0%': { opacity: '0' },
  				'100%': { opacity: '1' },
  			},
  			shimmer: {
  				'0%': { backgroundPosition: '-200% 0' },
  				'100%': { backgroundPosition: '200% 0' },
  			},
  		},
  	}
  },
  plugins: [import("tailwindcss-animate")],
}

