'use client'

import {useRouter} from 'next/navigation'
import {createClient} from '@/lib/supabase/client'
import {useState} from 'react'

export default function DeleteButton({movieId}: { movieId: string }) {
    const router = useRouter()
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        if (!confirm('Es-tu sûr de vouloir supprimer ce film ?')) {
            return
        }

        setIsDeleting(true)
        const supabase = createClient()

        const {error} = await supabase
            .from('movies')
            .delete()
            .eq('id', movieId)

        if (error) {
            alert('Erreur lors de la suppression : ' + error.message)
            setIsDeleting(false)
            return
        }

        router.push('/')
        router.refresh()
    }

    return (
        <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
        >
            {isDeleting ? '⏳ Suppression...' : '🗑️ Supprimer'}
        </button>
    )
}
