import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'

export default async function EditMoviePage({
                                                params
                                            }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()

    const { data: movie, error } = await supabase
        .from('movies')
        .select('*')
        .eq('id', id)
        .single()

    if (error || !movie) {
        notFound()
    }

    async function updateMovie(formData: FormData) {
        'use server'

        const supabase = await createClient()

        const title = formData.get('title') as string
        const director = formData.get('director') as string
        const year = formData.get('year') as string
        const genre = formData.get('genre') as string
        const rating = formData.get('rating') as string
        const poster_url = formData.get('poster_url') as string
        const trailer_url = formData.get('trailer_url') as string
        const synopsis = formData.get('synopsis') as string

        const { error } = await supabase
            .from('movies')
            .update({
                title,
                director: director || null,
                year: year ? parseInt(year) : null,
                genre: genre || null,
                rating: rating ? parseFloat(rating) : null,
                poster_url: poster_url || null,
                trailer_url: trailer_url || null,
                synopsis: synopsis || null,
            })
            .eq('id', id)

        if (error) {
            console.error('Erreur:', error)
            return
        }

        redirect(`/movies/${id}`)
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Header */}
            <div className="bg-gray-800 border-b border-gray-700">
                <div className="max-w-4xl mx-auto px-8 py-4">
                    <Link
                        href={`/movies/${id}`}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        ← Retour au film
                    </Link>
                </div>
            </div>

            {/* Formulaire */}
            <div className="max-w-4xl mx-auto px-8 py-12">
                <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                    ✏️ Modifier {movie.title}
                </h1>

                <form action={updateMovie} className="space-y-6">
                    {/* Titre */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium mb-2">
                            Titre <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            required
                            defaultValue={movie.title}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Réalisateur */}
                    <div>
                        <label htmlFor="director" className="block text-sm font-medium mb-2">
                            Réalisateur
                        </label>
                        <input
                            type="text"
                            id="director"
                            name="director"
                            defaultValue={movie.director || ''}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Année et Genre */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="year" className="block text-sm font-medium mb-2">
                                Année
                            </label>
                            <input
                                type="number"
                                id="year"
                                name="year"
                                min="1900"
                                max="2100"
                                defaultValue={movie.year || ''}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label htmlFor="genre" className="block text-sm font-medium mb-2">
                                Genre
                            </label>
                            <input
                                type="text"
                                id="genre"
                                name="genre"
                                defaultValue={movie.genre || ''}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Note */}
                    <div>
                        <label htmlFor="rating" className="block text-sm font-medium mb-2">
                            Note (sur 10)
                        </label>
                        <input
                            type="number"
                            id="rating"
                            name="rating"
                            min="0"
                            max="10"
                            step="0.1"
                            defaultValue={movie.rating || ''}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* URL du poster */}
                    <div>
                        <label htmlFor="poster_url" className="block text-sm font-medium mb-2">
                            URL du poster
                        </label>
                        <input
                            type="url"
                            id="poster_url"
                            name="poster_url"
                            defaultValue={movie.poster_url || ''}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* URL de la bande-annonce */}
                    <div>
                        <label htmlFor="trailer_url" className="block text-sm font-medium mb-2">
                            URL de la bande-annonce YouTube
                        </label>
                        <input
                            type="url"
                            id="trailer_url"
                            name="trailer_url"
                            defaultValue={movie.trailer_url || ''}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Synopsis */}
                    <div>
                        <label htmlFor="synopsis" className="block text-sm font-medium mb-2">
                            Synopsis
                        </label>
                        <textarea
                            id="synopsis"
                            name="synopsis"
                            rows={5}
                            defaultValue={movie.synopsis || ''}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Boutons */}
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-purple-500/50"
                        >
                            💾 Enregistrer les modifications
                        </button>
                        <Link
                            href={`/movies/${id}`}
                            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors text-center"
                        >
                            Annuler
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
