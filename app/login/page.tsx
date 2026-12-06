"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { FaDiscord } from "react-icons/fa";
import { ArrowLeft } from "lucide-react";


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-primary h-12 rounded-2xl disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {pending ? "Pending..." : "Send sign-in link"}
    </button>
  );
}

export default function Login() {
  const [step, setStep] = useState<"choose" | "email" | "sent">("choose");

  async function sendLink(formData: FormData) {
    const email = formData.get("email") as string;
    const supabase = createClient();

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        shouldCreateUser: false,
      },
    });

    if (error) {
      console.log(error.message);
    } else {
      console.log("Link sent");
    }
  }

  async function signInWithDiscord() {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });

    if (error) console.log(error.message);
  }

  return (
    
    <div className="min-h-dvh flex flex-col">
      <header>
        <Link href="/" className="text-2xl lowercase">
          Koahi
        </Link>
      </header>

      <div className="flex-1 flex flex-col justify-center px-5">
        <div className="w-full max-w-sm p-8 flex flex-col gap-4 mx-auto bg-card rounded-2xl shadow-sm border border-border">

          {step !== "choose" && (

            <button type="button" onClick={() => setStep("choose")} className="self-start inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer"><ArrowLeft aria-hidden="true" className="size-4"/> Back</button>
          )}


          <h1 className="text-3xl font-bold text-center">Welcome back</h1>
          <p className="text-base text-center">
            Sign in to see your hunt list and get deal alerts
          </p>

          {step === "choose" && (
            <div className="flex flex-col gap-3 ">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-[#5865F2] text-lg text-background rounded-full py-2 cursor-pointer hover:scale-102 duration-150 ease-in active:scale-100"
                onClick={signInWithDiscord}
              >
                <FaDiscord />
                Continue with Discord
              </button>

              <div className="flex gap-2 justify-center items-center" aria-hidden="true">
                <div className="flex-1 h-px bg-border"/>
                <span className="text-sm text-muted-foreground">or</span>
                <div className="flex-1 h-px bg-border" aria-hidden="true"/>
              </div>
              
             <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-background border shadow-sm text-foreground  text-lg rounded-full py-2 cursor-pointer hover:scale-102 duration-150 ease-in active:scale-100"
                onClick={() => setStep("email") }
              >
                Sign in with email instead
              </button>



            </div>
          )}

          {step === "email" && (
            <form action={sendLink} className="flex flex-col gap-3">
              <label htmlFor="email" className="flex flex-col gap-1 text-left ">
                Email
                <input
                  className="w-full border border-muted-foreground rounded-sm py-2 px-3"
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>

              <SubmitButton />

              
            </form>
          )}
        </div>
      </div>

      <footer className="text-sm px-4 py-4">
        <p>Private wantlist - sign-in is invited only</p>
        <Link href="/" className="underline">
          Back to the Hunt List
        </Link>
      </footer>
    </div>
  );
}
