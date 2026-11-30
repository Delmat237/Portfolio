import type { Education } from './types'

const educationData: Education[] = [
  {
    id: 6,
    title: "Double diplôme - Ingénieur, spécialisation Data & IA",
    institution: "ENSTA Paris (Institut Polytechnique de Paris)",
    location: "Palaiseau, France",
    period: "2026-2028",
    description: "Double diplôme avec l'ENSPY, avec une spécialisation en Data & Intelligence Artificielle.",
    status: "En cours",
    grade: "",
    skills: ["Data & IA", "Apprentissage automatique", "Optimisation", "Mathématiques appliquées", "Vision par ordinateur", "Systèmes multi-agents"]
  },
  {
    id: 1,
    title: "4ème année Génie Informatique",
    institution: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
    location: "Yaoundé, Cameroun",
    period: "2025-2026",
    description: "Formation généraliste en informatique couvrant la programmation, les systèmes, IoT et les réseaux.",
    status: "Terminé",
    grade: "MGP : 3.27/4.0",
    skills: ["Programmation", "Systèmes", "Réseaux", "Mathématiques", "Algorithmes", "IA", "Développement Web", "Base de données", "IoT"]
  },
  {
    id: 2,
    title: "3ème année Génie Informatique",
    institution: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
    location: "Yaoundé, Cameroun",
    period: "2024-2025",
    description: "Formation généraliste en informatique couvrant la programmation, les systèmes et les réseaux.",
    status: "Terminé",
    grade: "MGP: 3.16/4.0",
    skills: ["Programmation", "Systèmes", "Réseaux", "Mathématiques", "Algorithmes", "IA", "Développement Web", "Base de données"]
  },
  {
    id: 3,
    title: "Mathématique - Science - Physique (MSP)",
    institution: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
    location: "Yaoundé, Cameroun",
    period: "2022-2024",
    description: "Formation tronc commun (Classe préparatoire).",
    status: "Terminé",
    grade: "Mention: Très Bien",
    skills: ["Programmation", "Mathématiques", "Algorithmes", "Physique"]
  },
  {
    id: 4,
    title: "Licence en Mathématique",
    institution: "Faculté des Sciences - Université de Yaoundé I",
    location: "Yaoundé, Cameroun",
    period: "2020-2023",
    description: "Formation en Mathématiques Fondamentales.",
    status: "Terminé",
    grade: "Mention: Assez Bien",
    skills: ["Mathématiques", "Statistiques", "Algèbre", "Analyse", "Informatique"]
  },
  {
    id: 5,
    title: "Baccalauréat C",
    institution: "Lycée Bilingue de Mbalngong",
    location: "Yaoundé, Cameroun",
    period: "2019-2020",
    description: "Formation secondaire avec spécialisation en Mathématiques - Science - Physique.",
    status: "Terminé",
    grade: "Mention: Bien",
    skills: ["Mathématiques", "Sciences Physiques", "Informatique", "Anglais", "Français"]
  }
]

export default educationData
