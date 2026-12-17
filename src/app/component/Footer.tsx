import Link from "next/link";

const description = "Yahan footer ka description aayega.";

export default function Footer() {
    return (
        <footer className="mt-16 border-t bg-gray-50">

            <div className="mx-auto grid max-w-7xl gap-6 p-6 md:grid-cols-3">
                <div>
                    <p className="text-lg font-bold">Store</p>
                    <p className="mt-2 text-sm text-gray-600">{description}</p>
                </div>
                <nav className="flex flex-col gap-2 text-sm">
                    <Link href="/">Home</Link>
                    <Link href="/search">Search</Link>
                    <Link href="/profile">Profile</Link>
                </nav>
            </div>

            <p className="border-t p-4 text-center text-xs text-gray-500">
                All rights reserved.
            </p>

        </footer>
    );
}