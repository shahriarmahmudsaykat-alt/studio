import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="OmniEats Home">
      <div className="bg-primary p-2 rounded-lg">
        <UtensilsCrossed className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">
        OmniEats
      </span>
    </Link>
  );
}
