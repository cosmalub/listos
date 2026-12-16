import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Heart, Menu, Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logoListosik from "@/assets/logo-listosik.png";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const NAV_LINKS = [
  { label: "Приклади пісень", href: "#examples" },
  { label: "Відеокейси", href: "#video-cases" },
  { label: "Формати", href: "#formats" },
  { label: "Приводи", href: "#occasions" },
  { label: "Питання", href: "#faq" },
];

export function HomeHeader() {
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
    <header className="sticky top-0 z-40 border-b border-[#241734]/10 bg-[#FAF7F4]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(36,23,52,0.05)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center transition-opacity hover:opacity-80"
          aria-label="Листосик — на головну"
        >
          <img src={logoListosik} alt="Листосик" className="h-7 w-auto sm:h-8" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Навігація сторінки">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="whitespace-nowrap text-sm font-semibold text-[#1F1829]/75 transition-colors hover:text-[#241734]"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/valentine"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#C8284B]/10 px-3 py-1 text-xs font-bold text-[#3B1020] transition-colors hover:bg-[#C8284B]/18"
          >
            <Heart className="h-3 w-3 fill-[#C8284B] text-[#C8284B]" />
            <span>14 лютого</span>
          </Link>
          <Link
            to="/new-year"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#241734]/8 px-3 py-1 text-xs font-bold text-[#241734] transition-colors hover:bg-[#241734]/15"
          >
            <Sparkles className="h-3 w-3 text-[#C93B6B]" />
            <span>Новий рік</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate("/studio")}
            className="hidden px-3 py-2 text-sm font-semibold text-[#5E5469] transition-colors hover:text-[#241734] md:inline-flex"
          >
            Увійти
          </button>

          <button
            id="home-header-cta"
            type="button"
            onClick={() => openOrderDialog("home-header", "Створити листівку")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C93B6B] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#AD2D58] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#241734]/15 bg-white text-[#241734] transition-colors hover:bg-[#F3ECE7] lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[290px] bg-[#FAF7F4] border-l border-[#241734]/10">
              <div className="mt-6 flex flex-col gap-1">
                <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5E5469]">
                  Навігація
                </p>
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#1F1829] transition-colors hover:bg-[#F3ECE7]"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="my-3 h-px bg-[#241734]/10" />

                <Link
                  to="/valentine"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl bg-[#3B1020] px-3.5 py-3 text-sm font-bold text-[#FDF8F6]"
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Heart className="h-4 w-4 shrink-0 fill-[#F3C9C0] text-[#F3C9C0]" />
                    <span>День Валентина · 14.02</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#F3C9C0]" />
                </Link>

                <Link
                  to="/new-year"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1.5 flex items-center justify-between rounded-xl bg-[#241734] px-3.5 py-3 text-sm font-bold text-[#FAF7F4]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#F2C9B6]" />
                    Різдво та Новий рік
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#F2C9B6]" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/studio");
                  }}
                  className="mt-2 rounded-xl border border-[#241734]/15 bg-white px-3.5 py-2.5 text-center text-sm font-bold text-[#241734]"
                >
                  Увійти в студію
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openOrderDialog("home-mobile-menu", "Створити листівку");
                  }}
                  className="mt-1.5 flex items-center justify-center gap-2 rounded-full bg-[#C93B6B] px-4 py-3 text-sm font-bold text-white shadow-sm"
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
