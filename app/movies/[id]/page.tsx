import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import DeleteButton from './DeleteButton'

export default async function MovieDetailPage({
                                                  params
                                              }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const { data: movie, error } = await supabase
        .from('movies')
        .select('*')
        .eq('id', id)
        .single()

    if (error || !movie) {
        notFound()
    }

    // Extraire l'ID YouTube de l'URL
    const getYoutubeId = (url: string | null) => {
        if (!url) return null
        const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/)
        return match ? match[1] : null
    }

    const youtubeId = getYoutubeId(movie.trailer_url)

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Header avec bouton retour */}
            <div className="bg-gray-800 border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
                    <Link
                        href="/"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        ← Retour à la liste
                    </Link>
                    { user ? (
                    <div className="flex gap-3">

                        <Link
                            href={`/movies/${movie.id}/edit`}
                            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
                        >
                            ✏️ Modifier
                        </Link>
                        <DeleteButton movieId={movie.id} />
                    </div>) : null
                    }
                </div>
            </div>

            {/* Contenu principal */}
            <div className="max-w-7xl mx-auto px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Colonne gauche : Poster */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            <div className="relative h-[600px] rounded-xl overflow-hidden shadow-2xl">
                                {movie.poster_url ? (
                                    <Image
                                        src={movie.poster_url}
                                        alt={movie.title}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                                        <span className="text-9xl">🎬</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Colonne droite : Infos */}
                    <div className="lg:col-span-2">
                        {/* Titre */}
                        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                            {movie.title}
                        </h1>

                        {/* Métadonnées */}
                        <div className="flex flex-wrap gap-4 mb-8 text-lg">
                            {movie.year && (
                                <span className="text-gray-400">📅 {movie.year}</span>
                            )}
                            {movie.director && (
                                <span className="text-gray-400">🎬 {movie.director}</span>
                            )}
                            {movie.rating && (
                                <span className="text-yellow-500 font-bold">⭐ {movie.rating}/10</span>
                            )}
                        </div>

                        {/* Genre */}
                        {movie.genre && (
                            <div className="mb-8">
                <span className="bg-purple-900/50 text-purple-300 px-4 py-2 rounded-full">
                  {movie.genre}
                </span>
                            </div>
                        )}

                        {/* Synopsis */}
                        {movie.synopsis && (
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold mb-4 text-purple-400">Synopsis</h2>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    {movie.synopsis}
                                </p>
                            </div>
                        )}

                        {/* Bande-annonce */}
                        {youtubeId && (
                            <div>
                                <h2 className="text-2xl font-bold mb-4 text-purple-400">Bande-annonce</h2>
                                <div className="aspect-video rounded-xl overflow-hidden shadow-2xl">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/${youtubeId}`}
                                        title="YouTube video player"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
