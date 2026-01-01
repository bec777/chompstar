import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <div className="mb-4 text-primary">
        <Sparkles className="h-24 w-24" />
      </div>
      <h1 className="font-headline text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
        ServiceRate
      </h1>
      <p className="mt-4 max-w-md text-lg text-foreground/80">
        Don't just rate the business. Rate the service. Rate the product. Rate the experience.
      </p>
      <Link href="/search" className="mt-8">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
          Get Started
        </Button>
      </Link>
    </div>
  );
}
