#!/usr/bin/env node
/**
 * local-https.js — Run Next.js on HTTPS locally with a trusted SSL cert
 * 
 * Requires mkcert: https://github.com/FiloSottile/mkcert
 * 
 * Setup (one-time):
 *   Windows: winget install FiloSottile.mkcert
 *   Mac:     brew install mkcert
 *
 * Then run:
 *   node local-https.js
 *
 * This starts the app at https://localhost:3443
 */

const { createServer } = require('https')
const { parse } = require('url')
const next = require('next')
const fs = require('fs')
const path = require('path')

const CERT_DIR = path.join(__dirname, 'certificates')
const CERT_FILE = path.join(CERT_DIR, 'localhost.pem')
const KEY_FILE = path.join(CERT_DIR, 'localhost-key.pem')
const PORT = 3443

// Check certificates exist
if (!fs.existsSync(CERT_FILE) || !fs.existsSync(KEY_FILE)) {
  console.error('\n❌ SSL certificates not found.')
  console.error('\nRun these commands first:\n')
  console.error('  1. Install mkcert:')
  console.error('     Windows: winget install FiloSottile.mkcert')
  console.error('     Mac:     brew install mkcert\n')
  console.error('  2. Set up local CA (one-time only):')
  console.error('     mkcert -install\n')
  console.error('  3. Generate certificates for this project:')
  console.error(`     mkdir certificates`)
  console.error(`     cd certificates`)
  console.error(`     mkcert localhost 127.0.0.1 ::1\n`)
  console.error(`  4. Rename the files:`)
  console.error(`     Rename to localhost.pem and localhost-key.pem\n`)
  process.exit(1)
}

const app = next({ dev: true })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(
    {
      key:  fs.readFileSync(KEY_FILE),
      cert: fs.readFileSync(CERT_FILE),
    },
    async (req, res) => {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    }
  ).listen(PORT, (err) => {
    if (err) throw err
    console.log('\n✅ Sutra running on HTTPS locally:')
    console.log(`\n   https://localhost:${PORT}\n`)
    console.log('   Camera and OAuth both work correctly over HTTPS.')
    console.log('   Your SSL certificate is trusted by the browser (via mkcert).\n')
  })
})
