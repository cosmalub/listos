import { useNavigate, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown, Heart } from "lucide-react";
import logoListosik from "@/assets/logo-listosik.png";
import { useOrderDialog } from "@/components/order/OrderDialogContext";

interface MenuItem {
  name: string;
  href: string;
  isExternal?: boolean;
}

interface HeaderExperimentProps {
  hideNav?: boolean;
  showMenu?: boolean;
  ctaLabel?: string;
  ctaPath?: string;
  onCtaClick?: () => void;
  menuItems?: MenuItem[];
  showProductsDropdown?: boolean;
  logoHref?: string;
  showLogin?: boolean;
}

const defaultMenuItems: MenuItem[] = [
  { name: "Як це працює", href: "/how-it-works" },
  { name: "Ціна", href: "/pricing" },
  { name: "Кейси", href: "/cases" },
];

const productItems = [
  { name: "8 березня", href: "/march-8" },
  { name: "День святого Валентина", href: "/valentine" },
  { name: "Різдво та Новий рік", href: "/new-year" },
];

export function HeaderExperiment({ hideNav = false, showMenu = true, ctaLabel, onCtaClick, menuItems, showProductsDropdown = true, logoHref = "/", showLogin = true }: HeaderExperimentProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const { openOrderDialog } = useOrderDialog();

  const resolvedMenuItems = menuItems ?? defaultMenuItems;

  const isActive = (href: string) => location.pathname === href;
  const isProductActive = productItems.some(item => location.pathname === item.href);

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      openOrderDialog('header-experiment', ctaLabel || 'Отримати доступ');
    }
  };

  const handleNavClick = (item: MenuItem) => {
    if (item.isExternal || item.href.startsWith('/')) {
      navigate(item.href);
    } else {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 py-2 pt-safe-top">
      <div className="w-full max-w-6xl backdrop-blur-md bg-white/80 border border-gray-200/50 rounded-2xl px-6 shadow-sm my-[3px] py-2 mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href={logoHref} className="hover:opacity-80 transition-opacity">
            <img src={logoListosik} alt="Листосик" className="h-8 md:h-10" />
          </a>

          {/* Desktop Navigation - centered on page like the title below */}
          {!hideNav && (
            <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-6">
              {/* Products Dropdown - only show if enabled */}
              {showProductsDropdown && (
                <div className="relative">
                  <button
                    onClick={() => setIsProductsOpen(!isProductsOpen)}
                    onBlur={() => setTimeout(() => setIsProductsOpen(false), 150)}
                    className={`flex items-center gap-1.5 font-medium transition-all duration-200 px-3 py-1.5 rounded-full ${isProductsOpen || isProductActive ? 'bg-[#6A5ACD]/10 text-[#6A5ACD]' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    Продукти
                    <ChevronDown size={14} className={`transition-transform duration-200 opacity-60 ${isProductsOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isProductsOpen && (
                    <div className="absolute top-full left-0 mt-3 w-80 bg-white rounded-2xl shadow-xl ring-1 ring-black/5 p-3 animate-in fade-in slide-in-from-top-2 duration-150 border border-gray-100">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                        Актуальні події
                      </div>
                      {productItems.map(item => (
                        <a
                          key={item.name}
                          href={item.href}
                          className="flex items-center gap-3 px-3 py-3 rounded-xl text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 group/item"
                        >
                          <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 group-hover/item:bg-rose-100 transition-colors">
                            <Heart size={16} className="fill-rose-500/20" />
                          </div>
                          <div>
                            <span className="block font-medium text-sm text-gray-900">{item.name}</span>
                            <span className="block text-xs text-gray-500 mt-0.5">Створити унікальне привітання</span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {resolvedMenuItems.map(item => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className={`font-medium transition-all duration-200 ${isActive(item.href) ? 'text-[#6A5ACD]' : 'text-gray-700 hover:text-gray-900'}`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          )}

          {/* Right side buttons */}
          <div className="flex items-center gap-3">
            {/* Get Access - hidden on mobile */}
            <Button
              onClick={handleCtaClick}
              className="hidden md:flex bg-gray-100 hover:bg-gray-200 text-gray-900 border border-transparent hover:border-gray-300 rounded-full px-6 py-2 transition-all font-medium"
            >
              {ctaLabel || 'Отримати доступ'}
            </Button>

            {!hideNav && showLogin && (
              <Button
                variant="ghost"
                onClick={() => navigate('/studio')}
                className="hidden md:flex text-gray-600 hover:text-gray-900 hover:bg-transparent font-medium"
              >
                Увійти
              </Button>
            )}

            {showMenu && (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild className="md:hidden">
                  <Button variant="ghost" size="icon" className="hover:bg-gray-100">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-white border-l border-gray-100">
                  <div className="flex flex-col space-y-4 mt-8">
                    {showProductsDropdown && (
                      <div className="pb-4 border-b border-gray-100">
                        <p className="text-sm text-gray-500 mb-2">Продукти</p>
                        {productItems.map(item => (
                          <a
                            key={item.name}
                            href={item.href}
                            className="block py-2 text-gray-700 hover:text-gray-900"
                          >
                            {item.name}
                          </a>
                        ))}
                      </div>
                    )}
                    {resolvedMenuItems.map(item => (
                      <button
                        key={item.name}
                        onClick={() => handleNavClick(item)}
                        className="text-left text-lg text-gray-700 hover:text-gray-900 py-2"
                      >
                        {item.name}
                      </button>
                    ))}
                    <div className="pt-4 border-t border-gray-100 space-y-3">
                      {showLogin && (
                        <Button variant="outline" className="w-full" onClick={() => { navigate('/studio'); setIsOpen(false); }}>Увійти</Button>
                      )}
                      <Button
                        onClick={handleCtaClick}
                        className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                      >
                        {ctaLabel || 'Отримати доступ'}
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
