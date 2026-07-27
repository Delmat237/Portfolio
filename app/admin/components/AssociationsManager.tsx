'use client'

import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react'

import type { Association } from '@/data/types'
import MarkdownContent from '@/components/MarkdownContent'

type AssociationsManagerProps = {
  associations: Association[]
  onDelete: (id: number) => void
  setShowForm: (show: boolean) => void
  setEditingAssociation: (association: Association | null) => void
}

export default function AssociationsManager({
  associations,
  onDelete,
  setShowForm,
  setEditingAssociation,
}: AssociationsManagerProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gestion des Engagements</h2>
        <button
          onClick={() => {
            setEditingAssociation(null)
            setShowForm(true)
          }}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={18} />
          <span>Nouvel engagement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {associations.map((association) => (
          <motion.div
            key={association.id ?? association.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-100 dark:bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-slate-200 dark:border-white/20"
          >
            {association.images?.[0] && (
              <img
                src={association.images[0]}
                alt={association.title}
                className="w-full h-36 object-cover"
              />
            )}
            <div className="p-6">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{association.title}</h3>
                  {association.duration && (
                    <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">{association.duration}</p>
                  )}
                  <div className="mt-3 line-clamp-4">
                    <MarkdownContent content={association.description} />
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {association.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2 py-1 bg-blue-600/30 text-blue-300 rounded text-xs"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                  {association.link && association.link !== '#' && (
                    <a
                      href={association.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-xs text-primary-400 hover:underline"
                    >
                      <ExternalLink size={12} />
                      Lien
                    </a>
                  )}
                </div>
                <div className="flex space-x-2 shrink-0">
                  <button
                    onClick={() => {
                      setEditingAssociation(association)
                      setShowForm(true)
                    }}
                    className="p-2 text-blue-400 hover:text-blue-300"
                    title="Modifier"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => association.id && onDelete(association.id)}
                    className="p-2 text-red-400 hover:text-red-300"
                    title="Supprimer"
                    disabled={!association.id}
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
