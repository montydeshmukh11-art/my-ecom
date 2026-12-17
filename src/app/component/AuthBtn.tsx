import { getCurrentClaims } from "@/lib/user";
import Link from "next/link";

export default async function AuthButton() {

    const claims = await getCurrentClaims()

    if (!claims) {
        return (
            <Link
                href='/login'
                className="rounded bg-blue-600 px-4 py-2 text-white"
            >
                LogIn
            </Link>
        )
    }

    const name = claims.user_metadata?.full_name ?? claims.email

    return (
        <div className="flex items-center gap-3">

            <Link href="/profile" className="text-sm font-medium">
                {name}
            </Link>

            {/* <form action={logout}>
                <button className="rounded border px-3 py-2 text-sm">Logout</button>
            </form> */}
        </div>
    )
}