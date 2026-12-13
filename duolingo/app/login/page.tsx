import type { Metadata } from "next";
import Link from "next/link";
import { GuestOnly } from "../components/GuestOnly";
import { LoginForm } from "../components/LoginForm";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <GuestOnly>
        <main className="flex flex-1 justify-center px-4 pb-16 pt-5 sm:px-6 sm:pt-12">
          <div className="w-full max-w-[424px]">
            <h1 className="text-center text-[30px] font-extrabold tracking-[-0.02em] text-duo-foreground sm:text-[34px]">
              Log in
            </h1>

            <LoginForm />

            <p className="mt-8 text-center text-sm font-bold text-duo-muted">
              Don’t have an account?{" "}
              <Link
                href="/signup"
                className="font-extrabold uppercase text-duo-blue hover:underline"
              >
                Sign up
              </Link>
            </p>

            <p className="mt-4 text-center">
              <Link
                href="/learn"
                className="text-xs font-extrabold uppercase tracking-wide text-duo-faint transition-colors hover:text-duo-muted"
              >
                Continue as guest
              </Link>
            </p>
          </div>
        </main>
      </GuestOnly>
    </div>
  );
}
