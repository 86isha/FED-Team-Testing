

/** @type {import('tailwindcss').Config} */

module.exports = {
  theme: {
    extend: {
      keyframes: {
        "gradient-x": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        glow: {
          "0%, 100%": { textShadow: "0 0 10px #38bdf8, 0 0 20px #38bdf8, 0 0 40px #0ea5e9" },
          "50%": { textShadow: "0 0 20px #0ea5e9, 0 0 40px #38bdf8, 0 0 80px #38bdf8" },
        },
      },
      animation: {
        "gradient-x": "gradient-x 6s ease infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      
      colors: { },
      animation: {
        'spin-slow': 'spin 24s linear infinite',
      },
        
    },
  },
};


