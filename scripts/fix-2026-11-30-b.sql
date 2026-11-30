-- Corrections du contenu du portfolio, partie 2 (2026-11-30)
-- À coller dans Supabase > SQL Editor > New query, puis "Run".

BEGIN;

-- Hi!ckathon #7 : n'existait que dans le seed, absent de la base
INSERT INTO "Competition" (title, position, description, date, team, technologies, link, image, "sortOrder", "updatedAt")
SELECT 'Hi!ckathon #7 — Hi! PARIS (HEC Paris × IP Paris)', 'Finaliste',
  'Finaliste parmi 65 équipes et plus de 400 étudiants, sur le thème « AI & Democracy » (ENSTA Paris, novembre 2026). Projet « When does anger become a climate? » : estimation de la valence et de l''arousal de 372 812 discours de quatre parlements (Assemblée nationale, Sénat, House of Commons, Congrès américain) sans données étiquetées ni modèle pré-entraîné (CCC 0,61 / 0,75 au classement intermédiaire), puis règle statistique publique, fixée à l''avance, pour distinguer un pic de colère d''un climat durable, avec tests de robustesse. Projet présenté en finale lors de la cérémonie de clôture.',
  'Novembre 2026', 'Équipe 5 (5 membres)',
  ARRAY['NLP','Machine Learning','LightGBM','Python','Statistiques'],
  'https://pitch-hi-paris.vercel.app/', '/images/hickathon7-team5.jpeg',
  (SELECT COALESCE(MIN("sortOrder"),0) - 1 FROM "Competition"), now()
WHERE NOT EXISTS (SELECT 1 FROM "Competition" WHERE title LIKE 'Hi!ckathon #7%');

-- Certificats OpenClassrooms : PDF absents du site (404) -> pas de bouton de téléchargement
UPDATE "Certification" SET file = '#', "updatedAt" = now() WHERE id IN (8, 9, 10)
  AND file IN ('/c-programming-certification.pdf','/deep-learning-certification.pdf','/web-development-certification.pdf');

-- Projet SAARIVA (stage ANTIC / CIRT)
INSERT INTO "Project" (title, description, image, technologies, category, tag, github, status, demo, "sortOrder", "updatedAt")
SELECT 'SAARIVA : Analyse de risques d''architectures SI',
  'Système Automatisé d''Analyse de Risques et d''Identification des Vulnérabilités d''Architecture, conçu au CIRT de l''ANTIC (stage, juillet–septembre 2026, en binôme). Modèle pivot en graphe (Neo4j) issu d''une formalisation mathématique du SI, de ses vulnérabilités et des chemins d''attaque ; threat modeling STRIDE/PASTA et scoring CVSS ; conception d''un studio de modélisation (éditeur graphique, import ArchiMate/CSV, versionnage) et ingestion des bulletins de sécurité du CIRT en catalogue d''actifs.',
  '/images/saariva.png',
  ARRAY['Neo4j','Graphes','CVSS','STRIDE / PASTA','UML','Cytoscape.js'],
  'Cybersécurité', NULL, '#', 'Terminé', '#',
  (SELECT COALESCE(MIN("sortOrder"),0) - 1 FROM "Project"), now()
WHERE NOT EXISTS (SELECT 1 FROM "Project" WHERE title LIKE 'SAARIVA%');

-- Projet DataPipe (Cursor Hackathon, 2e place)
INSERT INTO "Project" (title, description, image, technologies, category, tag, github, status, demo, "sortOrder", "updatedAt")
SELECT 'DataPipe : ETL visuel pour pipelines bancaires',
  'ETL visuel pour les flux de données bancaires, 2e place au Cursor Hackathon J.U.I.N 2026. Interface nodale en glisser-déposer pour orchestrer l''import (CSV/JSON/SQL), le nettoyage, le filtrage et l''anonymisation, avec un assistant IA qui traduit des instructions en langage naturel en code de transformation (SQL, scripts de nettoyage).',
  '/images/datapipe.jpg',
  ARRAY['Next.js','SQL','ETL','Assistant IA','Data Engineering'],
  'Intelligence Artificielle', NULL,
  'https://github.com/Delmat237/DataPipe---ETL-Visuel-pour-Pipelines-Bancaires', 'Terminé', '#',
  (SELECT COALESCE(MIN("sortOrder"),0) - 2 FROM "Project"), now()
WHERE NOT EXISTS (SELECT 1 FROM "Project" WHERE title LIKE 'DataPipe%');

COMMIT;
