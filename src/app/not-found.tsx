import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center pt-20">
        <span className="font-display text-8xl font-light text-gold/20 mb-4">404</span>
        <h1 className="font-display text-3xl font-semibold text-cream mb-2">
          Page not found
        </h1>
        <p className="text-sm text-dim max-w-sm mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-3">
          <Button href="/" size="md">Go Home</Button>
          <Button href="/explore" size="md">Explore Creators</Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
