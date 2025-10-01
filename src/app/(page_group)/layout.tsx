import { Header } from '@/components/shared/header';
import { Footer } from '@/components/shared/footer';
import { CartProvider } from '@/hooks/use-cart';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="relative flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </CartProvider>
  );
}
