import { copyFile, mkdir } from 'node:fs/promises'

const source = 'node_modules/tom-select'
const output = 'site/vendor/tom-select'

await mkdir(output, { recursive: true })
await copyFile(`${source}/dist/js/tom-select.complete.min.js`, `${output}/tom-select.complete.min.js`)
await copyFile(`${source}/LICENSE`, `${output}/LICENSE`)
