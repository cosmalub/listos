import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Truck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useOrderDialog } from "@/components/order/OrderDialogContext";
import logoListosik from "@/assets/logo-listosik.png";

const NAV_LINKS = [
  { label: "Відео-кейси", href: "#video-cases" },
  { label: "Формати та ціни", href: "#formats" },
  { label: "Як це працює", href: "#how-it-works" },
  { label: "Питання", href: "#faq" },
];

export function HolidayHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { openOrderDialog } = useOrderDialog();

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full font-holiday-sans">
      {/* Top Holiday Delivery Strip */}
      <div className="bg-[#142921] text-[#F7F1E8] px-3 py-2 text-center text-[11px] sm:text-xs font-medium tracking-wide">
        <div className="container mx-auto flex items-center justify-center gap-2">
          <Truck className="w-3.5 h-3.5 text-[#D8B472] shrink-0" />
          <span>
            Доставка «Новою поштою» за 1–2 дні по Україні • Встигнеш до Різдва та Нового року
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="bg-[#FCF9F4]/95 backdrop-blur-md border-b border-[#E8DFD1]/80">
        <div className="container mx-auto max-w-6xl px-4 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0 hover:opacity-85 transition-opacity">
            <img src={logoListosik} alt="Листосик" className="h-7 sm:h-9 w-auto" />
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Навігація">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => scrollTo(item.href)}
                className="text-sm font-medium text-[#2A3B34] hover:text-[#9E2A2B] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions (CTA visible on mobile too for Meta traffic) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => navigate("/studio")}
              className="hidden md:inline-flex text-sm font-medium text-[#4A5A52] hover:text-[#142921] px-2 py-1 transition-colors"
            >
              Увійти
            </button>

            <Button
              onClick={() => openOrderDialog("ny-header-cta", "Замовити новорічну листівку")}
              className="bg-[#9E2A2B] hover:bg-[#842022] text-white rounded-full px-4 sm:px-5 h-9 sm:h-10 text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-[0.98]"
            >
              Замовити
            </Button>

            {/* Mobile Drawer Menu */}
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Відкрити меню"
                  className="h-9 w-9 text-[#142921] hover:bg-[#EFE7DA]"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[290px] bg-[#FCF9F4] border-l border-[#E8DFD1] font-holiday-sans">
                <div className="flex flex-col gap-5 mt-8">
                  <div className="pb-4 border-b border-[#E8DFD1]">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#8C7A63] mb-3">
                      Новорічні листівки
                    </p>
                    <div className="flex flex-col gap-3">
                      {NAV_LINKS.map((item) => (
                        <button
                          key={item.href}
                          type="button"
                          onClick={() => scrollTo(item.href)}
                          className="text-left text-base font-semibold text-[#142921] hover:text-[#9E2A2B] py-1"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button
                      onClick={() => {
                        setMenuOpen(false);
                        openOrderDialog("ny-mobile-menu-sound", "Замовити звукову листівку");
                      }}
                      className="w-full bg-[#9E2A2B] hover:bg-[#842022] text-white rounded-full h-11 font-bold"
                    >
                      <Sparkles className="w-4 h-4 mr-1.5" />
                      Звукова листівка — 899 грн
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setMenuOpen(false);
                        openOrderDialog("ny-mobile-menu-qr", "Створити QR-листівку");
                      }}
                      className="w-full border-[#142921]/25 text-[#142921] hover:bg-[#EFE7DA] rounded-full h-11 font-semibold"
                    >
                      QR-листівка — 249 грн
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/studio");
                      }}
                      className="w-full text-[#4A5A52] hover:bg-[#EFE7DA] rounded-full h-10 text-sm"
                    >
                      Увійти в студію (вже є код)
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
