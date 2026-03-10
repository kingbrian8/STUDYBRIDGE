import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    // If variables are missing, we use placeholders to avoid crashing the app on load.
    // The components will handle the resulting fetch errors gracefully.
    return createBrowserClient(
        url || 'https://placeholder-project.supabase.co',
        key || 'placeholder-anon-key'
    )
}
