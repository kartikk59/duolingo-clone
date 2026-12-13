import type { Metadata } from "next";
import Link from "next/link";
import { GuestOnly } from "../components/GuestOnly";
import { SignupForm } from "../components/SignupForm";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Create your profile",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <GuestOnly>
        <main className="flex flex-1 justify-center px-4 pb-16 pt-5 sm:px-6 sm:pt-12">
          <div className="w-full max-w-[424px]">
            <h1 className="text-center text-[30px] font-extrabold tracking-[-0.02em] text-duo-foreground sm:text-[34px]">
              Create your profile
            </h1>
            <p className="mt-2 text-center text-sm font-semibold text-duo-muted">
              Save your XP, streak, hearts and progress to your account.
            </p>

            <SignupForm />

            <p className="mt-8 text-center text-sm font-bold text-duo-muted">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-extrabold uppercase text-duo-blue hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </main>
      </GuestOnly>
    </div>
  );
}
