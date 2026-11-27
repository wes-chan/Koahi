"use client"

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import  AddCard  from "./add-card";



export default function UserMenu({ email }: { email: string }) {

  const router = useRouter();
  async function signOut(){
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full bg-primary size-8 flex shrink-0 items-center justify-center text-lg">
        {email[0].toUpperCase()}
      </DropdownMenuTrigger>

      <DropdownMenuContent>
          <div className="px-2 py-1.5">
          <p className="text-sm text-muted-foreground">Signed in as</p>
          <p className="truncate text-sm font-medium">{email}</p>
        </div>
        <DropdownMenuGroup>
            <DropdownMenuLabel>Collection</DropdownMenuLabel>
            <DropdownMenuItem></DropdownMenuItem>
             <DropdownMenuItem>Setting</DropdownMenuItem>
        </DropdownMenuGroup>
        
         <DropdownMenuSeparator />

         <DropdownMenuGroup>
    
             <DropdownMenuItem onClick={signOut}>Sign out </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
