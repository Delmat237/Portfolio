import type { Experience } from './types'

const experienceData: Experience[] = [
  {
    title: 'Stagiaire Cybersécurité & Modélisation des SI — Projet SAARIVA',
    company: 'ANTIC — CIRT (Centre de Réponse aux Incidents de Sécurité Informatique)',
    location: 'Yaoundé, Cameroun',
    period: 'Juillet - Septembre 2026',
    description: [
      'Cadrage de SAARIVA (Système Automatisé d\'Analyse de Risques et d\'Identification des Vulnérabilités d\'Architecture) : état de l\'art, cahier des charges, étude du standard CVSS',
      'Benchmark des outils de modélisation de SI, choix d\'un modèle pivot en graphe (Neo4j, Cytoscape.js)',
      'Formalisation mathématique d\'un SI, de ses vulnérabilités et des chemins d\'attaque (graphe de propriétés, invariants)',
      'Threat modeling STRIDE et PASTA pour le moteur d\'analyse de risques',
      'Analyse et conception UML du module de modélisation : éditeur graphique, import d\'architectures (ArchiMate), versionnage',
      'Ingestion des bulletins de sécurité du CIRT en catalogue d\'actifs structuré (JSON)'
    ]
  },
  {
    title: 'Formateur Python & Machine Learning',
    company: 'Cellule IA — Club GI, ENSPY',
    location: 'Yaoundé, Cameroun',
    period: '2025 - Présent',
    description: [
      'Animation de sessions de formation en Python et Machine Learning dans le cadre du programme intensif du Club GI',
      'Conception et animation d\'ateliers sur l\'IA Agentique et les systèmes de RAG',
      'Encadrement et mentorat des étudiants sur des projets pratiques et leur portfolio GitHub'
    ]
  },
  {
    title: 'Stagiaire en Machine Learning',
    company: 'Codveda',
    location: 'Yaoundé, Cameroun',
    period: 'Octobre - Décembre 2025',
    description: [
      'Collecte et Préparation des Données (Web Scraping, Nettoyage (Preprocessing), Analyse Exploratoire (EDA))',
      'Modélisation et Apprentissage Automatique (Régression et Classification, Évaluation des Performances, Apprentissage Non Supervisé)',
      'Spécialisations Avancées (Séries Temporelles, NLP, Deep Learning)'
    ]
  },
  {
    title: 'Développeur Full-stack (Stage)',
    company: 'TOGETTECH — encadrement Pr. Dr. Ing. Thomas Djotio',
    location: 'Yaoundé, Cameroun',
    period: 'Juin - Septembre 2025',
    description: [
      'Création d\'interfaces utilisateur modernes avec FlutterFlow',
      'Intégration d\'APIs REST et GraphQL',
      'Optimisation des performances et SEO',
      'Collaboration étroite avec les équipes Backend et Model'
    ]
  }
]

export default experienceData
