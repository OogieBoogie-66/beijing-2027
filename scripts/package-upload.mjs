import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, renameSync } from 'node:fs'

const { headers } = JSON.parse(readFileSync('edgeone.json', 'utf8'))
writeFileSync('dist-edgeone/edgeone.json', JSON.stringify({ headers }, null, 2))
const archive = execFileSync('zip', ['-q', '-r', '-', '.', '-x', '*/.DS_Store', '.DS_Store'], {
  cwd: 'dist-edgeone', maxBuffer: 32 * 1024 * 1024,
})
writeFileSync('beijing-2027-upload.tmp', archive)
renameSync('beijing-2027-upload.tmp', 'beijing-2027-upload.zip')
