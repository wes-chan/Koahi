"use client"

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";



export default function UserMenu({ email }: { email: string }) {

  const router = useRouter();
  async function signOut(){
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="rounded-full bg-foreground text-background size-8 flex shrink-0 items-center justify-center text-lg cursor-pointer">
        {email[0].toUpperCase()}
      </DropdownMenuTrigger>

      <DropdownMenuContent>
          <div className="px-2 py-1.5">
          <p className="text-sm text-muted-foreground">Signed in as</p>
          <p className="truncate text-sm font-medium">{email}</p>
        </div>
        <DropdownMenuGroup>
             <DropdownMenuItem><Link href="/settings">Settings</Link></DropdownMenuItem>
        </DropdownMenuGroup>
        
         <DropdownMenuSeparator />

         <DropdownMenuGroup>
    
             <DropdownMenuItem onClick={signOut}>Sign out </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
