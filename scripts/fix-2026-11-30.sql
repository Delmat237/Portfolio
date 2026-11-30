-- Corrections du contenu du portfolio (2026-11-30)
-- À coller dans Supabase > SQL Editor > New query, puis "Run".

BEGIN;

-- Stage ANTIC : contenu réel (projet SAARIVA, CIRT)
UPDATE "Experience" SET
  title = 'Stagiaire Cybersécurité & Modélisation des SI — Projet SAARIVA',
  company = 'ANTIC — CIRT (Centre de Réponse aux Incidents de Sécurité Informatique)',
  location = 'Bastos, Yaoundé, Cameroun',
  period = 'Juillet - Septembre 2026',
  description = ARRAY[
    'Cadrage de SAARIVA (Système Automatisé d''Analyse de Risques et d''Identification des Vulnérabilités d''Architecture) : état de l''art, cahier des charges, étude du standard CVSS',
    'Benchmark des outils de modélisation de SI, choix d''un modèle pivot en graphe (Neo4j, Cytoscape.js)',
    'Formalisation mathématique d''un SI, de ses vulnérabilités et des chemins d''attaque (graphe de propriétés, invariants)',
    'Threat modeling STRIDE et PASTA pour le moteur d''analyse de risques',
    'Analyse et conception UML du module de modélisation : éditeur graphique, import d''architectures (ArchiMate), versionnage',
    'Ingestion des bulletins de sécurité du CIRT en catalogue d''actifs structuré (JSON)'
  ],
  "updatedAt" = now()
WHERE id = 5;

-- Formation : fautes, MGP, doublon ENSTA
UPDATE "Education" SET title = '4ème année Génie Informatique',
  institution = 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)',
  grade = 'MGP : 3.27/4.0', status = 'Terminé', "updatedAt" = now()
WHERE id = 1;

UPDATE "Education" SET title = '3ème année Génie Informatique',
  institution = 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)', "updatedAt" = now()
WHERE id = 2;

UPDATE "Education" SET title = '5ème année Génie Informatique',
  institution = 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)', "updatedAt" = now()
WHERE id = 7;

UPDATE "Education" SET location = 'Palaiseau, France',
  description = 'Double diplôme avec l''ENSPY : majeure Informatique (STIC), spécialisation Data & Intelligence Artificielle.',
  "updatedAt" = now()
WHERE id = 8;

DELETE FROM "Education" WHERE id = 6 AND title = '2A STIC';

-- Certificat C : lien de vérification (point manquant)
UPDATE "Certification" SET reference = 'https://openclassrooms.com/fr/course-certificates/2277235695', "updatedAt" = now()
WHERE id = 8;

COMMIT;
