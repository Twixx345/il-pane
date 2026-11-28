import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Phone,
  Heart,
  Search,
  X,
  ArrowRight,
  Clock,
  Instagram,
  Menu,
  MapPin,
  Flame,
  Wheat,
  Sparkles,
  Truck,
  Store,
  CheckCircle2,
} from 'lucide-react';
import {
  ALL_ORDERABLE_ITEMS,
  COMBO_ITEMS,
  HERO_IMAGE,
  MENU_ITEMS,
  MENU_SECTIONS,
  MenuItem,
  MenuSectionId,
  PageId,
} from './data/menu';
import { ResilientImage } from './components/ResilientImage';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { SIDEBAR_NAV_ITEMS, Sidebar } from './components/Sidebar';
import { MenuCard } from './components/MenuCard';
import { InstagramLink } from './components/InstagramLink';
import {
  HeroWheatWatermarks,
  SectionBotanicalBackdrop,
} from './components/BotanicalWatermarks';
import { TripleWheatLogo } from './components/TripleWheatLogo';

const FAVORITES_STORAGE_KEY = 'il_pane_favorites_v1';
const SIDEBAR_COLLAPSED_STORAGE_KEY = 'il_pane_sidebar_collapsed_v1';

function loadStoredSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function loadStoredFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ALL_ORDERABLE_ITEMS.map((item) => item.id));
    return parsed.filter(
      (id): id is string => typeof id === 'string' && validIds.has(id)
    );
  } catch {
    return [];
  }
}

interface ToastState {
  id: number;
  message: string;
  itemName?: string;
  variant: 'added' | 'removed' | 'copied';
  visible: boolean;
}

const MENU_PAGE_DETAILS: Record<
  MenuSectionId,
  { badge: string; title: string; subtitle: string; note: string }
> = {
  pizza: {
    badge: 'Неаполітанська піца',
    title: 'Піца з печі',
    subtitle: 'На тісті тривалої 48-годинної ферментації з італійським борошном Caputo',
    note: 'Розмір 30 см · Випікається при 450°C за 90 секунд',
  },
  bakery: {
    badge: 'Реміснича пекарня',
    title: 'Свіжа випічка та хліб на заквасці',
    subtitle: 'Випікаємо щоранку зі справжнього вершкового масла та живої закваски',
    note: 'Без промислових дріжджів · Тепла випічка з 08:00',
  },
  deli: {
    badge: 'Італійська лавка',
    title: 'Делікатеси та сири',
    subtitle: 'Добірні витримані сири, м’ясні делікатеси та антипасті до вашого столу',
    note: 'Прямий імпорт з Італії · Слайсерна нарізка під замовлення',
  },
  drinks: {
    badge: 'Кав’ярня та бар',
    title: 'Напої та кава',
    subtitle: 'Ідеальне доповнення до ранкової випічки та гарячої піци',
    note: '100% спешелті арабіка · Натуральні домашні лимонади',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(
    loadStoredSidebarCollapsed
  );
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(loadStoredFavorites);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'bestsellers' | 'new'>('all');
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [heartBounceKey, setHeartBounceKey] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [showIntroCurtain, setShowIntroCurtain] = useState(true);

  const toastHideTimerRef = useRef<number | null>(null);
  const toastClearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors in restricted browser modes
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SIDEBAR_COLLAPSED_STORAGE_KEY,
        String(isSidebarCollapsed)
      );
    } catch {
      // Ignore storage quota errors in restricted browser modes
    }
  }, [isSidebarCollapsed]);

  useEffect(() => {
    const curtainTimer = window.setTimeout(() => {
      setShowIntroCurtain(false);
    }, 860);

    return () => {
      window.clearTimeout(curtainTimer);
      if (toastHideTimerRef.current) window.clearTimeout(toastHideTimerRef.current);
      if (toastClearTimerRef.current) window.clearTimeout(toastClearTimerRef.current);
    };
  }, []);

  const handleSelectPage = (page: PageId) => {
    setActivePage(page);
    setSearchQuery('');
    setCategoryFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const favoriteIdSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const favoriteItems = useMemo(() => {
    const itemMap = new Map(ALL_ORDERABLE_ITEMS.map((item) => [item.id, item]));
    return favoriteIds
      .map((id) => itemMap.get(id))
      .filter((item): item is MenuItem => Boolean(item));
  }, [favoriteIds]);

  const bestsellers = useMemo(
    () => MENU_ITEMS.filter((item) => item.isBestseller),
    []
  );

  const activeCategoryItems = useMemo(() => {
    if (
      activePage !== 'pizza' &&
      activePage !== 'bakery' &&
      activePage !== 'deli' &&
      activePage !== 'drinks'
    ) {
      return [];
    }
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (item.sectionId !== activePage) return false;
      if (categoryFilter === 'bestsellers' && !item.isBestseller) return false;
      if (categoryFilter === 'new' && !item.isNew) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [activePage, searchQuery, categoryFilter]);

  const triggerToast = (
    message: string,
    variant: ToastState['variant'],
    itemName?: string
  ) => {
    if (toastHideTimerRef.current) window.clearTimeout(toastHideTimerRef.current);
    if (toastClearTimerRef.current) window.clearTimeout(toastClearTimerRef.current);

    const id = Date.now();
    setToast({ id, message, itemName, variant, visible: false });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setToast((prev) => (prev && prev.id === id ? { ...prev, visible: true } : prev));
      });
    });

    toastHideTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? { ...prev, visible: false } : prev));
    }, 2200);

    toastClearTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 2600);
  };

  const toggleFavorite = (item: MenuItem) => {
    const exists = favoriteIdSet.has(item.id);
    if (exists) {
      setFavoriteIds((prev) => prev.filter((id) => id !== item.id));
      triggerToast('Видалено з обраного', 'removed', item.name);
    } else {
      setFavoriteIds((prev) => [...prev, item.id]);
      setHeartBounceKey((k) => k + 1);
      triggerToast('Додано в обране ♥', 'added', item.name);
    }
  };

  const removeFavorite = (itemId: string) => {
    setFavoriteIds((prev) => prev.filter((id) => id !== itemId));
  };

  const clearFavorites = () => {
    setFavoriteIds([]);
  };

  const activeNavMeta = SIDEBAR_NAV_ITEMS.find((item) => item.id === activePage);
  const isMenuCategoryPage =
    activePage === 'pizza' ||
    activePage === 'bakery' ||
    activePage === 'deli' ||
    activePage === 'drinks';

  return (
    <div className="min-h-screen overflow-x-clip bg-[#221A16] text-[#F5EFE6]">
      {/* Non-blocking Brand Intro Curtain */}
      {showIntroCurtain && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#221A16] animate-intro-curtain"
        >
          <div className="animate-intro-logo text-center px-6">
            <div className="inline-flex items-center justify-center gap-3">
              <TripleWheatLogo className="h-9 w-8 sm:h-10 sm:w-9 shrink-0" />
              <span className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#F5EFE6]">
                il Pane
              </span>
            </div>
            <span className="mt-2.5 block text-xs tracking-widest uppercase text-[#C2B6AA]">
              Пекарня · Піцерія · Делікатеси
            </span>
          </div>
        </div>
      )}

      {/* Desktop Collapsible Sidebar (260px <-> 76px) & Mobile Slide-Out Drawer */}
      <Sidebar
        activePage={activePage}
        onSelectPage={handleSelectPage}
        favoritesCount={favoriteItems.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      {/* Main Content Shell (smoothly adjusts between 76px and 260px on desktop) */}
      <div
        className={`min-h-screen flex flex-col relative transition-all duration-300 ease-out ${
          isSidebarCollapsed ? 'lg:pl-[76px]' : 'lg:pl-[260px]'
        }`}
      >
        {/* Subtle Low-Opacity Pizza & Brick-Oven Silhouettes */}
        <div
          aria-hidden="true"
          className={`pointer-events-none select-none fixed inset-0 z-0 overflow-hidden transition-all duration-300 ease-out ${
            isSidebarCollapsed ? 'lg:left-[76px]' : 'lg:left-[260px]'
          }`}
        >
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="hidden md:block absolute -left-16 top-52 w-72 h-72 text-[#F5EFE6] opacity-[0.04]"
          >
            <circle cx="120" cy="120" r="104" stroke="currentColor" strokeWidth="2.5" />
            <circle
              cx="120"
              cy="120"
              r="88"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <line x1="120" y1="16" x2="120" y2="224" stroke="currentColor" strokeWidth="1.5" />
            <line x1="16" y1="120" x2="224" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="88" cy="76" r="10" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="152" cy="82" r="9" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="160" cy="148" r="11" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <svg
            viewBox="0 0 260 260"
            fill="none"
            className="hidden md:block absolute -right-14 bottom-12 w-80 h-80 text-[#F5EFE6] opacity-[0.045]"
          >
            <path
              d="M36 208 V124 C36 68 78 28 130 28 C182 28 224 68 224 124 V208"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M72 208 V138 C72 104 98 80 130 80 C162 80 188 104 188 138 V208"
              stroke="currentColor"
              strokeWidth="2"
            />
            <line x1="20" y1="208" x2="240" y2="208" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Botanical Line-Art Watermarks (Wheat Ears & Basil/Rosemary Sprigs) */}
        <SectionBotanicalBackdrop
          activePage={activePage}
          isSidebarCollapsed={isSidebarCollapsed}
        />

        {/* Sticky Top Bar (compact h-14 on mobile with left menu, centered logo, right Обране) */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 border-b border-[#45362E] bg-[#221A16]/92 backdrop-blur-md animate-header-enter">
          <div className="relative mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
            {/* Left: Mobile Hamburger / Desktop Breadcrumb */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setIsMobileNavOpen(true)}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#45362E] bg-[#2E241E] text-[#F5EFE6] hover:bg-[#3C2F28] active:scale-95 transition-all shrink-0"
                aria-label="Відкрити меню навігації"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="hidden lg:flex items-center gap-2.5 text-sm min-w-0">
                <span className="text-[#C2B6AA]">il Pane</span>
                <span className="text-[#45362E]" aria-hidden="true">
                  /
                </span>
                <span className="font-semibold text-[#F5EFE6] truncate">
                  {activeNavMeta?.label}
                </span>
              </div>
            </div>

            {/* Center: Mobile Brand Logo */}
            <button
              type="button"
              onClick={() => handleSelectPage('home')}
              className="group lg:hidden absolute left-1/2 -translate-x-1/2 inline-flex min-h-[44px] items-center justify-center gap-1.5 px-2 font-serif text-xl font-bold tracking-tight text-[#F5EFE6] active:scale-95 transition-transform whitespace-nowrap"
              aria-label="il Pane — На головну"
            >
              <TripleWheatLogo className="h-[26px] w-[24px] shrink-0" />
              <span>il Pane</span>
            </button>

            {/* Right Controls: Live Search (sm+ category pages) + Favorites Button */}
            <div className="flex items-center gap-2.5 shrink-0">
              {isMenuCategoryPage && (
                <div className="relative hidden sm:block w-52 md:w-64">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C2B6AA]/70"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Пошук у розділі..."
                    aria-label="Пошук у поточному розділі"
                    className="w-full h-11 rounded-lg border border-[#45362E] bg-[#2E241E] pl-9 pr-8 py-1.5 text-xs sm:text-sm text-[#F5EFE6] placeholder:text-[#C2B6AA]/60 transition-colors focus:border-[#E0633E] focus:outline-none focus:ring-2 focus:ring-[#E0633E]/25"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#C2B6AA] hover:text-[#F5EFE6]"
                      aria-label="Очистити пошук"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsFavoritesOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 sm:gap-2 rounded-lg bg-[#2E241E] border border-[#45362E] px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#F5EFE6] hover:bg-[#3C2F28] hover:border-[#E0633E]/60 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0633E]"
                aria-label={`Відкрити обране. Збережено позицій: ${favoriteItems.length}`}
              >
                <Heart
                  key={`hdr-heart-${heartBounceKey}`}
                  className={`w-4 h-4 shrink-0 ${
                    favoriteItems.length > 0
                      ? 'fill-[#E0633E] text-[#E0633E]'
                      : 'text-[#E0633E]'
                  } ${heartBounceKey > 0 ? 'animate-heart-pop' : ''}`}
                  aria-hidden="true"
                />
                <span>Обране</span>
                <span
                  key={`hdr-count-${heartBounceKey}`}
                  className={`inline-flex min-w-[20px] sm:min-w-[22px] h-5 items-center justify-center rounded-md px-1.5 text-xs font-semibold tabular-nums ${
                    favoriteItems.length > 0
                      ? 'bg-[#E0633E] text-white'
                      : 'bg-[#221A16] text-[#C2B6AA]'
                  } ${heartBounceKey > 0 ? 'animate-cart-bounce' : ''}`}
                >
                  {favoriteItems.length}
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Dedicated Page Views with Fade-and-Slide + Soft-Violet Transition Wash */}
        <main className="relative z-10 flex-1">
          <div key={activePage} className="relative animate-page-enter">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[280px] sm:h-[360px] animate-violet-wash"
              style={{
                background:
                  'radial-gradient(circle at top center, rgba(167, 139, 250, 0.14), transparent 65%)',
              }}
            />
            {/* PAGE 1: Головна (Home) */}
            {activePage === 'home' && (
              <div>
                {/* Atmospheric Wood-Fired Pizza Hero */}
                <section className="relative overflow-hidden min-h-[340px] sm:min-h-[440px] lg:min-h-[500px] flex items-center border-b border-[#45362E]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Неаполітанська піца з печі у пекарні il Pane в Ірпені"
                    fallbackTitle="il Pane — Неаполітанська піца з печі"
                    className="absolute inset-0 h-full w-full object-cover object-center animate-hero-bg will-change-transform"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to bottom, rgba(34,26,22,0.68), rgba(34,26,22,0.95))',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#221A16]/88 via-[#221A16]/50 to-transparent"
                  />

                  <HeroWheatWatermarks />

                  <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-7 sm:py-12 lg:py-16">
                    {/* Subtle Violet-Plum Ambient Glow Behind Hero Headline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-16 top-2 h-[280px] w-[360px] sm:h-[340px] sm:w-[520px] rounded-full blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(124, 58, 237, 0.14), rgba(139, 92, 246, 0.04) 48%, transparent 70%)',
                      }}
                    />

                    <div className="relative max-w-2xl">
                      <div
                        style={{ animationDelay: '260ms' }}
                        className="animate-hero-cascade flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-medium tracking-wide text-[#8FA982]"
                      >
                        <span>Пекарня · Піцерія · Делікатеси</span>
                        <span aria-hidden="true">·</span>
                        <span>Ірпінь, вул. Університетська, 2ф/4</span>
                      </div>

                      <div className="animate-hero-cascade mt-2.5 sm:mt-3 flex items-start gap-2.5" style={{ animationDelay: '360ms' }}>
                        <TripleWheatLogo
                          interactiveHover={false}
                          className="h-[18px] w-[18px] opacity-80 shrink-0 mt-1.5 sm:mt-2.5"
                        />
                        <h1
                          className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F5EFE6] leading-[1.16] tracking-[0.01em]"
                          style={{
                            textWrap: 'balance',
                          }}
                        >
                          Свіжа випічка на заквасці, неаполітанська піца та італійські делікатеси в Ірпені
                        </h1>
                      </div>

                      <p
                        style={{ animationDelay: '460ms' }}
                        className="animate-hero-cascade mt-3 sm:mt-4 max-w-xl text-sm sm:text-base text-[#E2D8CE]/90 leading-relaxed"
                      >
                        Випікаємо хліб і круасани на вершковому маслі щоранку, готуємо
                        неаполітанську піцу на тісті тривалої ферментації та підбираємо добірні
                        сири й прошуто.
                      </p>

                      <div
                        style={{ animationDelay: '560ms' }}
                        className="animate-hero-cascade mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectPage('pizza')}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E0633E] px-4 sm:px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#E0633E]/20 hover:bg-[#CC5431] active:scale-95 transition-all whitespace-nowrap"
                        >
                          <span>Піца з печі</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectPage('bakery')}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#45362E] bg-[#2E241E]/90 px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#F5EFE6] hover:bg-[#3C2F28] hover:border-[#A78BFA]/40 active:scale-95 transition-all whitespace-nowrap"
                        >
                          <span>Випічка та хліб</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectPage('promos')}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#8FA982]/35 bg-[#8FA982]/12 px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#A4BE97] hover:bg-[#8FA982]/20 active:scale-95 transition-all whitespace-nowrap"
                        >
                          <span>Акції та комбо</span>
                        </button>

                        <InstagramLink
                          iconClassName="w-4 h-4 text-[#C4B5FD] shrink-0"
                          handleClassName="text-[#C4B5FD]"
                          className="violet-glass-badge inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 sm:px-4 py-2.5 text-sm font-semibold active:scale-95 transition-all whitespace-nowrap"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Bestsellers Showcase */}
                <section className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#45362E] mb-6 sm:mb-7">
                    <div>
                      <p className="text-xs font-semibold text-[#E0633E]">
                        Вибір гостей в Ірпені
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <TripleWheatLogo
                          interactiveHover={false}
                          className="h-[18px] w-[18px] opacity-80 shrink-0"
                        />
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                          Хіти пекарні та піцерії
                        </h2>
                      </div>
                      <p className="mt-1 text-sm text-[#C2B6AA]">
                        Додавайте улюблені позиції в обране для швидкого замовлення телефоном
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectPage('promos')}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#E0633E] hover:text-[#F07D5B] active:scale-95 transition-all whitespace-nowrap shrink-0 self-start sm:self-auto"
                    >
                      <span>Дивитись комбо-набори</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-6 xl:grid-cols-3 2xl:grid-cols-4">
                    {bestsellers.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        isFavorite={favoriteIdSet.has(item.id)}
                        onToggleFavorite={toggleFavorite}
                      />
                    ))}
                  </div>
                </section>

                {/* Quick Category Jump Grid */}
                <section className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 pb-12 border-t border-[#45362E] pt-10">
                  <div className="flex items-center gap-2 mb-5">
                    <TripleWheatLogo
                      interactiveHover={false}
                      className="h-[18px] w-[18px] opacity-80 shrink-0"
                    />
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5EFE6]">
                      Розділи меню il Pane
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                    {MENU_SECTIONS.map((section) => (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => handleSelectPage(section.id)}
                        className="group flex min-w-0 flex-col justify-between rounded-xl border border-[#45362E] bg-[#2E241E] p-3.5 sm:p-5 text-left card-violet-hover hover:-translate-y-1 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        <div>
                          <span className="text-[11px] sm:text-xs font-semibold text-[#8FA982] tabular-nums">
                            {section.indexLabel}
                          </span>
                          <h3 className="mt-1 font-serif text-[15px] sm:text-lg font-semibold text-[#F5EFE6] group-hover:text-[#E0633E] transition-colors leading-snug">
                            {section.title}
                          </h3>
                          <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs text-[#C2B6AA] leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                            {section.subtitle}
                          </p>
                        </div>
                        <span className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0633E]">
                          <span>Перейти</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* PAGES 2–5: Dedicated Category Menu Pages */}
            {isMenuCategoryPage && (
              <section className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="pb-6 border-b border-[#45362E] mb-7">
                  <p className="text-xs font-semibold text-[#8FA982]">
                    {MENU_PAGE_DETAILS[activePage].badge}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <TripleWheatLogo
                      interactiveHover={false}
                      className="h-[18px] w-[18px] opacity-80 shrink-0"
                    />
                    <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F5EFE6]">
                      {MENU_PAGE_DETAILS[activePage].title}
                    </h1>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-[#C2B6AA] max-w-2xl">
                    {MENU_PAGE_DETAILS[activePage].subtitle}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#E0633E]">
                    {MENU_PAGE_DETAILS[activePage].note}
                  </p>

                  {/* Category Quick Filter Pills */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {(
                      [
                        { id: 'all', label: 'Усі позиції' },
                        { id: 'bestsellers', label: 'Хіт продажів' },
                        { id: 'new', label: 'Новинки' },
                      ] as const
                    ).map((filterOption) => {
                      const isActive = categoryFilter === filterOption.id;
                      return (
                        <button
                          key={filterOption.id}
                          type="button"
                          onClick={() => setCategoryFilter(filterOption.id)}
                          aria-pressed={isActive}
                          className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-xs font-semibold active:scale-95 transition-all duration-200 ${
                            isActive
                              ? 'violet-glass-badge active-violet-glow'
                              : 'border border-[#45362E] bg-[#2E241E] text-[#C2B6AA] hover:border-[#A78BFA]/35 hover:text-[#F5EFE6]'
                          }`}
                        >
                          {filterOption.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mobile-only Search input inside category page */}
                  <div className="relative mt-4 sm:hidden">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C2B6AA]/70"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Пошук у розділі..."
                      aria-label="Пошук у поточному розділі"
                      className="w-full h-11 rounded-lg border border-[#45362E] bg-[#2E241E] pl-9 pr-10 py-1.5 text-sm text-[#F5EFE6] placeholder:text-[#C2B6AA]/60 focus:border-[#E0633E] focus:outline-none focus:ring-2 focus:ring-[#E0633E]/25"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center text-[#C2B6AA]"
                        aria-label="Очистити пошук"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {activeCategoryItems.length === 0 ? (
                  <div className="rounded-xl border border-[#45362E] bg-[#2E241E] px-6 py-14 text-center">
                    <p className="font-serif text-xl font-semibold text-[#F5EFE6]">
                      {searchQuery
                        ? `Нічого не знайдено за запитом «${searchQuery}»`
                        : 'Немає позицій за вибраним фільтром'}
                    </p>
                    <p className="mt-2 text-sm text-[#C2B6AA]">
                      Скиньте фільтр або пошук, щоб побачити всі страви цього розділу.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setCategoryFilter('all');
                      }}
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E0633E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#CC5431] active:scale-95 transition-all"
                    >
                      Показати всі позиції
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-6 xl:grid-cols-3 2xl:grid-cols-4">
                    {activeCategoryItems.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        isFavorite={favoriteIdSet.has(item.id)}
                        onToggleFavorite={toggleFavorite}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* PAGE 6: Акції та комбо */}
            {activePage === 'promos' && (
              <section className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="pb-6 border-b border-[#45362E] mb-6 sm:mb-7">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8FA982]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Спеціальні пропозиції il Pane</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <TripleWheatLogo
                      interactiveHover={false}
                      className="h-[18px] w-[18px] opacity-80 shrink-0"
                    />
                    <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F5EFE6]">
                      Акції та комбо-набори
                    </h1>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-[#C2B6AA] max-w-2xl">
                    Готові сети з вигодою до 130 ₴ для сімейної вечері, ранкової кави або
                    зустрічі з друзями — зберігайте в обране та бронюйте за телефоном.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-6 xl:grid-cols-3 2xl:grid-cols-4">
                  {COMBO_ITEMS.map((combo) => (
                    <MenuCard
                      key={combo.id}
                      item={combo}
                      isFavorite={favoriteIdSet.has(combo.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* PAGE 7: Про нас та контакти */}
            {activePage === 'about' && (
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-10">
                <div className="pb-6 border-b border-[#45362E]">
                  <p className="text-xs font-semibold text-[#8FA982]">
                    Історія та локація
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <TripleWheatLogo
                      interactiveHover={false}
                      className="h-[18px] w-[18px] opacity-80 shrink-0"
                    />
                    <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F5EFE6]">
                      Про пекарню il Pane та контакти
                    </h1>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-[#C2B6AA] max-w-2xl leading-relaxed">
                    Ми відкрили il Pane в Ірпені, щоб щодня ділитися ароматом справжнього
                    італійського хліба на заквасці, хрусткої випічки та неаполітанської піци.
                  </p>
                </div>

                {/* Craftsmanship Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="rounded-xl border border-[#45362E] bg-[#2E241E] p-6">
                    <Wheat className="w-6 h-6 text-[#8FA982]" aria-hidden="true" />
                    <h2 className="mt-3 font-serif text-lg font-semibold text-[#F5EFE6]">
                      01. Жива закваска 24 години
                    </h2>
                    <p className="mt-2 text-sm text-[#C2B6AA] leading-relaxed">
                      Чіабата, фокача та ремісничий хліб проходять тривалу холодну ферментацію
                      без промислових дріжджів — для легкості та хрусткої скоринки.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#45362E] bg-[#2E241E] p-6">
                    <Flame className="w-6 h-6 text-[#E0633E]" aria-hidden="true" />
                    <h2 className="mt-3 font-serif text-lg font-semibold text-[#F5EFE6]">
                      02. Високотемпературна піч
                    </h2>
                    <p className="mt-2 text-sm text-[#C2B6AA] leading-relaxed">
                      Тісто з борошна Caputo дозріває 48 годин та випікається при 450°C всього
                      за 90 секунд, утворюючи ніжні повітряні бортики.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#45362E] bg-[#2E241E] p-6">
                    <Sparkles className="w-6 h-6 text-[#8FA982]" aria-hidden="true" />
                    <h2 className="mt-3 font-serif text-lg font-semibold text-[#F5EFE6]">
                      03. Італійські делікатеси
                    </h2>
                    <p className="mt-2 text-sm text-[#C2B6AA] leading-relaxed">
                      Прямі поставки витриманого Пармезану, Прошуто Крудо, оливок Каламата та
                      в’ялених томатів від перевірених фермерів Італії.
                    </p>
                  </div>
                </div>

                {/* Delivery Zones & Contact Card */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-xl border border-[#45362E] bg-[#2E241E] p-6 space-y-4">
                    <h2 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                      Доставка по Ірпеню та самовивіз
                    </h2>
                    <div className="space-y-3 text-sm text-[#C2B6AA]">
                      <div className="flex items-start gap-3">
                        <Store
                          className="w-4 h-4 text-[#8FA982] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-[#F5EFE6]">
                            Самовивіз із пекарні — безкоштовно
                          </p>
                          <p className="text-xs mt-0.5">
                            вул. Університетська, 2ф/4 · Готовність замовлення від 15 хвилин
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Truck
                          className="w-4 h-4 text-[#E0633E] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-[#F5EFE6]">
                            Кур’єрська доставка по Ірпеню — 70 ₴
                          </p>
                          <p className="text-xs mt-0.5">
                            Безкоштовна доставка при замовленні від 600 ₴ · Орієнтовний час 35–45 хв
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#45362E]">
                      <p className="text-xs font-semibold text-[#F5EFE6] mb-1.5">
                        Райони доставки:
                      </p>
                      <p className="text-xs text-[#C2B6AA] leading-relaxed">
                        Університет · Центральний парк · Синергія · Центр Ірпеня · Романівка ·
                        БТР · Стоянка
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#45362E] bg-[#2E241E] p-6 space-y-4">
                    <h2 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                      Контакти та графік роботи
                    </h2>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin
                          className="w-4 h-4 text-[#8FA982] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-xs text-[#C2B6AA] block">Адреса</span>
                          <span className="font-medium text-[#F5EFE6]">
                            м. Ірпінь, вул. Університетська, 2ф/4
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock
                          className="w-4 h-4 text-[#8FA982] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-xs text-[#C2B6AA] block">Графік роботи</span>
                          <span className="font-medium text-[#F5EFE6] tabular-nums">
                            Щоденно 08:00 – 21:00
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone
                          className="w-4 h-4 text-[#E0633E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-xs text-[#C2B6AA] block">Телефон</span>
                          <a
                            href="tel:+380973504789"
                            className="inline-flex min-h-[44px] items-center font-semibold tabular-nums text-[#F5EFE6] hover:text-[#E0633E] active:scale-95 transition-all"
                          >
                            +380 97 350 4789
                          </a>
                        </div>
                      </div>

                      <div className="pt-1">
                        <InstagramLink className="violet-glass-badge group inline-flex min-h-[44px] items-center gap-3 rounded-xl px-4 py-2.5 active:scale-95 transition-all duration-200">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg violet-terracotta-gradient text-white shadow-sm shrink-0">
                            <Instagram className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div>
                            <span className="text-[11px] text-[#C4B5FD]/80 block leading-tight">
                              Наш Instagram
                            </span>
                            <span className="text-sm font-semibold text-[#F5EFE6] select-text">
                              @il_pane_irpin
                            </span>
                          </div>
                        </InstagramLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-[#45362E] bg-[#1C1511] text-[#F5EFE6] mt-auto pb-safe">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C2B6AA]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-center sm:text-left">
              <span className="group inline-flex items-center gap-1.5 font-serif text-base font-bold text-[#F5EFE6]">
                <TripleWheatLogo className="h-[26px] w-[24px] shrink-0" />
                <span>il Pane</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Ірпінь, вул. Університетська, 2ф/4</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">08:00 – 21:00</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:+380973504789"
                className="inline-flex min-h-[44px] items-center px-2 font-semibold tabular-nums text-[#F5EFE6] hover:text-[#E0633E] active:scale-95 transition-all"
              >
                +380 97 350 4789
              </a>
              <InstagramLink
                iconClassName="w-3.5 h-3.5 text-[#C4B5FD]"
                handleClassName="text-[#C4B5FD]"
                className="violet-glass-badge inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 font-medium active:scale-95 transition-all"
              />
            </div>
          </div>
        </footer>
      </div>

      {/* Slide-up Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-2rem)] pointer-events-auto transition-[transform,opacity,left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isSidebarCollapsed
              ? 'lg:left-[calc(50%+38px)]'
              : 'lg:left-[calc(50%+130px)]'
          } ${
            toast.visible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => setIsFavoritesOpen(true)}
            className="flex max-w-full items-center gap-2 rounded-xl bg-[#2E241E] px-3.5 sm:px-4 min-h-[44px] py-2.5 text-xs sm:text-sm font-medium text-[#F5EFE6] shadow-2xl border border-[#45362E] hover:bg-[#3C2F28] active:scale-95 transition-all"
          >
            {toast.variant === 'copied' ? (
              <CheckCircle2
                className="w-4 h-4 shrink-0 text-[#8FA982]"
                aria-hidden="true"
              />
            ) : (
              <Heart
                className={`w-4 h-4 shrink-0 ${
                  toast.variant === 'added'
                    ? 'fill-[#E0633E] text-[#E0633E]'
                    : 'text-[#C2B6AA]'
                }`}
                aria-hidden="true"
              />
            )}
            <span className="whitespace-nowrap">{toast.message}</span>
            {toast.itemName && (
              <>
                <span className="text-[#C2B6AA]/60 shrink-0" aria-hidden="true">
                  ·
                </span>
                <span className="max-w-[120px] sm:max-w-[160px] truncate text-[#C2B6AA]">
                  {toast.itemName}
                </span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Slide-Over Favorites Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        items={favoriteItems}
        onRemoveItem={removeFavorite}
        onClearAll={clearFavorites}
        onListCopied={() => triggerToast('Список скопійовано ✓', 'copied')}
      />
    </div>
  );
}
