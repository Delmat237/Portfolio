'use client'

import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react'

import type { Certification } from '@/data/types'
import MarkdownContent from '@/components/MarkdownContent'

type CertificationsManagerProps = {
  certifications: Certification[]
  onDelete: (id: number) => void
  setShowForm: (show: boolean) => void
  setEditingCertification: (certification: Certification | null) => void
}

export default function CertificationsManager({
  certifications,
  onDelete,
  setShowForm,
  setEditingCertification,
}: CertificationsManagerProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gestion des Certificats</h2>
        <button
          onClick={() => {
            setEditingCertification(null)
            setShowForm(true)
          }}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={18} />
          <span>Nouveau certificat</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((certification) => (
          <motion.div
            key={certification.id ?? certification.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-100 dark:bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-slate-200 dark:border-white/20"
          >
            {certification.image && (
              <img
                src={certification.image}
                alt={certification.title}
                className="w-full h-36 object-cover"
              />
            )}
            <div className="p-5">
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{certification.title}</h3>
                  <p className="text-blue-600 dark:text-blue-300 text-sm mt-1">{certification.source}</p>
                  <div className="mt-3 line-clamp-4">
                    <MarkdownContent content={certification.description} />
                  </div>
                  {certification.reference && certification.reference !== '#' && (
                    <a
                      href={certification.reference}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-xs text-primary-400 hover:underline"
                    >
                      <ExternalLink size={12} />
                      Vérifier
                    </a>
                  )}
                </div>
                <div className="flex space-x-2 shrink-0">
                  <button
                    onClick={() => {
                      setEditingCertification(certification)
                      setShowForm(true)
                    }}
                    className="p-2 text-blue-400 hover:text-blue-300"
                    title="Modifier"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => certification.id && onDelete(certification.id)}
                    className="p-2 text-red-400 hover:text-red-300"
                    title="Supprimer"
                    disabled={!certification.id}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
