import { cache } from 'react'
import { supabase } from './supabase'

export const getCurrentClaims = cache(async () => {
    const { data, error } = await supabase.auth.getClaims()
    if (error || !data) return null //No logged in user
    return data.claims
})