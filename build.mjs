/**
 * build.mjs — Run this directly in your terminal to build the project.
 *
 * Usage (from the project root):
 *   node build.mjs
 *
 * Or use the standard npm script:
 *   npm run build
 *   npm run lint
 */
import { build } from 'vite'
import { readdir, stat } from 'fs/promises'
import path from 'path'

async function getDirSize(dir) {
  let total = 0
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      total += await getDirSize(full)
    } else {
      const s = await stat(full)
      total += s.size
    }
  }
  return total
}

async function run() {
  console.log('\n🔨 Building Studio 2020 Architects website...\n')
  await build()

  // Report bundle size
  try {
    const distDir = path.resolve('dist')
    const bytes = await getDirSize(distDir)
    const kb = (bytes / 1024).toFixed(1)
    const mb = (bytes / 1024 / 1024).toFixed(2)
    console.log(`\n📦 Total dist/ size: ${kb} KB (${mb} MB)`)
    console.log('✅ Build complete — ready for deployment.\n')
  } catch {
    console.log('\n✅ Build complete.\n')
  }
}

run().catch((e) => {
  console.error('Build failed:', e.message)
  process.exit(1)
})
