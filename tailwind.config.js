/** Tailwind v3 config for the city explorer pages (Surat, Ahmedabad) only. */
module.exports = {
  // Every class becomes ".explorer-root .class", so nothing outside the explorer pages is touched.
  important: '.explorer-root',
  // Only the city explorer files are scanned (shared components + one small wrapper and page per city).
  content: [
    './src/app/**/surat/**/*.{js,jsx}',
    './src/app/**/ahmedabad/**/*.{js,jsx}',
    './src/app/**/vadodara/**/*.{js,jsx}',
    './src/app/**/rajkot/**/*.{js,jsx}',
    './src/app/**/jamnagar/**/*.{js,jsx}',
    './src/app/**/bhavnagar/**/*.{js,jsx}',
    './src/app/**/gandhinagar/**/*.{js,jsx}',
    './src/app/**/somnath/**/*.{js,jsx}',
    './src/app/**/junagadh/**/*.{js,jsx}',
    './src/app/**/anand/**/*.{js,jsx}',
    './src/app/**/nadiad/**/*.{js,jsx}',
    './src/app/**/navsari/**/*.{js,jsx}',
    './src/app/**/morbi/**/*.{js,jsx}',
    './src/app/**/dwarka/**/*.{js,jsx}',
    './src/app/**/bhuj/**/*.{js,jsx}',
    './src/app/**/gandhidham/**/*.{js,jsx}',
    './src/components/city/**/*.{js,jsx}',
    './src/components/SuratExplorer.jsx',
    './src/components/AhmedabadExplorer.jsx',
    './src/components/VadodaraExplorer.jsx',
    './src/components/RajkotExplorer.jsx',
    './src/components/JamnagarExplorer.jsx',
    './src/components/BhavnagarExplorer.jsx',
    './src/components/GandhinagarExplorer.jsx',
    './src/components/SomnathExplorer.jsx',
    './src/components/JunagadhExplorer.jsx',
    './src/components/AnandExplorer.jsx',
    './src/components/NadiadExplorer.jsx',
    './src/components/NavsariExplorer.jsx',
    './src/components/MorbiExplorer.jsx',
    './src/components/DwarkaExplorer.jsx',
    './src/components/BhujExplorer.jsx',
    './src/components/GandhidhamExplorer.jsx',
  ],
  // Keep the rest of the site's styles (globals.css) as they are.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        navy: { deep: '#0b2350', DEFAULT: '#1b3a7a', light: '#24478f' },
        gold: { DEFAULT: '#f28c1b', hover: '#d9730a' },
        cream: '#fdf1dc',
      },
    },
  },
  plugins: [],
};
