import {
    streamText,
    tool,
    stepCountIs,
    type UIMessage,
    convertToModelMessages
} from 'ai'

import { google } from '@ai-sdk/google'

import z from 'zod'
import { supabase } from '@/lib/supabase'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {

    const { messages }: { messages: UIMessage[] } = await req.json()

    const schema = z.object({
        query: z.string().optional().describe("keywrods like 'phone' or 'laptop' "),
        brand: z.string().optional(),
        maxPrice: z.string().optional(),
        tags: z.string().optional()
    })

    const result = streamText({
        onError: (error) => {
            console.error('CHAT ERROR:', error)
            return error instanceof Error ? error.message : 'unkown error'
        },

        system:
            "You are a shopping assistant. Always use the searchProducts tool " +
            "to find products. Never invent products that are not in the results.",

        model: google('gemini-3.5-flash'),

        messages: await convertToModelMessages(messages),

        tools: {
            searchProduct: tool({
                description: "Search products in the store database with optional filters",

                inputSchema: schema,

                execute: async ({ query, brand, tags, maxPrice }) => {

                    let q = supabase
                        .from('products')
                        .select('"id, title, description, price, brand, category, rating"')
                        .limit(5)

                    if (query) q = q.ilike('title', `%${query}%`)

                    if (tags) q = q.contains('tags', [tags])

                    if (brand) q = q.ilike('brand', `%${brand}%`)

                    if (maxPrice !== undefined) {
                        q = q.lte('price', `%${maxPrice}%`)
                    }

                    const { data, error } = await q

                    if (error) {
                        return { error: error.message }
                    }
                    return { products: data }
                }
            })
        },
        stopWhen: stepCountIs(5)
    })

    return result.toUIMessageStreamResponse()

}