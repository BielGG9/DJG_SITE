/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      colors: {
        djg: {
          navy: '#0c2340',
          'navy-dark': '#071526',
          'navy-light': '#163660',
          cyan: '#00b4d8',
          'cyan-light': '#38bdf8',
          'cyan-dark': '#0284c7',
          orange: '#ea580c',
          'orange-hover': '#c2410c',
          gold: '#f59e0b',
        },
      },
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },
}

export default config
