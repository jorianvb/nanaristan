'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function MovieForm() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(e.currentTarget)
        const movie = {
            title: formData.get('title') as string,
            director: formData.get('director') as string,
            year: parseInt(formData.get('year') as string),
            genre: formData.get('genre') as string,
            rating: parseFloat(formData.get('rating') as string),
            poster_url: formData.get('poster_url') as string || null,
            trailer_url: formData.get('trailer_url') as string || null,
        }

        const { error: insertError } = await supabase
            .from('movies')
            .insert([movie])

        if (insertError) {
            setError(insertError.message)
            setLoading(false)
        } else {
            router.push('/')
            router.refresh()
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg space-y-4">
            <div>
                <label className="block text-sm font-medium mb-2">Titre *</label>
                <input
                    type="text"
                    name="title"
                    required
                    className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Réalisateur *</label>
                <input
                    type="text"
                    name="director"
                    required
                    className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-2">Année *</label>
                    <input
                        type="number"
                        name="year"
                        required
                        min="1900"
                        max="2100"
                        className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Note *</label>
                    <input
                        type="number"
                        name="rating"
                        required
                        min="0"
                        max="10"
                        step="0.1"
                        className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Genre *</label>
                <select
                    name="genre"
                    required
                    className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                    <option value="">Sélectionner...</option>
                    <option value="Action">Action</option>
                    <option value="Comédie">Comédie</option>
                    <option value="Drame">Drame</option>
                    <option value="Science-Fiction">Science-Fiction</option>
                    <option value="Horreur">Horreur</option>
                    <option value="Thriller">Thriller</option>
                    <option value="Romance">Romance</option>
                    <option value="Aventure">Aventure</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">URL de l'affiche</label>
                <input
                    type="url"
                    name="poster_url"
                    placeholder="https://..."
                    className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">URL de la bande-annonce</label>
                <input
                    type="url"
                    name="trailer_url"
                    placeholder="https://youtube.com/..."
                    className="w-full px-4 py-2 bg-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded-lg text-sm">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 py-3 rounded-lg font-semibold transition"
            >
                {loading ? '⏳ Ajout en cours...' : '✅ Ajouter le film'}
            </button>
        </form>
    )
}
