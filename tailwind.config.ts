import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			void: '#0a0a0f',
  			'void-light': '#12121a',
  			ice: '#f0f4f8',
  			'ice-muted': '#a8b4c0',
  			cyan: '#22d3ee',
  			purple: '#a855f7',
  			magenta: '#ec4899',
  			gold: '#d4af37',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			heading: [
  				'var(--font-space-grotesk)',
  				'system-ui',
  				'sans-serif'
  			],
  			body: [
  				'var(--font-inter)',
  				'system-ui',
  				'sans-serif'
  			]
  		},
  		backgroundImage: {
  			'aurora-gradient': 'linear-gradient(135deg, rgba(34, 211, 238, 0.15) 0%, rgba(168, 85, 247, 0.2) 50%, rgba(236, 72, 153, 0.15) 100%)',
  			'gradient-cta': 'linear-gradient(135deg, #22d3ee 0%, #a855f7 50%, #ec4899 100%)'
  		},
  		boxShadow: {
  			'glow-cyan': '0 0 40px -10px rgba(34, 211, 238, 0.5)',
  			'glow-purple': '0 0 40px -10px rgba(168, 85, 247, 0.5)',
  			'glow-magenta': '0 0 40px -10px rgba(236, 72, 153, 0.5)',
  			'glow-gold': '0 0 30px -5px rgba(212, 175, 55, 0.4)',
  			glass: '0 8px 32px rgba(0, 0, 0, 0.3)'
  		},
  		animation: {
  			aurora: 'aurora 8s ease-in-out infinite',
  			shimmer: 'shimmer 2s linear infinite',
  			'conic-spin': 'conic-spin 3s linear infinite'
  		},
  		keyframes: {
  			aurora: {
  				'0%, 100%': {
  					opacity: '0.6',
  					transform: 'scale(1) translate(0, 0)'
  				},
  				'50%': {
  					opacity: '1',
  					transform: 'scale(1.1) translate(2%, 2%)'
  				}
  			},
  			shimmer: {
  				'0%': {
  					backgroundPosition: '-200% 0'
  				},
  				'100%': {
  					backgroundPosition: '200% 0'
  				}
  			},
  			'conic-spin': {
  				'0%': {
  					transform: 'rotate(0deg)'
  				},
  				'100%': {
  					transform: 'rotate(360deg)'
  				}
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
