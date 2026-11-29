import Link from "next/link"; 
import { getCurrentUser } from "@/lib/auth"
import { connection } from "next/server";
import UserMenu from "./user-menu";
export default async function Header() {
  await connection();

  const user = await getCurrentUser();


  return (
    <header className="flex items-center justify-between  w-full max-w-3xl mx-auto px-4 py-4">
      <Link href="/" className="lowercase text-xl font-semibold">
        Koahi
      </Link>

      {user ? (
       
          <UserMenu email={user.email ?? ""}/>
      
      ) : (
        <Link href="/login" className="bg-primary py-1 px-3 rounded-xl hover:scale-105 transition-transform duration-200 ">Sign in</Link>
      )}
    </header>
  );
}
