import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LoginForm from '@/app/components/LoginForm';

export default async function LoginPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Si déjà connecté, rediriger vers l'accueil
    if (user) {
        redirect('/')
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
            <div className="bg-gray-800 p-8 rounded-lg max-w-md w-full">
                <h1 className="text-3xl font-bold mb-6 text-center">🎬 Connexion</h1>
                <LoginForm />
            </div>
        </div>
    )
}
