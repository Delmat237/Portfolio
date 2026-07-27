'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Plus, Trash2 } from 'lucide-react'
import { useForm } from 'react-hook-form'

import ImageInput from '@/components/admin/ImageInput'
import type { Association } from '@/data/types'

interface AssociationFormProps {
  association?: Association | null
  onSave: (association: Association) => void
  onClose: () => void
}

export default function AssociationForm({ association, onSave, onClose }: AssociationFormProps) {
  const [roles, setRoles] = useState<string[]>(association?.roles ?? [])
  const [newRole, setNewRole] = useState('')
  const [images, setImages] = useState<string[]>(association?.images ?? [])
  const [pendingImage, setPendingImage] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: (association || {}) as Partial<Association>,
  })

  const onSubmit = (data: Partial<Association>) => {
    onSave({
      ...(association || {}),
      id: association?.id,
      title: data.title || '',
      description: data.description || '',
      duration: data.duration || undefined,
      link: data.link || undefined,
      roles,
      images,
    })
  }

  const addRole = () => {
    const role = newRole.trim()
    if (role && !roles.includes(role)) {
      setRoles([...roles, role])
      setNewRole('')
    }
  }

  const removeRole = (role: string) => {
    setRoles(roles.filter((r) => r !== role))
  }

  const addImage = () => {
    const url = pendingImage.trim()
    if (url && !images.includes(url)) {
      setImages([...images, url])
      setPendingImage('')
    }
  }

  const removeImage = (url: string) => {
    setImages(images.filter((img) => img !== url))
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
            {association ? "Modifier l'engagement" : 'Nouvel engagement'}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 dark:text-white mb-2">Durée</label>
              <input
                {...register('duration')}
                placeholder="Ex: 2026 - Présent"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-white mb-2">Lien</label>
              <input
                {...register('link')}
                placeholder="https://..."
                className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-white mb-2">Description</label>
            <textarea
              {...register('description', { required: 'La description est requise' })}
              rows={5}
              placeholder="Markdown supporté : **gras**, *liste*, # titre…"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white resize-none font-mono text-sm"
            />
            <p className="text-slate-500 dark:text-gray-400 text-xs mt-1">
              Markdown : **gras**, *italique*, # titre, - liste, retour à la ligne
            </p>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-white mb-2">Rôles</label>
            <div className="flex space-x-2 mb-3">
              <input
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="flex-1 px-4 py-2 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-slate-900 dark:text-white"
                placeholder="Ex: Ambassadeur, Président…"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())}
              />
              <button type="button" onClick={addRole} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                <Plus size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <span
                  key={role}
                  className="flex items-center space-x-2 px-3 py-1 bg-blue-600/30 text-blue-300 rounded-full text-sm"
                >
                  <span>{role}</span>
                  <button type="button" onClick={() => removeRole(role)} className="text-red-400 hover:text-red-300">
                    <Trash2 size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <ImageInput
              value={pendingImage}
              onChange={setPendingImage}
              label="Ajouter une image"
            />
            <button
              type="button"
              onClick={addImage}
              disabled={!pendingImage.trim()}
              className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg text-sm"
            >
              Ajouter à la galerie
            </button>
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((url) => (
                  <div key={url} className="relative group rounded-lg overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src={url} alt="" className="w-full h-24 object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(url)}
                      className="absolute top-1 right-1 p-1 bg-red-600/90 text-white rounded"
                      title="Retirer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-4 pt-4">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium">
              {association ? 'Mettre à jour' : 'Créer'}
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
