import { Hero } from "./components/Hero";
import { SiteHeader } from "./components/SiteHeader";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  );
}
