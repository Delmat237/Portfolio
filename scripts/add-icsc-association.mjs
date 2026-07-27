/**
 * Ajoute l'engagement ICSC Ambassador s'il n'existe pas encore en base.
 * Usage : node scripts/add-icsc-association.mjs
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

const tmp = resolve(root, 'scripts/.tmp-add-icsc.ts')
writeFileSync(
  tmp,
  `
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const TITLE = 'ICSC — International Computer Science Competition'

async function main() {
  const existing = await prisma.association.findFirst({ where: { title: TITLE } })
  if (existing) {
    console.log('Déjà présent (id=' + existing.id + '), mise à jour…')
    await prisma.association.update({
      where: { id: existing.id },
      data: {
        images: ['/images/icsc-ambassador.png'],
        description:
          "Ambassadeur officiel de l'ICSC (International Computer Science Competition) pour le Cameroun. Promotion de la compétition, sensibilisation au competitive programming et accompagnement des étudiants de Yaoundé. Page publique : [icscompetition.org/adelmat](https://icscompetition.org/en/adelmat).",
        roles: ['Ambassadeur officiel', 'Approved'],
        duration: '2026 - Présent',
        link: 'https://icscompetition.org/en/adelmat',
        sortOrder: 0,
      },
    })
    console.log('✅ Engagement ICSC mis à jour.')
    return
  }

  await prisma.association.create({
    data: {
      title: TITLE,
      images: ['/images/icsc-ambassador.png'],
      description:
        "Ambassadeur officiel de l'ICSC (International Computer Science Competition) pour le Cameroun. Promotion de la compétition, sensibilisation au competitive programming et accompagnement des étudiants de Yaoundé. Page publique : [icscompetition.org/adelmat](https://icscompetition.org/en/adelmat).",
      roles: ['Ambassadeur officiel', 'Approved'],
      duration: '2026 - Présent',
      link: 'https://icscompetition.org/en/adelmat',
      sortOrder: 0,
    },
  })
  console.log('✅ Engagement ICSC ajouté en base.')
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
