import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Heart,
  Phone,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Share2,
  Send,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import { MenuItem } from '../data/menu';
import { ResilientImage } from './ResilientImage';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  onRemoveItem: (itemId: string) => void;
  onClearAll: () => void;
  onListCopied: () => void;
}

const DRAWER_TRANSITION_MS = 340;

export function FavoritesDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearAll,
  onListCopied,
}: FavoritesDrawerProps) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);
  const [justCopied, setJustCopied] = useState(false);
  const copyFeedbackTimerRef = useRef<number | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{
    customerName?: string;
    phone?: string;
  }>({});
  const [callbackSent, setCallbackSent] = useState<{
    name: string;
    phone: string;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else {
      setIsVisible(false);
      const timer = window.setTimeout(() => {
        setShouldRender(false);
      }, DRAWER_TRANSITION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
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
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
    };
  }, []);

  const totalEstimate = items.reduce((sum, item) => sum + item.price, 0);

  const formattedShareText = useMemo(() => {
    if (items.length === 0) return '';
    const itemLines = items.map((item) => {
      const weightNote = item.weight ? ` (${item.weight})` : '';
      return `• ${item.name}${weightNote} — ${item.price} ₴`;
    });
    return [
      'Мій список обраного в il Pane (Ірпінь):',
      ...itemLines,
      `Разом: ${totalEstimate} ₴`,
    ].join('\n');
  }, [items, totalEstimate]);

  const sharePageUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://ilpane.irpin.ua';
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    sharePageUrl
  )}&text=${encodeURIComponent(formattedShareText)}`;
  const viberShareUrl = `viber://forward?text=${encodeURIComponent(formattedShareText)}`;

  const handleCopyList = async () => {
    if (!formattedShareText) return;

    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(formattedShareText);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = formattedShareText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      setJustCopied(true);
      if (copyFeedbackTimerRef.current) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
      copyFeedbackTimerRef.current = window.setTimeout(() => {
        setJustCopied(false);
      }, 2200);
      onListCopied();
    }
  };

  const handleCallbackSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { customerName?: string; phone?: string } = {};

    const trimmedName = customerName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.customerName = 'Будь ласка, вкажіть ваше ім’я';
    }
    if (digitsOnly.length < 9) {
      nextErrors.phone = 'Введіть коректний номер телефону (+380...)';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCallbackSent({
      name: trimmedName,
      phone: phone.trim(),
      itemCount: items.length,
    });
  };

  if (!shouldRender) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorites-drawer-title"
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-Over Panel: Full-screen on mobile, 400px on sm+ */}
      <aside
        className={`relative z-10 flex h-full w-full sm:w-[400px] flex-col bg-[#221A16] text-[#F5EFE6] shadow-2xl sm:border-l sm:border-[#45362E] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isVisible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-[#45362E] bg-[#221A16]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Heart
              className="w-5 h-5 fill-[#E0633E] text-[#E0633E] shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2
                id="favorites-drawer-title"
                className="font-serif text-lg sm:text-xl font-semibold text-[#F5EFE6] truncate"
              >
                Ваше обране
              </h2>
              <p className="text-xs text-[#C2B6AA] mt-0.5 truncate">
                Збережені позиції з меню il Pane
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#C2B6AA] hover:bg-[#2E241E] hover:text-[#F5EFE6] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0633E]"
            aria-label="Закрити обране"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 pb-safe text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#2E241E] border border-[#45362E] text-[#E0633E]">
              <Heart className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">
              Список обраного поки порожній
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#C2B6AA] leading-relaxed">
              Натискайте серце на картках піци, випічки чи делікатесів, щоб зберегти
              улюблені позиції для швидкого замовлення телефоном.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E0633E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#CC5431] active:scale-95 transition-all"
            >
              Переглянути меню
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 space-y-5">
            {/* Saved Items List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#C2B6AA]">
                <span>Збережено позицій: {items.length}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setCallbackSent(null);
                  }}
                  className="inline-flex min-h-[44px] items-center px-2 -mr-2 text-[#E0633E] hover:underline font-medium active:scale-95 transition-transform"
                >
                  Очистити список
                </button>
              </div>

              <ul className="divide-y divide-[#45362E] border-y border-[#45362E]">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3 py-3 items-center">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#2E241E] border border-[#45362E]">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <h3 className="text-sm font-semibold text-[#F5EFE6] leading-snug line-clamp-2">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="inline-flex h-11 w-11 -mr-2 -mt-2 shrink-0 items-center justify-center rounded-lg text-[#C2B6AA] hover:bg-[#2E241E] hover:text-[#E0633E] active:scale-95 transition-all"
                          aria-label={`Видалити ${item.name} з обраного`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-[#C2B6AA]">{item.weight}</span>
                        <span className="text-sm font-semibold tabular-nums text-[#F5EFE6]">
                          {item.price} ₴
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between text-xs text-[#C2B6AA] pt-1">
                <span>Орієнтовна вартість списку</span>
                <span className="text-sm font-semibold tabular-nums text-[#F5EFE6]">
                  {totalEstimate} ₴
                </span>
              </div>
            </div>

            {/* Quick Inquiry / Pre-order by Phone Block */}
            <div className="rounded-xl border border-[#45362E] bg-[#2E241E] p-5 space-y-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F5EFE6]">
                  Бажаєте замовити обрані позиції?
                </h3>
                <p className="mt-1 text-xs text-[#C2B6AA] leading-relaxed">
                  Зателефонуйте нам напряму або залиште номер — адміністратор пекарні
                  підтвердить наявність та оформить самовивіз або доставку по Ірпеню.
                </p>
              </div>

              {/* One-Click Phone CTA + Address */}
              <div className="space-y-2.5">
                <a
                  href="tel:+380973504789"
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E0633E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#CC5431] active:scale-[0.98] transition-all"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">+380 97 350 4789</span>
                </a>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[#C2B6AA]">
                  <MapPin className="w-3.5 h-3.5 text-[#8FA982] shrink-0" aria-hidden="true" />
                  <span>вул. Університетська, 2ф/4, Ірпінь</span>
                </div>
              </div>

              <div className="border-t border-[#45362E] pt-4">
                {callbackSent ? (
                  <div className="rounded-lg border border-[#8FA982]/30 bg-[#8FA982]/10 p-3.5 space-y-2 animate-control-morph">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[#8FA982] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-xs leading-relaxed text-[#F5EFE6]">
                        <span className="font-semibold text-[#98B58A] block">
                          Запит на дзвінок надіслано!
                        </span>
                        Дякуємо, {callbackSent.name}. Ми зателефонуємо на{' '}
                        <span className="font-semibold tabular-nums">
                          {callbackSent.phone}
                        </span>{' '}
                        протягом 5 хвилин щодо ваших {callbackSent.itemCount} обраних
                        позицій.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCallbackSent(null)}
                      className="text-xs font-medium text-[#E0633E] hover:underline"
                    >
                      Надіслати ще один запит
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCallbackSubmit} className="space-y-3" noValidate>
                    <p className="text-xs font-semibold text-[#F5EFE6]">
                      Або замовте зворотний дзвінок:
                    </p>

                    <div>
                      <label
                        htmlFor="fav-callback-name"
                        className="block text-[11px] font-medium text-[#C2B6AA] mb-1"
                      >
                        Ім’я *
                      </label>
                      <input
                        id="fav-callback-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: undefined }));
                          }
                        }}
                        placeholder="Як до вас звертатися"
                        className="w-full rounded-lg border border-[#45362E] bg-[#221A16] px-3 py-2 text-sm text-[#F5EFE6] placeholder:text-[#C2B6AA]/55 focus:border-[#E0633E] focus:outline-none focus:ring-2 focus:ring-[#E0633E]/25"
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs font-medium text-[#F48A6C]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="fav-callback-phone"
                        className="block text-[11px] font-medium text-[#C2B6AA] mb-1"
                      >
                        Номер телефону *
                      </label>
                      <input
                        id="fav-callback-phone"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="+380 97 123 4567"
                        className="w-full rounded-lg border border-[#45362E] bg-[#221A16] px-3 py-2 text-sm text-[#F5EFE6] placeholder:text-[#C2B6AA]/55 focus:border-[#E0633E] focus:outline-none focus:ring-2 focus:ring-[#E0633E]/25"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#F48A6C]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E0633E]/60 bg-[#382B24] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F5EFE6] hover:bg-[#E0633E] hover:border-[#E0633E] hover:text-white active:scale-95 transition-all"
                    >
                      <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Зателефонувати мені щодо обраного</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Sticky Safe-Area Footer: Share Buttons + Always-Reachable Phone Call CTA */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-[#45362E] bg-[#271E19] px-4 sm:px-5 pt-3.5 pb-safe space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5EFE6]">
                <Share2 className="w-3.5 h-3.5 text-[#E0633E] shrink-0" aria-hidden="true" />
                <span>Поділитися списком</span>
              </span>
              <span className="text-[11px] text-[#C2B6AA] tabular-nums whitespace-nowrap">
                {items.length} поз. · {totalEstimate} ₴
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={telegramShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#45362E] bg-[#2E241E] px-2.5 py-2 text-[11px] sm:text-xs font-semibold text-[#F5EFE6] hover:border-[#2AABEE]/60 hover:bg-[#382B24] active:scale-95 transition-all"
              >
                <Send className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span className="truncate">Надіслати в Telegram</span>
              </a>

              <a
                href={viberShareUrl}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#45362E] bg-[#2E241E] px-2.5 py-2 text-[11px] sm:text-xs font-semibold text-[#F5EFE6] hover:border-[#7360F2]/60 hover:bg-[#382B24] active:scale-95 transition-all"
              >
                <MessageCircle
                  className="w-3.5 h-3.5 text-[#9B8AFB] shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">Надіслати у Viber</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyList}
                className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] sm:text-xs font-semibold active:scale-95 transition-all ${
                  justCopied
                    ? 'border-[#8FA982]/50 bg-[#8FA982]/15 text-[#A4BE97]'
                    : 'border-[#45362E] bg-[#382B24] text-[#F5EFE6] hover:border-[#E0633E]/60 hover:bg-[#43342B]'
                }`}
              >
                {justCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#8FA982] shrink-0" aria-hidden="true" />
                    <span className="truncate">Скопійовано ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#E0633E] shrink-0" aria-hidden="true" />
                    <span className="truncate">Скопіювати список</span>
                  </>
                )}
              </button>

              <a
                href="tel:+380973504789"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#E0633E] px-2.5 py-2 text-[11px] sm:text-xs font-semibold text-white hover:bg-[#CC5431] active:scale-95 transition-all"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums truncate">+380 97 350 4789</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
