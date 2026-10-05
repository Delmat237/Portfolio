/**
 * Ajoute la formation ENSTA Paris (double diplôme) si elle n'existe pas encore en base.
 * Usage : node scripts/add-ensta-education.mjs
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

const tmp = resolve(root, 'scripts/.tmp-add-ensta.ts')
writeFileSync(
  tmp,
  `
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const data = {
  title: 'Double diplôme - Ingénieur, spécialisation Data & IA',
  institution: 'ENSTA Paris (Institut Polytechnique de Paris)',
  location: 'Palaiseau, France',
  period: '2026-2027',
  description: "Double diplôme avec l'ENSPY, avec une spécialisation en Data & Intelligence Artificielle.",
  status: 'En cours',
  grade: '',
  skills: ['Data & IA', 'Apprentissage automatique', 'Optimisation', 'Mathématiques appliquées', 'Vision par ordinateur', 'Systèmes multi-agents'],
  sortOrder: -1,
}

async function main() {
  const existing = await prisma.education.findFirst({ where: { institution: data.institution } })
  if (existing) {
    await prisma.education.update({ where: { id: existing.id }, data })
    console.log('✅ Formation ENSTA mise à jour.')
    return
  }
  await prisma.education.create({ data })
  console.log('✅ Formation ENSTA ajoutée en base.')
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
