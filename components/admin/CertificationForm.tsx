'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useForm } from 'react-hook-form'

import ImageInput from '@/components/admin/ImageInput'
import type { Certification } from '@/data/types'

interface CertificationFormProps {
  certification?: Certification | null
  onSave: (certification: Certification) => void
  onClose: () => void
}

export default function CertificationForm({ certification, onSave, onClose }: CertificationFormProps) {
  const [imagePreview, setImagePreview] = useState(certification?.image ?? '')

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: (certification || {}) as Partial<Certification>,
  })

  const onSubmit = (data: Partial<Certification>) => {
    onSave({
      ...(certification || {}),
      id: certification?.id,
      title: data.title || '',
      source: data.source || '',
      description: data.description || '',
      image: imagePreview,
      reference: data.reference || '#',
      file: data.file || '#',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-white/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {certification ? 'Modifier le certificat' : 'Nouveau certificat'}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors" title="Fermer">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-slate-700 dark:text-white mb-2">Titre</label>
            <input
              {...register('title', { required: 'Le titre est requis' })}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
            />
            {typeof errors.title?.message === 'string' && (
              <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-slate-700 dark:text-white mb-2">Organisme / Source</label>
            <input
              {...register('source', { required: "L'organisme est requis" })}
              placeholder="Ex: Coursera, 10.000 Codeurs…"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-white mb-2">Description</label>
            <textarea
              {...register('description', { required: 'La description est requise' })}
              rows={6}
              placeholder="Markdown supporté : **gras**, *liste*, # titre…"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white resize-none font-mono text-sm"
            />
            <p className="text-slate-500 dark:text-gray-400 text-xs mt-1">
              Markdown : **gras**, *italique*, # titre, - liste, retour à la ligne
            </p>
          </div>

          <ImageInput
            value={imagePreview}
            onChange={setImagePreview}
            label="Image du certificat"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 dark:text-white mb-2">Lien de vérification</label>
              <input
                {...register('reference')}
                placeholder="https://… ou #"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-white mb-2">Fichier PDF (chemin)</label>
              <input
                {...register('file')}
                placeholder="/documents/certificat.pdf ou #"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium">
              {certification ? 'Mettre à jour' : 'Créer'}
            </button>
            <button type="button" onClick={onClose} className="px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white rounded-lg">
              Annuler
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}
