import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const railFile = '.private/rail.json'
const privateValues = existsSync(railFile)
  ? Object.values(JSON.parse(readFileSync(railFile, 'utf8'))).flat()
  : []

for (const entry of readdirSync('dist-edgeone', { recursive: true, withFileTypes: true })) {
  const path = join(entry.parentPath, entry.name)
  if (entry.isDirectory()) continue
  if (!entry.isFile() || !/\.(?:html|css|js|webp|png|svg|webmanifest|txt|json)$/.test(entry.name)) {
    throw new Error(`公开包内出现未审核的文件类型：${path}`)
  }
  const content = readFileSync(path)
  if (privateValues.some(value => content.includes(value))) {
    throw new Error(`公开包包含本机车厢或座位信息：${path}`)
  }
  if (/\.(webp|png)$/.test(entry.name)) continue
  const sensitive = /\d{1,2}\s*车厢|\d{1,2}车\s*\d{1,2}[ABCDF]|(?:订单号|预订号|取票码|证件号)\s*[：:]?\s*[A-Za-z0-9]{5,}|AKID[\w]{16,}|github_pat_\w+|gh[pousr]_\w{20,}|-----BEGIN [^\n]*PRIVATE KEY|\/Users\//
  if (sensitive.test(content.toString())) throw new Error(`公开包疑似包含私人信息，请检查：${path}`)
}
