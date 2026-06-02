import { ShoppingCart, UserCircle } from "lucide-react";

const navItems = ["Home", "Shop", "Collections", "About Us", "FAQ", "Gallery", "Blog"];

export function TopNav() {
  return (
    <nav className="relative z-10 h-[50px] border-b-2 border-kiln-line bg-kiln-panel/80 px-1 font-display uppercase tracking-normal min-[430px]:h-[54px] sm:h-[58px] sm:px-3 xl:h-[46px]">
      <div className="mx-auto flex h-full max-w-[1880px] items-center justify-between gap-1 sm:gap-3">
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="h-2 w-2 rounded-full border-2 border-kiln-line bg-kiln-clay min-[430px]:h-2.5 min-[430px]:w-2.5 sm:h-3 sm:w-3" />
          <span className="h-2 w-2 rounded-full border-2 border-kiln-line bg-kiln-gold min-[430px]:h-2.5 min-[430px]:w-2.5 sm:h-3 sm:w-3" />
          <span className="h-2 w-2 rounded-full border-2 border-kiln-line bg-kiln-teal min-[430px]:h-2.5 min-[430px]:w-2.5 sm:h-3 sm:w-3" />
        </div>

        <div className="hidden items-center gap-7 text-lg leading-none xl:flex">
          {navItems.map((item) => (
            <a key={item} href="#order" className="transition hover:text-kiln-clay">
              {item}
            </a>
          ))}
        </div>

        <div className="flex flex-1 items-center justify-center gap-1.5 text-[15px] leading-none min-[430px]:gap-2 min-[430px]:text-[17px] sm:gap-8 sm:text-2xl xl:hidden">
          {navItems.slice(1, 4).map((item) => (
            <a key={item} href="#order" className="whitespace-nowrap transition hover:text-kiln-clay">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2 xl:gap-3">
          <span className="relative inline-flex">
            <ShoppingCart className="h-5 w-5 stroke-[2.4] min-[430px]:h-6 min-[430px]:w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full border-2 border-kiln-line bg-kiln-gold text-[10px] leading-none min-[430px]:h-5 min-[430px]:w-5 min-[430px]:text-xs">
              3
            </span>
          </span>
          <UserCircle className="h-5 w-5 fill-kiln-navy/20 stroke-[2.2] min-[430px]:h-6 min-[430px]:w-6 sm:h-7 sm:w-7 xl:h-8 xl:w-8" aria-hidden="true" />
          <span className="whitespace-nowrap rounded-md border-2 border-kiln-line bg-kiln-navy px-1 py-0.5 text-[11px] normal-case text-white shadow-[2px_2px_0_#111] min-[430px]:px-1.5 min-[430px]:py-1 min-[430px]:text-xs sm:px-2 sm:text-sm xl:px-3 xl:text-base">
            <span className="hidden xl:inline">A. Smith</span>
            <span className="xl:hidden">Log In</span>
          </span>
        </div>
      </div>
    </nav>
  );
}
