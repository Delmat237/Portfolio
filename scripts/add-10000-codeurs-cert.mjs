/**
 * Ajoute le certificat 10.000 Codeurs s'il n'existe pas encore en base.
 * Usage : node scripts/add-10000-codeurs-cert.mjs
 */
import { spawnSync } from 'child_process'
import { writeFileSync, unlinkSync, readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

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

const TITLE =
  "Forum International des métiers du numérique et de l'Entrepreneuriat — 4e édition"

const DESCRIPTION = `Certificat de participation (18 juillet 2026) à la 4e édition du Forum International des métiers du numérique et de l'Entrepreneuriat.

**Ce que j'en ai retiré :**

* **Marketing de soi** — savoir se vendre, captiver l'attention, et valoriser son parcours (mentorat, bilinguisme FR/EN).
* **Métiers du numérique** — éviter le trop généraliste ; choisir une spécialité (IA, code, data, cloud/DevOps, web/mobile) et la maîtriser en profondeur.
* **Convaincre les entreprises** — confiance dans le numérique et l'IA, preuves de concept (PoC) et propositions concrètes.
* **Fondamentaux techniques** — Linux, réseaux, algorithmique et logique comme socle pour porter des solutions utiles.
* **ODD & entrepreneuriat** — lien développement économique, environnemental et social ; chaîne idée → problème → cible → vente.
* **Posture professionnelle & employabilité** — ateliers pratiques pour mieux se positionner sur le marché.`

const tmp = resolve(root, 'scripts/.tmp-add-cert.ts')
writeFileSync(
  tmp,
  `
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const TITLE = ${JSON.stringify(TITLE)}
const DESCRIPTION = ${JSON.stringify(DESCRIPTION)}

async function main() {
  const existing = await prisma.certification.findFirst({ where: { title: TITLE } })
  const data = {
    title: TITLE,
    source: '10.000 Codeurs & enewGen',
    description: DESCRIPTION,
    image: '/images/cert-10000-codeurs-2026.png',
    reference: '#',
    file: '#',
    sortOrder: 0,
  }

  if (existing) {
    await prisma.certification.update({ where: { id: existing.id }, data })
    console.log('✅ Certificat 10.000 Codeurs mis à jour (id=' + existing.id + ').')
    return
  }

  await prisma.certification.create({ data })
  console.log('✅ Certificat 10.000 Codeurs ajouté en base.')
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
