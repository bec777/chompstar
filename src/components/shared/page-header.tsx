import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PageHeader({ title, backHref }: { title: string, backHref: string }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <Link href={backHref}>
        <Button variant="outline" size="icon">
          <ArrowLeft className="h-4 w-4" />
          <span className="sr-only">Back</span>
        </Button>
      </Link>
      <h1 className="text-2xl font-bold font-headline truncate">{title}</h1>
    </div>
  );
}
