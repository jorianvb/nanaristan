export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            movies: {
                Row: {
                    id: string
                    title: string
                    director: string | null
                    year: number | null
                    genre: string | null
                    rating: number | null
                    poster_url: string | null
                    trailer_url: string | null
                    synopsis: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    director?: string | null
                    year?: number | null
                    genre?: string | null
                    rating?: number | null
                    poster_url?: string | null
                    trailer_url?: string | null
                    synopsis?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    director?: string | null
                    year?: number | null
                    genre?: string | null
                    rating?: number | null
                    poster_url?: string | null
                    trailer_url?: string | null
                    synopsis?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
        }
    }
}

export type Movie = Database['public']['Tables']['movies']['Row']
