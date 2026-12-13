import { Logo } from "./Logo";
import { SiteLanguageMenu } from "./SiteLanguageMenu";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6">
      <Logo />
      <SiteLanguageMenu />
    </header>
  );
}
