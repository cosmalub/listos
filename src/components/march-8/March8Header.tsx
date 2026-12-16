import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Flower2, Heart, Menu, Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logoListosik from "@/assets/logo-listosik.png";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const NAV_LINKS = [
  { label: "Відеокейси", href: "#video-cases" },
  { label: "Для кого", href: "#for-whom" },
  { label: "Формати", href: "#formats" },
  { label: "Як це працює", href: "#how-it-works" },
  { label: "Питання", href: "#faq" },
];

export function March8Header() {
  const navigate = useNavigate();
  const { openOrderDialog } = useOrderDialog();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1D3A34]/12 bg-[#FCF9F5]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(29,58,52,0.06)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex shrink-0 items-center transition-opacity hover:opacity-80"
            aria-label="Листосик — на головну"
          >
            <img src={logoListosik} alt="Листосик" className="h-7 w-auto sm:h-8" />
          </Link>
          <span className="hidden h-4 w-px bg-[#1D3A34]/15 sm:inline-block" aria-hidden="true" />
          <span className="hidden items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#D4476A] sm:inline-flex">
            <Flower2 className="h-3.5 w-3.5" />
            <span>8 березня</span>
          </span>
        </div>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Навігація сторінки">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="whitespace-nowrap text-sm font-semibold text-[#1F2724]/75 transition-colors hover:text-[#1D3A34]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            id="m8-header-cta"
            type="button"
            onClick={() => openOrderDialog("march8-header", "Створити листівку")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D4476A] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#B93556] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>Створити</span>
            <span className="hidden sm:inline">· від 249 грн</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Відкрити меню"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1D3A34]/15 bg-white text-[#1D3A34] transition-colors hover:bg-[#F5EFE8] lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[290px] border-l border-[#1D3A34]/10 bg-[#FCF9F5]">
              <div className="mt-6 flex flex-col gap-1">
                <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B6661]">
                  Навігація
                </p>
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#1F2724] transition-colors hover:bg-[#F5EFE8]"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="my-3 h-px bg-[#1D3A34]/10" />

                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-[#1D3A34]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#1D3A34]"
                >
                  <span>На головну</span>
                  <ArrowRight className="h-4 w-4 text-[#D4476A]" />
                </Link>

                <Link
                  to="/valentine"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1.5 flex items-center justify-between rounded-xl bg-[#3B1020] px-3.5 py-2.5 text-sm font-bold text-[#FDF8F6]"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Heart className="h-4 w-4 shrink-0 fill-[#F3C9C0] text-[#F3C9C0]" />
                    <span>День Валентина · 14.02</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#F3C9C0]" />
                </Link>

                <Link
                  to="/new-year"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1.5 flex items-center justify-between rounded-xl bg-[#133128] px-3.5 py-2.5 text-sm font-bold text-[#FAF7F2]"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#E8D2A6]" />
                    <span>Різдво та Новий рік</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#E8D2A6]" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/studio");
                  }}
                  className="mt-2 rounded-xl border border-[#1D3A34]/15 bg-white px-3.5 py-2.5 text-center text-sm font-bold text-[#1D3A34]"
                >
                  Увійти в студію
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openOrderDialog("march8-mobile-menu", "Створити листівку");
                  }}
                  className="mt-1.5 flex items-center justify-center gap-2 rounded-full bg-[#D4476A] px-4 py-3 text-sm font-bold text-white shadow-sm"
                >
                  <span>Створити · від 249 грн</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
