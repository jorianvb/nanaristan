import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import MovieForm from '@/app/components/MovieForm'

export default async function NewMoviePage() {
    const supabase = await createClient()

    // Vérifier si l'utilisateur est connecté
    const { data: { user }, error } = await supabase.auth.getUser()

    if (!user || error) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-2xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold">➕ Ajouter un film</h1>
                    <Link
                        href="/"
                        className="text-blue-400 hover:underline"
                    >
                        ← Retour
                    </Link>
                </div>

                <MovieForm />
            </div>
        </div>
    )
}
