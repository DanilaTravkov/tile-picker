import { CheckoutForm } from "@/features/checkout/CheckoutForm";
import { ShoppingCart } from "@/features/cart/ShoppingCart";
import { DesignTool } from "@/features/design/DesignTool";
import { PageDecor } from "@/shared/ui/DecorativeTiles";
import { HeroHeader } from "@/widgets/header/HeroHeader";
import { TopNav } from "@/widgets/header/TopNav";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-kiln-paper bg-paper pb-8 xl:pb-28">
      <div className="xl:hidden">
        <PageDecor />
        <TopNav />
        <HeroHeader />
        <CheckoutForm variant="mobile" cartSlot={<ShoppingCart />} />
      </div>

      <div className="hidden xl:block">
        <PageDecor />
        <TopNav />
        <HeroHeader />

        <div className="relative z-10 mx-auto grid w-[calc(100%-96px)] max-w-[1760px] grid-cols-[1.18fr_1.46fr_1fr] items-start gap-[22px]">
          <ShoppingCart />
          <DesignTool />
          <CheckoutForm variant="desktop" />
        </div>

        <footer className="absolute bottom-5 left-1/2 z-10 w-[calc(100%-520px)] max-w-[900px] -translate-x-1/2 text-center font-display text-base uppercase leading-[1.35]">
          Terms of Service | Privacy Policy | Shipping Info | Contact Us
          <br />
          &copy; 2026 The Artisan Kiln. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
