import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const payloadCLI = fileURLToPath(new URL('node_modules/payload/bin.js', root))
const nextCLI = fileURLToPath(new URL('node_modules/next/dist/bin/next', root))
const env = { ...process.env, NODE_ENV: 'production' }
const port = process.env.PORT || '3000'

let activeProcess
let shutdownSignal

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    shutdownSignal = signal
    activeProcess?.kill(signal)
  })
}

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, { env, stdio: 'inherit' })
    activeProcess = child

    child.once('error', reject)
    child.once('exit', (code, signal) => {
      activeProcess = undefined
      resolve({ code, signal })
    })

    if (shutdownSignal) child.kill(shutdownSignal)
  })
}

const migrations = await run([payloadCLI, 'migrate'])
if (shutdownSignal) process.exit(0)
if (migrations.code !== 0 || migrations.signal) {
  process.exit(migrations.code ?? 1)
}

const server = await run([nextCLI, 'start', '--hostname', '0.0.0.0', '--port', port])

process.exitCode = server.code ?? (shutdownSignal ? 0 : 1)
