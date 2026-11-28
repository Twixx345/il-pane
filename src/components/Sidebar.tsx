import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Home,
  Pizza,
  Croissant,
  UtensilsCrossed,
  Coffee,
  Percent,
  MapPin,
  Clock,
  Phone,
  X,
  ChevronLeft,
  Heart,
  LucideIcon,
} from 'lucide-react';
import { PageId } from '../data/menu';
import { INSTAGRAM_HANDLE, InstagramLink } from './InstagramLink';
import { TripleWheatLogo } from './TripleWheatLogo';

export interface NavItem {
  id: PageId;
  label: string;
  icon: LucideIcon;
}

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Головна', icon: Home },
  { id: 'pizza', label: 'Піца з печі', icon: Pizza },
  { id: 'bakery', label: 'Свіжа випічка та хліб', icon: Croissant },
  { id: 'deli', label: 'Делікатеси та сири', icon: UtensilsCrossed },
  { id: 'drinks', label: 'Напої', icon: Coffee },
  { id: 'promos', label: 'Акції та комбо', icon: Percent },
  { id: 'about', label: 'Про нас та контакти', icon: MapPin },
];

interface SidebarContentProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  isCollapsed?: boolean;
  onCloseMobile?: () => void;
}

function SidebarContent({
  activePage,
  onSelectPage,
  favoritesCount,
  onOpenFavorites,
  isCollapsed = false,
  onCloseMobile,
}: SidebarContentProps) {
  const itemRefs = useRef<Partial<Record<PageId, HTMLDivElement | null>>>({});
  const [pillRect, setPillRect] = useState<{ top: number; height: number } | null>(
    null
  );

  useLayoutEffect(() => {
    const updatePill = () => {
      const el = itemRefs.current[activePage];
      if (!el) return;
      setPillRect({
        top: el.offsetTop,
        height: el.offsetHeight,
      });
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activePage, isCollapsed]);

  return (
    <div className="flex h-full flex-col bg-[#271E19]/95 backdrop-blur-md text-[#F5EFE6] border-r border-[#45362E]">
      {/* Brand Header */}
      <div
        className={`flex items-center border-b border-[#45362E] transition-all duration-300 ease-out ${
          isCollapsed ? 'justify-center px-2 py-5' : 'justify-between px-5 py-5'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            onSelectPage('home');
            onCloseMobile?.();
          }}
          title={isCollapsed ? 'il Pane — Головна' : undefined}
          className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0633E]"
        >
          {isCollapsed ? (
            <div className="flex flex-col items-center justify-center gap-0.5">
              <TripleWheatLogo className="h-[28px] w-[26px] shrink-0" />
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2">
                <TripleWheatLogo className="h-7 w-[26px] shrink-0" />
                <span className="font-serif text-2xl font-bold tracking-tight text-[#F5EFE6] leading-none whitespace-nowrap">
                  il Pane
                </span>
              </div>
              <span className="mt-1.5 block text-[11px] font-medium text-[#C2B6AA] whitespace-nowrap">
                Пекарня · Піцерія · Делікатеси
              </span>
            </div>
          )}
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#C2B6AA] hover:bg-[#382B24] hover:text-[#F5EFE6] active:scale-95 transition-all"
            aria-label="Закрити навігацію"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav
        aria-label="Бічна навігація"
        className={`flex-1 py-5 ${
          isCollapsed ? 'px-2.5 overflow-visible' : 'px-3.5 overflow-y-auto overflow-x-hidden'
        }`}
      >
        <div className="relative space-y-1.5">
          {/* Sliding Soft-Violet Pill + Glowing Lavender Left Indicator */}
          {pillRect && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-0 rounded-xl transition-[transform,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `translate3d(0, ${pillRect.top}px, 0)`,
                height: `${pillRect.height}px`,
                background: 'rgba(167, 139, 250, 0.16)',
                border: '1px solid rgba(167, 139, 250, 0.28)',
                boxShadow: '0 10px 28px -12px rgba(167, 139, 250, 0.35)',
              }}
            >
              {/* Soft radial violet ambient aura behind active indicator */}
              <span
                className="pointer-events-none absolute -inset-3 rounded-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(124, 58, 237, 0.14), transparent 70%)',
                }}
              />
              {/* Glowing Lavender-Violet Left Border Indicator */}
              <span
                className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#A78BFA]"
                style={{
                  boxShadow: '0 0 12px rgba(167, 139, 250, 0.45)',
                }}
              />
            </div>
          )}

          {SIDEBAR_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                className="relative group"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectPage(item.id);
                    onCloseMobile?.();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                  className={`relative z-10 flex w-full min-h-[44px] items-center rounded-xl text-left text-sm font-medium active:scale-95 transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0633E] ${
                    isCollapsed
                      ? 'justify-center px-0 py-3'
                      : 'gap-3 px-3.5 py-2.5'
                  } ${
                    isActive
                      ? 'text-[#F5EFE6] font-semibold'
                      : `text-[#C2B6AA] hover:bg-[#382B24]/75 hover:text-[#F5EFE6] ${
                          isCollapsed ? '' : 'hover:translate-x-1'
                        }`
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-[#C4B5FD]'
                        : 'text-[#C2B6AA]/80 group-hover:text-[#A78BFA]'
                    }`}
                    aria-hidden="true"
                  />
                  {!isCollapsed && (
                    <span className="truncate whitespace-nowrap">{item.label}</span>
                  )}
                </button>

                {/* Hover Tooltip when Sidebar is Collapsed */}
                {isCollapsed && (
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 rounded-lg border border-[#45362E] bg-[#2E241E] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] shadow-xl whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 ease-out"
                  >
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Favorites Drawer Trigger inside Sidebar */}
        <div className="pt-3 mt-3 border-t border-[#45362E] relative group">
          <button
            type="button"
            onClick={() => {
              onCloseMobile?.();
              onOpenFavorites();
            }}
            aria-label={`Відкрити обране (${favoritesCount})`}
            className={`flex w-full min-h-[44px] items-center rounded-xl border border-[#45362E] bg-[#2E241E] text-sm font-medium text-[#F5EFE6] hover:border-[#E0633E]/60 hover:bg-[#382B24] active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0633E] ${
              isCollapsed
                ? 'justify-center px-0 py-3 relative'
                : 'justify-between px-3.5 py-2.5'
            }`}
          >
            <span className="inline-flex items-center gap-3 min-w-0">
              <Heart
                className={`w-4 h-4 shrink-0 ${
                  favoritesCount > 0
                    ? 'fill-[#E0633E] text-[#E0633E]'
                    : 'text-[#E0633E]'
                }`}
                aria-hidden="true"
              />
              {!isCollapsed && <span className="truncate">Обране</span>}
            </span>

            {isCollapsed ? (
              favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E0633E] px-1 text-[10px] font-bold text-white tabular-nums">
                  {favoritesCount}
                </span>
              )
            ) : (
              <span
                className={`inline-flex min-w-[24px] h-6 items-center justify-center rounded-md px-1.5 text-xs font-semibold tabular-nums ${
                  favoritesCount > 0
                    ? 'bg-[#E0633E] text-white'
                    : 'bg-[#221A16] text-[#C2B6AA]'
                }`}
              >
                {favoritesCount}
              </span>
            )}
          </button>

          {isCollapsed && (
            <div
              role="tooltip"
              className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 rounded-lg border border-[#45362E] bg-[#2E241E] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] shadow-xl whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 ease-out"
            >
              Обране ({favoritesCount})
            </div>
          )}
        </div>
      </nav>

      {/* Pinned Bottom Quick Info */}
      <div
        className={`border-t border-[#45362E] bg-[#241B17]/80 text-xs transition-all duration-300 ease-out pb-safe ${
          isCollapsed
            ? 'px-2.5 py-4 flex flex-col items-center gap-3'
            : 'px-5 pt-4 space-y-2'
        }`}
      >
        <div className="relative group flex items-center gap-2.5 text-[#C2B6AA]">
          <Clock className="w-3.5 h-3.5 text-[#8FA982] shrink-0" aria-hidden="true" />
          {!isCollapsed && (
            <span className="tabular-nums whitespace-nowrap">Щоденно 08:00 – 21:00</span>
          )}
          {isCollapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 rounded-lg border border-[#45362E] bg-[#2E241E] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Щоденно 08:00 – 21:00
            </span>
          )}
        </div>

        <div className="relative group flex items-start gap-2.5 text-[#C2B6AA]">
          <MapPin
            className="w-3.5 h-3.5 text-[#8FA982] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          {!isCollapsed && (
            <span className="leading-snug">Ірпінь, вул. Університетська, 2ф/4</span>
          )}
          {isCollapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 rounded-lg border border-[#45362E] bg-[#2E241E] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Ірпінь, вул. Університетська, 2ф/4
            </span>
          )}
        </div>

        <div className="relative group">
          <a
            href="tel:+380973504789"
            aria-label="Зателефонувати +380 97 350 4789"
            className={`inline-flex min-h-[44px] items-center font-semibold tabular-nums text-[#F5EFE6] hover:text-[#E0633E] active:scale-95 transition-all ${
              isCollapsed ? 'justify-center px-2.5 rounded-lg hover:bg-[#382B24]' : 'w-full gap-2.5'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-[#E0633E] shrink-0" aria-hidden="true" />
            {!isCollapsed && <span className="whitespace-nowrap">+380 97 350 4789</span>}
          </a>
          {isCollapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 rounded-lg border border-[#45362E] bg-[#2E241E] px-3 py-1.5 text-xs font-semibold tabular-nums text-[#F5EFE6] shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              +380 97 350 4789
            </span>
          )}
        </div>

        <div className="relative group">
          <InstagramLink
            hideHandle={isCollapsed}
            iconClassName="w-3.5 h-3.5 text-[#C4B5FD] shrink-0"
            handleClassName="whitespace-nowrap text-[#C4B5FD]"
            className={`violet-glass-badge inline-flex min-h-[44px] items-center rounded-lg font-medium active:scale-95 transition-all duration-200 ${
              isCollapsed ? 'justify-center px-2.5' : 'w-full gap-2 px-3 py-2'
            }`}
          />
          {isCollapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 rounded-lg border border-[#A78BFA]/35 bg-[#2E241E] px-3 py-1.5 text-xs font-medium text-[#C4B5FD] shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {INSTAGRAM_HANDLE}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

interface SidebarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const MOBILE_DRAWER_MS = 320;

export function Sidebar({
  activePage,
  onSelectPage,
  favoritesCount,
  onOpenFavorites,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [shouldRenderMobile, setShouldRenderMobile] = useState(isMobileOpen);
  const [isMobileVisible, setIsMobileVisible] = useState(false);

  useEffect(() => {
    if (isMobileOpen) {
      setShouldRenderMobile(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setIsMobileVisible(true);
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else {
      setIsMobileVisible(false);
      const timer = window.setTimeout(() => {
        setShouldRenderMobile(false);
      }, MOBILE_DRAWER_MS);
      return () => window.clearTimeout(timer);
    }
  }, [isMobileOpen]);

  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isMobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop Collapsible Left Sidebar (260px <-> 76px) */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-30 transition-all duration-300 ease-out ${
          isCollapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <SidebarContent
          activePage={activePage}
          onSelectPage={onSelectPage}
          favoritesCount={favoritesCount}
          onOpenFavorites={onOpenFavorites}
          isCollapsed={isCollapsed}
        />

        {/* Sleek Collapse/Expand Edge Toggle Button */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? 'Розгорнути бічне меню' : 'Згорнути бічне меню'}
          title={isCollapsed ? 'Розгорнути меню' : 'Згорнути меню'}
          className="absolute -right-3.5 top-6 z-40 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#45362E] bg-[#2E241E] text-[#C2B6AA] shadow-md hover:border-[#E0633E] hover:bg-[#3C2F28] hover:text-[#F5EFE6] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0633E]"
        >
          <ChevronLeft
            className={`w-4 h-4 transition-transform duration-300 ease-out ${
              isCollapsed ? 'rotate-180' : 'rotate-0'
            }`}
            aria-hidden="true"
          />
        </button>
      </aside>

      {/* Mobile/Tablet Slide-Out Left Drawer */}
      {shouldRenderMobile && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Мобільна навігація"
        >
          <div
            className={`fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ease-out ${
              isMobileVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          <div
            className={`relative z-10 h-full w-[82%] max-w-[300px] shadow-2xl transition-transform duration-300 ease-out will-change-transform ${
              isMobileVisible ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <SidebarContent
              activePage={activePage}
              onSelectPage={onSelectPage}
              favoritesCount={favoritesCount}
              onOpenFavorites={onOpenFavorites}
              onCloseMobile={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
}
