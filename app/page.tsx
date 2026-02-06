import {createClient} from '@/lib/supabase/server'
import {Movie} from '@/types/database.types'
import Link from 'next/link'
import Image from 'next/image'
import SearchBar from "@/app/components/SearchBar";
import LogoutButton from '@/app/components/LogoutButton'


export default async function Home({
                                       searchParams,
                                   }: {
    searchParams: Promise<{ search?: string, genre?: string }>
}) {
    const {search, genre} = await searchParams
    const supabase = await createClient()

    // 🔐 VÉRIFIER L'AUTHENTIFICATION
    const {data: {user}} = await supabase.auth.getUser()

    let query = supabase
        .from('movies')
        .select('*')
        .order('created_at', {ascending: false})

    // Ajouter le filtre de recherche si présent
    if (search) {
        query = query.or(`title.ilike.%${search}%,director.ilike.%${search}%`)
    }

    // Filtre par genre
    if (genre && genre !== 'all') {
        query = query.eq('genre', genre)
    }

    const {data: movies, error} = await query
    // Récupérer tous les genres uniques
    const {data: genresData} = await supabase
        .from('movies')
        .select('genre')
        .not('genre', 'is', null)

    const genres = [...new Set(genresData?.map(m => m.genre).filter(Boolean))]
    if (error) {
        return (
            <div className="min-h-screen bg-gray-900 text-white p-8">
                <p className="text-red-500">Erreur : {error.message}</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                        🎬 Nanaristan
                    </h1>
                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                        {user ? (
                            // 👤 UTILISATEUR CONNECTÉ
                            <>
                <span className="text-gray-400 text-sm hidden sm:block">
                  👤 {user.email}
                </span>
                                <Link
                                    href="/movies/new"
                                    className="bg-blue-600 hover:bg-blue-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition text-sm sm:text-base"
                                >
                                    <span className="hidden sm:inline">➕ Ajouter un film</span>
                                    <span className="sm:hidden">➕</span>
                                </Link>
                                <LogoutButton/>
                            </>
                        ) : (
                            // 🔓 UTILISATEUR NON CONNECTÉ
                            <Link
                                href="/login"
                                className="bg-blue-600 hover:bg-blue-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition text-sm sm:text-base"
                            >
                                🔐 Se connecter
                            </Link>
                        )}
                        <SearchBar/>
                        <div className="flex flex-wrap gap-2 mb-8">
                            <Link
                                href="/"
                                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
                            >
                                Tous
                            </Link>
                            {genres.map(genre => (
                                <Link
                                    key={genre}
                                    href={`/?genre=${genre}`}
                                    className="px-4 py-2 bg-gray-800 hover:bg-purple-700 rounded-full transition-colors"
                                >
                                    {genre}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Message de recherche */}
                {search && (
                    <div className="mb-6 flex items-center gap-3">
                        <p className="text-gray-400">
                            Résultats pour "{search}" ({movies?.length || 0} film{movies?.length !== 1 ? 's' : ''})
                        </p>
                        <Link href="/" className="text-purple-400 hover:underline">
                            Effacer
                        </Link>
                    </div>
                )}

                {/* Grille de films */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {movies?.map((movie: Movie) => (
                        <Link
                            key={movie.id}
                            href={`/movies/${movie.id}`}
                            className="group bg-gray-800 rounded-xl overflow-hidden hover:ring-2 ring-purple-500 transition-all duration-300 hover:scale-105"
                        >
                            {/* Poster */}
                            <div className="relative h-96 bg-gray-700">
                                {movie.poster_url ? (
                                    <Image
                                        src={movie.poster_url}
                                        alt={movie.title}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                                        <span className="text-6xl">🎬</span>
                                    </div>
                                )}

                                {/* Badge note */}
                                {movie.rating && (
                                    <div
                                        className="absolute top-3 right-3 bg-yellow-500 text-gray-900 font-bold px-3 py-1 rounded-full text-sm">
                                        ⭐ {movie.rating}
                                    </div>
                                )}
                            </div>

                            {/* Infos */}
                            <div className="p-4">
                                <h2 className="text-xl font-bold mb-1 group-hover:text-purple-400 transition-colors">
                                    {movie.title}
                                </h2>

                                <p className="text-gray-400 text-sm mb-2">
                                    {movie.director} • {movie.year}
                                </p>

                                {movie.genre && (
                                    <span
                                        className="inline-block bg-purple-900/50 text-purple-300 text-xs px-3 py-1 rounded-full">
                    {movie.genre}
                  </span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Message si vide */}
                {movies?.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-xl mb-6">Aucun film dans ta collection</p>
                        <Link
                            href="/movies/new"
                            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold inline-block"
                        >
                            Ajouter ton premier film
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
