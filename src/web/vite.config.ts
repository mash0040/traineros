/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Same-origin in dev, matching production where one App Service serves both. The session
    // cookie is first-party either way, which is what makes credentials: 'same-origin' work.
    proxy: {
      '/api': 'http://localhost:5216',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    // The suite runs in UTC regardless of the machine it runs on. Without this, a test that a
    // date is resolved against users.timezone rather than the browser's zone passes for free on
    // a developer sitting in that timezone — which is exactly what happened when this was
    // mutation-checked from Toronto. Pinning it makes the machine stop being an input.
    env: { TZ: 'UTC' },
    // Vitest forks a worker per test file, and each one builds its own jsdom — measured at
    // 4–6 seconds of CPU before a single assertion runs. At the default width (cores - 1)
    // those builds compete with the tests for the same cores. A starved test uses about the
    // same CPU but takes several times as long, and trips the 5s timeout.
    //
    // Halving the width made the suite faster and made that rare: 98s with 2–3 spurious
    // failures at the default, 70s green at 50% (#57). It did not end it (#167). Other load on
    // the machine still starves a worker, and the tests that go first are the ones that do the
    // most rendering: userEvent.type re-renders the screen on every keystroke, and the
    // add-client form redraws ~400 timezone options each time. So keep long typing out of tests
    // that are not about typing (src/testing/pasteInto.ts) before touching this number.
    //
    // A timed-out test is not stopped. It keeps typing into the next test's screen, so read the
    // first failure in a file and distrust the ones straight after it.
    //
    // Not `isolate: false` (state leaks between files: 8 failures) and not `pool: 'threads'`
    // (18 failures) — both were measured, both were worse.
    maxWorkers: '50%',
  },
})
