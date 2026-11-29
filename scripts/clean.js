import { lstatSync, rmdirSync, unlinkSync } from 'node:fs'

const build = new URL('../build', import.meta.url)

try {
  if (!lstatSync(build).isDirectory()) {
    throw new Error('build/ phải là thư mục của repo.')
  }
  try {
    unlinkSync(new URL('../build/stale-output.txt', import.meta.url))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  rmdirSync(build)
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
