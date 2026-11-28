import { MouseEvent, ReactNode } from 'react';
import { Instagram } from 'lucide-react';

export const INSTAGRAM_HANDLE = '@il_pane_irpin';
export const INSTAGRAM_WEB_URL = 'https://www.instagram.com/il_pane_irpin/';
export const INSTAGRAM_DEEP_LINK = 'instagram://user?username=il_pane_irpin';

interface InstagramLinkProps {
  className?: string;
  iconClassName?: string;
  handleClassName?: string;
  hideHandle?: boolean;
  children?: ReactNode;
}

export function InstagramLink({
  className = '',
  iconClassName = 'w-4 h-4 text-[#E0633E] shrink-0',
  handleClassName = '',
  hideHandle = false,
  children,
}: InstagramLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (typeof navigator === 'undefined') return;

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    if (!isMobile) return;

    event.preventDefault();
    let handledByApp = false;

    const cleanup = () => {
      handledByApp = true;
      window.clearTimeout(fallbackTimer);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', cleanup);
      window.removeEventListener('blur', cleanup);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cleanup();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', cleanup);
    window.addEventListener('blur', cleanup);

    const fallbackTimer = window.setTimeout(() => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', cleanup);
      window.removeEventListener('blur', cleanup);
      if (!handledByApp) {
        window.location.href = INSTAGRAM_WEB_URL;
      }
    }, 550);

    window.location.href = INSTAGRAM_DEEP_LINK;
  };

  return (
    <a
      href={INSTAGRAM_WEB_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
      className={className}
    >
      {children ?? (
        <>
          <Instagram className={iconClassName} aria-hidden="true" />
          {!hideHandle && (
            <span className={`select-text ${handleClassName}`}>{INSTAGRAM_HANDLE}</span>
          )}
        </>
      )}
    </a>
  );
}
