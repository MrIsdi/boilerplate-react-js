import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    include: ['tests/**/*.test.jsx'], // Look for test files in the 'tests' directory
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest-setup.js'],
    alias: {
      './assets/react.svg': path.resolve(__dirname, '__mocks__/svgMock.js'), // Mock for react.svg
      '/vite.svg': path.resolve(__dirname, '__mocks__/svgMock.js'), // Mock for vite.svg
      './App.css': path.resolve(__dirname, '__mocks__/styleMock.js'), // Mock for App.css
    },
  },
})
