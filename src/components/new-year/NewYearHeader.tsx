import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import logoListosik from "@/assets/logo-listosik.png";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

const NAV_LINKS = [
  { label: "Відео-кейси", href: "#video-cases" },
  { label: "Для кого", href: "#for-whom" },
  { label: "Формати", href: "#formats" },
  { label: "Як це працює", href: "#how-it-works" },
  { label: "Питання", href: "#faq" },
];

export function NewYearHeader() {
  const { openOrderDialog } = useOrderDialog();

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#133128]/15 bg-[#FAF7F2] shadow-[0_1px_8px_rgba(19,49,40,0.06)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center transition-opacity hover:opacity-80"
            aria-label="Листосик — на головну"
          >
            <img src={logoListosik} alt="Листосик" className="h-7 w-auto sm:h-8" />
          </Link>
          <span className="hidden h-4 w-px bg-[#133128]/15 sm:inline-block" aria-hidden="true" />
          <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[#133128]/70 sm:inline-block">
            Різдво та Новий рік
          </span>
        </div>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Навігація сторінки">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="text-sm font-semibold text-[#1B2420]/75 transition-colors hover:text-[#133128]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          id="ny-header-cta"
          type="button"
          onClick={() => openOrderDialog("new-year-header", "Створити листівку")}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#B8293D] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#9C1F31] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <span>Створити</span>
          <span className="hidden sm:inline">· від 249 грн</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}
