/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Enhanced Core System Colors */
        background: 'var(--color-background)', /* Pure white with subtle blue tint */
        foreground: 'var(--color-foreground)', /* Deep charcoal for readability */
        border: 'var(--color-border)', /* Soft silver border */
        input: 'var(--color-input)', /* Pure white input */
        ring: 'var(--color-ring)', /* Enhanced focus ring */
        
        /* Modern Card & Surface Colors */
        card: {
          DEFAULT: 'var(--color-card)', /* Clean white surface */
          foreground: 'var(--color-card-foreground)' /* Professional gray text */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* Pristine white popover */
          foreground: 'var(--color-popover-foreground)' /* Consistent text */
        },
        
        /* Refined Muted Colors */
        muted: {
          DEFAULT: 'var(--color-muted)', /* Light gray background */
          foreground: 'var(--color-muted-foreground)' /* Modern gray text */
        },
        
        /* Professional Brand Colors */
        primary: {
          DEFAULT: 'var(--color-primary)', /* Calming blue-purple */
          foreground: 'var(--color-primary-foreground)' /* Pure white contrast */
        },
        
        /* Sophisticated Secondary */
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* Elegant lavender */
          foreground: 'var(--color-secondary-foreground)' /* Clean contrast */
        },
        
        /* Modern Accent Colors */
        accent: {
          DEFAULT: 'var(--color-accent)', /* Soft pink gradient */
          foreground: 'var(--color-accent-foreground)' /* White text */
        },
        
        /* Professional State Colors */
        success: {
          DEFAULT: 'var(--color-success)', /* Modern emerald */
          foreground: 'var(--color-success-foreground)' /* Clean white */
        },
        
        warning: {
          DEFAULT: 'var(--color-warning)', /* Professional amber */
          foreground: 'var(--color-warning-foreground)' /* High contrast */
        },
        
        error: {
          DEFAULT: 'var(--color-error)', /* Modern red error */
          foreground: 'var(--color-error-foreground)' /* Clean white */
        },
        
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* Strong red */
          foreground: 'var(--color-destructive-foreground)' /* Maximum contrast */
        }
      },
      fontFamily: {
        'sans': ['Poppins', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'heading': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'caption': ['Nunito Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace']
      },
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 1.2vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 1.8vw, 1rem)',
        'fluid-base': 'clamp(1rem, 2.2vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 2.8vw, 1.25rem)',
        'fluid-xl': 'clamp(1.25rem, 3.2vw, 1.5rem)',
        'fluid-2xl': 'clamp(1.5rem, 3.8vw, 2rem)',
        'fluid-3xl': 'clamp(2rem, 4.5vw, 2.5rem)'
      },
      borderRadius: {
        'gentle': '16px',
        'soft': '12px',
        'minimal': '8px',
        'tight': '6px',
        'micro': '4px'
      },
      spacing: {
        'breathing': '32px',
        'comfortable': '24px',
        'cozy': '16px',
        'compact': '12px',
        'minimal': '8px'
      },
      boxShadow: {
        'soft-1': '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'soft-2': '0 4px 6px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.03)',
        'soft-3': '0 10px 15px rgba(0, 0, 0, 0.06), 0 4px 6px rgba(0, 0, 0, 0.04)',
        'soft-4': '0 20px 25px rgba(0, 0, 0, 0.08), 0 10px 10px rgba(0, 0, 0, 0.04)',
        'glow': '0 0 0 1px rgba(102, 126, 234, 0.05), 0 4px 16px rgba(102, 126, 234, 0.12)',
        'crisis': '0 4px 20px rgba(239, 68, 68, 0.25)'
      },
      animation: {
        'breathe': 'breathe 6s ease-in-out infinite',
        'gentle-bounce': 'gentle-bounce 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'fade-in': 'fade-in 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slide-up 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scale-in 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'loading': 'loading 1.5s infinite'
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.01)', opacity: '0.96' }
        },
        'gentle-bounce': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
          '100%': { transform: 'scale(1)' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'slide-up': {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        'loading': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' }
        }
      },
      transitionTimingFunction: {
        'gentle': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      },
      zIndex: {
        'crisis': '9999',
        'navigation': '1000',
        'dropdown': '1100',
        'modal': '2000',
        'sidebar': '500'
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #A78BFA 0%, #C084FC 100%)',
        'gradient-accent': 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
        'gradient-calm': 'linear-gradient(135deg, #667EEA 0%, #A78BFA 50%, #F093FB 100%)',
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))'
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        '3xl': '40px'
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('tailwindcss-animate')
  ],
}