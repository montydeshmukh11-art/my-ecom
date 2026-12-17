import { Product } from "../type/productType";

export default function ProductCard({ product }: { product: Product }) {

    const { title, rating, tags, thumbnail, price, category, brand } = product

    return (
        <div
            className="bg-white/40"
        >
            {thumbnail && (
                <img
                    src={thumbnail}
                    alt={title}
                    className="h-40 w-full mb-3 object-contain"
                />
            )}

            <h2
                className="line-clamp-2 font-medium"
            >{title}
            </h2>

            <h2
                className="text-gray-600 text-sm"
            >{brand ?? category}
            </h2>

            <div className="mt-2 flex items-center justify-between">
                <span className="font-semibold">₹{Math.round(price * 93.04)}</span>
                {/* rating 0 ya null ho to bhi crash na ho, isliye condition lagayi */}
                {rating ? <span className="text-sm">⭐ {rating}</span> : null}
            </div>

            {
                tags?.length ? (
                    <div>
                        {tags.slice(0, 3).map((t) => (
                            <span
                                key={t}
                                className="rounded bg-gray-100 px-2 py-0.5 text-xs"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                ) : null
            }

        </div>
    )

}