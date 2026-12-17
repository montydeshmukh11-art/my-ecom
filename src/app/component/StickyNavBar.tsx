import { defaultMaxListeners } from "events";
import Link from "next/link";
import { Suspense } from "react";
import AuthButton from "./AuthBtn";


export default function NavBar() {

    return (
        <header
            className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur"
        >
            <nav
                className="mx-auto flex max-w-7xl items-center gap-4 p-3"
            >
                <Link
                    href='/'
                    className="text-xl font-bold"
                >
                    Store
                </Link>

                <form
                    action="/search"
                    className="flex-1"
                    onKeyDown={(e) => e.preventDefault()}
                >
                    <input
                        placeholder="Search the products (like mobile,laptops....)"
                        type="search"
                        name="q"
                        className="w-full rounded-full border px-4 py-2"
                    />
                </form>

                <Suspense
                    fallback={<div className="h-9 w-24" />}
                >
                    <AuthButton />
                </Suspense>

            </nav>
        </header>
    )

}