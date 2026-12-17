export type Product = {
    id: number | string
    title: string
    price: number
    brand: string | null
    tags: string[] | null
    description: string | null
    category: string | null
    rating: number | null
    thumbnail: string | null
}