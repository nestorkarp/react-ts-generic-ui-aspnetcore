import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  const isLibraryBuild = mode === 'library'

  return {
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
    build: isLibraryBuild
      ? {
        outDir: 'dist/library',
        emptyOutDir: true,
        copyPublicDir: false,
        lib: {
          entry: 'src/library/index.ts',
          formats: ['es'],
          fileName: 'index',
          cssFileName: 'index',
        },
        rolldownOptions: {
          external: [
            /^react(?:\/.*)?$/,
            /^react-bootstrap(?:\/.*)?$/,
            /^@hookform\/resolvers(?:\/.*)?$/,
            'react-hook-form',
            'zod',
          ],
        },
      }
      : {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [
                  {
                    name: 'react-vendor',
                    test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                  },
                  {
                    name: 'bootstrap-vendor',
                    test: /node_modules[\\/](?:react-bootstrap|@restart)[\\/]/,
                  },
                ],
              },
            },
          },
        },
  }
})
