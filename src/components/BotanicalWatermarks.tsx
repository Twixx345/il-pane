import { PageId } from '../data/menu';

interface SvgProps {
  className?: string;
}

export function WheatEarSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 180 340"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Graceful curved stalk */}
      <path
        d="M90 326 C88 265, 90 210, 92 145 C93 105, 90 70, 90 36"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Lower slender leaf blade */}
      <path
        d="M89 270 C68 250, 44 226, 30 198 C48 214, 68 236, 89 258"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M90 242 C110 222, 134 202, 148 176 C130 192, 110 212, 90 232"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Paired wheat kernels + delicate awns */}
      {/* Pair 1 (bottom) */}
      <path
        d="M91 178 C72 172, 62 154, 68 136 C82 146, 90 162, 91 178 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M68 136 C60 116, 56 96, 54 78" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M91 172 C110 166, 120 148, 114 130 C100 140, 92 156, 91 172 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M114 130 C122 110, 126 90, 128 72" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Pair 2 */}
      <path
        d="M91 150 C73 144, 63 126, 69 108 C83 118, 90 134, 91 150 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M69 108 C62 88, 59 68, 58 50" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M91 144 C109 138, 119 120, 113 102 C99 112, 92 128, 91 144 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M113 102 C120 82, 123 62, 124 44" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Pair 3 */}
      <path
        d="M91 122 C74 116, 65 99, 71 82 C84 92, 90 107, 91 122 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M71 82 C66 64, 64 46, 64 30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M91 116 C108 110, 117 93, 111 76 C98 86, 92 101, 91 116 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M111 76 C116 58, 118 40, 118 24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Pair 4 */}
      <path
        d="M91 94 C77 89, 70 74, 75 59 C86 67, 90 80, 91 94 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M75 59 C72 44, 71 30, 71 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M91 88 C105 83, 112 68, 107 53 C96 61, 92 74, 91 88 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M107 53 C110 38, 111 24, 111 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Terminal top kernel */}
      <path
        d="M90 64 C80 54, 82 36, 90 26 C98 36, 100 54, 90 64 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M90 26 L90 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function BasilSprigSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Main curved botanical stem */}
      <path
        d="M110 246 C108 198, 110 152, 112 104 C113 78, 110 54, 108 32"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Lower left cupped basil leaf */}
      <path
        d="M109 190 C78 194, 44 176, 32 142 C62 132, 94 148, 109 190 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M109 190 C84 172, 60 158, 36 144"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M78 168 C74 156, 68 148, 60 142" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M62 160 C56 170, 50 176, 44 178" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Lower right basil leaf */}
      <path
        d="M110 166 C140 168, 174 150, 186 116 C156 108, 124 124, 110 166 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M110 166 C135 148, 158 134, 182 118"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M142 144 C146 132, 152 124, 160 118" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M156 136 C162 146, 168 152, 174 154" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      {/* Upper left smaller leaf */}
      <path
        d="M111 114 C84 114, 58 96, 52 68 C78 62, 102 78, 111 114 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M111 114 C92 98, 74 84, 55 70"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Crown leaf */}
      <path
        d="M108 68 C90 48, 92 22, 110 12 C128 24, 128 50, 108 68 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M108 68 C109 48, 110 32, 110 16"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RosemarySprigSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 180 300"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Slender stem */}
      <path
        d="M90 286 C89 224, 90 162, 92 96 C93 64, 92 38, 90 14"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Sweeping rosemary needles alternating up the branch */}
      <path d="M90 246 C72 224, 54 202, 42 178" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M90 242 C108 220, 126 198, 138 174" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M90 212 C70 190, 52 168, 42 144" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M90 206 C110 184, 128 162, 138 138" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M90 176 C72 154, 56 132, 48 108" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M90 170 C108 148, 124 126, 132 102" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M91 140 C75 118, 62 96, 56 74" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M91 134 C107 112, 120 90, 126 68" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M91 104 C79 84, 70 64, 66 44" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M91 98 C103 78, 112 58, 116 38" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M91 66 C84 50, 80 34, 78 20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M91 62 C98 46, 102 30, 104 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Graceful golden-wheat stalks framing the Hero banner */
export function HeroWheatWatermarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-[5] overflow-hidden"
    >
      <WheatEarSvg className="animate-gentle-sway absolute -right-6 -bottom-8 w-36 sm:w-44 lg:w-52 text-[#FBBF24] opacity-[0.08] -rotate-12" />
      <WheatEarSvg className="animate-gentle-sway-slow hidden sm:block absolute right-24 -bottom-14 w-32 lg:w-40 text-[#FDE68A] opacity-[0.065] rotate-6" />
      <WheatEarSvg className="animate-gentle-sway-slow absolute -left-10 -top-10 w-28 sm:w-36 text-[#FBBF24] opacity-[0.06] rotate-[148deg]" />
    </div>
  );
}

interface BotanicalBackgroundProps {
  activePage: PageId;
  isSidebarCollapsed: boolean;
}

/** Section-contextual floating botanical line-art motifs on the dark espresso backdrop */
export function SectionBotanicalBackdrop({
  activePage,
  isSidebarCollapsed,
}: BotanicalBackgroundProps) {
  const showWheatPrimary = activePage === 'home' || activePage === 'bakery';
  const showHerbsPrimary = activePage === 'pizza' || activePage === 'deli';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none fixed inset-0 z-0 overflow-hidden transition-all duration-300 ease-out ${
        isSidebarCollapsed ? 'lg:left-[76px]' : 'lg:left-[260px]'
      }`}
    >
      {/* Bakery & Home: Wheat ears framing left & right edges */}
      {showWheatPrimary && (
        <>
          <WheatEarSvg className="animate-gentle-sway absolute -left-10 top-64 w-36 sm:w-44 text-[#FBBF24] opacity-[0.065] rotate-12" />
          <WheatEarSvg className="animate-gentle-sway-slow absolute -right-8 bottom-16 w-40 sm:w-52 text-[#FDE68A] opacity-[0.065] -rotate-12" />
          {activePage === 'home' && (
            <RosemarySprigSvg className="animate-gentle-sway hidden md:block absolute right-10 top-80 w-36 text-[#F5EFE6] opacity-[0.05] rotate-12" />
          )}
        </>
      )}

      {/* Pizza & Delicatessen: Basil & Rosemary sprigs framing left & right edges */}
      {showHerbsPrimary && (
        <>
          <BasilSprigSvg className="animate-gentle-sway absolute -left-8 top-48 w-40 sm:w-48 text-[#F5EFE6] opacity-[0.065] rotate-12" />
          <RosemarySprigSvg className="animate-gentle-sway-slow absolute -right-6 bottom-12 w-36 sm:w-44 text-[#C4B5FD] opacity-[0.065] -rotate-12" />
          <BasilSprigSvg className="animate-gentle-sway-slow hidden lg:block absolute right-16 top-28 w-32 text-[#F5EFE6] opacity-[0.05] -rotate-24" />
        </>
      )}

      {/* Drinks, Promos & About: Subtle balanced wheat + rosemary */}
      {!showWheatPrimary && !showHerbsPrimary && (
        <>
          <WheatEarSvg className="animate-gentle-sway absolute -left-10 top-52 w-36 sm:w-44 text-[#FBBF24] opacity-[0.06] rotate-12" />
          <RosemarySprigSvg className="animate-gentle-sway-slow absolute -right-6 bottom-16 w-36 sm:w-44 text-[#C4B5FD] opacity-[0.055] -rotate-12" />
        </>
      )}
    </div>
  );
}
