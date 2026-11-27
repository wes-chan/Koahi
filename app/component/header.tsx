import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import UserMenu from "./user-menu";
export default async function Header() {
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="flex items-center justify-between  px-4 py-4">
      <Link href="/" className="lowercase text-xl">
        Koahi
      </Link>

      {user ? (
       
          <UserMenu email={user.email!}/>
      
      ) : (
        <Link href="/login">Sign in</Link>
      )}
    </header>
  );
}
