// This file shows that we can transfer the dummy data to the supabase
import { createClient } from "@supabase/supabase-js";

const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL! as string, //public url
    process.env.NEXT_SUPABASE_SERVICE_ROLE_KEY! as string //secret key from supabase
)

async function seed() {

    const response = await fetch('https://dummyjson.com/products?limit=0')
    const data = await response.json()

    const products = data.products.map((p: any) => ({
        external_id: p.id,
        title: p.title,
        description: p.description,
        price: p.price,
        brand: p.brand ?? 'Unknown',
        rating: p.rating,
        thumbnail: p.thumbnail,
        images: p.images,
        tags: p.tags ?? []
    }))

    const { error } = await client
        .from('products')
        .upsert(products, { onConflict: 'external_id' })

    if (error) {
        console.error('❌ Error :', error.message)
        return
    }

    console.log(`${products.length} products are uploaded ✅`)

}

seed()