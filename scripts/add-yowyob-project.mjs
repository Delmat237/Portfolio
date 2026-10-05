/**
 * Ajoute le projet Yowyob ERP (stage Yowyob Inc. Ltd) si elle n'existe pas encore en base.
 * Usage : node scripts/add-yowyob-project.mjs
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

const tmp = resolve(root, 'scripts/.tmp-add-yowyob.ts')
writeFileSync(
  tmp,
  `
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const data = {
  title: 'Yowyob ERP : Accounting & Analytical',
  description: "Solution ERP de comptabilité et de comptabilité analytique développée lors de mon stage chez Yowyob Inc. Ltd : gestion des opérations financières et analyse de l'activité des entreprises, avec une interface web sécurisée par authentification.",
  image: '/images/logo.svg',
  technologies: ['ERP', 'Comptabilité', 'Application Web'],
  category: 'Full-Stack',
  tag: 'Stage Yowyob Inc. Ltd',
  github: '#',
  status: 'Terminé',
  demo: 'https://accounting.yowyob.com/',
  sortOrder: -1,
}

async function main() {
  const existing = await prisma.project.findFirst({ where: { demo: data.demo } })
  if (existing) {
    await prisma.project.update({ where: { id: existing.id }, data })
    console.log('✅ Projet Yowyob mis à jour.')
    return
  }
  await prisma.project.create({ data })
  console.log('✅ Projet Yowyob ajouté en base.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
`
)

const result = spawnSync('npx', ['tsx', tmp], { cwd: root, stdio: 'inherit', env: process.env })

try {
  unlinkSync(tmp)
} catch {
  // ignore
}

process.exit(result.status ?? 1)
