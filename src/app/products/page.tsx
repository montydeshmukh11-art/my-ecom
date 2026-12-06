// The file is just for checking if the dummy data url fetches the items to the website
export default async function ProductPage() {

    const response = await fetch(`https://dummyjson.com/products?limit=20`)

    const data = await response.json()

    const products = data.products

    return (
        <div>
            <h1>Products</h1>
            {
                products.map((p: any) => (
                    <div
                        key={p.id}
                    >
                        <img src={p.thumbnail} alt={p.title} width={100} />
                        <h3>{p.title}</h3>
                        <h2>₹ {p.price}</h2>

                    </div>
                ))
            }
        </div>
    )

}