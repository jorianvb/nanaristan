import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold mb-4">🎬 404</h1>
                <p className="text-xl text-gray-400 mb-8">Film non trouvé</p>
                <Link
                    href="/"
                    className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg inline-block"
                >
                    Retour à l'accueil
                </Link>
            </div>
        </div>
    )
}
