import { spawnSync } from 'node:child_process'
import electron from 'electron'
const result = spawnSync(electron, ['.', '--community-smoke'], {
  timeout: 60000, stdio: 'inherit', windowsHide: true
})
process.exitCode = result.status ?? 1
