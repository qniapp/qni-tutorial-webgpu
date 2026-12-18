import { chromium, defineConfig } from '@playwright/test'

const port = Number(process.env.QNI_TEST_PORT ?? 4322)

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/pinned-embed-mobile.spec.ts',
  fullyParallel: true,
  workers: 1,
  // Per-test durations in CI logs keep shard balancing measurable.
  reporter: 'list',
  timeout: 60_000,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 1280, height: 900 },
    headless: true,
    launchOptions: {
      executablePath: chromium.executablePath(),
      args: [
        '--enable-features=WebGPU,WebGPUDeveloperFeatures,WebGPUService,Vulkan',
        '--enable-unsafe-webgpu',
        '--enable-dawn-features=allow_unsafe_apis,enable_immediate_error_handling',
        '--ignore-gpu-blocklist',
        '--disable-gpu-sandbox',
        '--no-sandbox',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--use-vulkan=swiftshader',
      ],
    },
  },
  webServer: {
    command: `pnpm run preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `http://127.0.0.1:${port}/qni-tutorial-webgpu/`,
    reuseExistingServer: false,
  },
})
