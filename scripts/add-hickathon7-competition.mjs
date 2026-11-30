/**
 * Ajoute (ou met à jour) la compétition Hi!ckathon #7 en base, en tête de liste.
 * Usage : npm run db:add-hickathon7
 */
import { spawnSync } from 'child_process'
import { writeFileSync, unlinkSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { readFileSync, existsSync } from 'fs'

import { applyDatabaseUrlEnv } from './normalize-database-url.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function loadEnvFile(filename) {
  const path = resolve(root, filename)
  if (!existsSync(path)) return
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!(key in process.env)) process.env[key] = value
  }
}

loadEnvFile('.env')
loadEnvFile('.env.local')
if (!applyDatabaseUrlEnv()) {
  console.error('DATABASE_URL manquant')
  process.exit(1)
}

const tmp = resolve(root, 'scripts/.tmp-add-hickathon7.ts')
writeFileSync(
  tmp,
  `
import { PrismaClient } from '@prisma/client'
import competitionData from '../data/competition'

const prisma = new PrismaClient()

const TITLE = 'Hi!ckathon #7 — Hi! PARIS (HEC Paris × IP Paris)'

async function main() {
  const entry = competitionData.find((c) => c.title === TITLE)
  if (!entry) throw new Error('Entrée introuvable dans data/competition.ts')

  const existing = await prisma.competition.findFirst({ where: { title: TITLE } })
  if (existing) {
    await prisma.competition.update({ where: { id: existing.id }, data: { ...entry } })
    console.log('✅ Hi!ckathon #7 mis à jour (id=' + existing.id + ').')
    return
  }

  const { _min } = await prisma.competition.aggregate({ _min: { sortOrder: true } })
  const row = await prisma.competition.create({
    data: { ...entry, sortOrder: (_min.sortOrder ?? 0) - 1 },
  })
  console.log('✅ Hi!ckathon #7 ajouté en base (id=' + row.id + ').')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
`
)

const result = spawnSync('npx', ['tsx', tmp], {
  cwd: root,
  stdio: 'inherit',
  env: process.env,
})

try {
  unlinkSync(tmp)
} catch {
  // ignore
}

process.exit(result.status ?? 1)
