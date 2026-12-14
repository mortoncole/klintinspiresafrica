/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F97316',
          'orange-dark': '#EA580C',
          navy: '#0F172A',
        },
      },
      keyframes: {
        pulse_cta: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(249,115,22,0.7)' },
          '50%': { transform: 'scale(1.04)', boxShadow: '0 0 0 10px rgba(249,115,22,0)' },
        },
        slide_up: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        hero_progress: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(3deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        snow_fall: {
          '0%': { transform: 'translateY(-10vh) translateX(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(110vh) translateX(30px)', opacity: '0' },
        },
        slide_in_right: {
          '0%': { opacity: '0', transform: 'translateX(120%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        flip: {
          '0%': { transform: 'rotateX(90deg)', opacity: '0' },
          '100%': { transform: 'rotateX(0)', opacity: '1' },
        },
        blob_drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(40px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-30px, 20px) scale(0.95)' },
        },
        glass_sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '60%, 100%': { transform: 'translateX(320%) skewX(-20deg)' },
        },
      },
      animation: {
        blob_drift: 'blob_drift 18s ease-in-out infinite',
        glass_sheen: 'glass_sheen 7s ease-in-out infinite',
        marquee: 'marquee 45s linear infinite',
        float: 'float 6s ease-in-out infinite',
        snow_fall: 'snow_fall 12s linear infinite',
        slide_in_right: 'slide_in_right 0.6s cubic-bezier(0.22,1,0.36,1) forwards',
        flip: 'flip 0.4s ease-out',
        pulse_cta: 'pulse_cta 2s ease-in-out infinite',
        slide_up: 'slide_up 0.65s ease-out forwards',
        hero_progress: 'hero_progress 5s linear forwards',
      },
    },
  },
  plugins: [],
}
