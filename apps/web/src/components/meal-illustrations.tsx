type IllustrationProps = { className?: string };

const baseProps = {
  fill: 'none' as const,
  stroke: '#1A1815',
  strokeWidth: 2.5,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
};

export function BreakfastIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 110 110" className={className} {...baseProps}>
      {/* Bowl */}
      <path d="M14 56 Q14 86 55 86 Q96 86 96 56 Z" fill="#FFFFFF" />
      {/* Oats clusters */}
      <ellipse cx="38" cy="63" rx="6" ry="3.5" fill="#F8E5C5" strokeWidth={1.8} />
      <ellipse cx="55" cy="60" rx="7" ry="3.5" fill="#F8E5C5" strokeWidth={1.8} />
      <ellipse cx="72" cy="64" rx="6" ry="3.5" fill="#F8E5C5" strokeWidth={1.8} />
      <ellipse cx="46" cy="71" rx="6" ry="3.5" fill="#F8E5C5" strokeWidth={1.8} />
      <ellipse cx="65" cy="72" rx="6" ry="3.5" fill="#F8E5C5" strokeWidth={1.8} />
      {/* Banana slices */}
      <circle cx="38" cy="55" r="6" fill="#FFC93D" />
      <circle cx="38" cy="55" r="2" fill="#1A1815" stroke="none" />
      <circle cx="65" cy="52" r="6" fill="#FFC93D" />
      <circle cx="65" cy="52" r="2" fill="#1A1815" stroke="none" />
      {/* Berries */}
      <circle cx="52" cy="58" r="4" fill="#FF5B2E" />
      <circle cx="74" cy="60" r="3.5" fill="#C7E843" />
      {/* Steam */}
      <path d="M40 38 Q44 32 40 26" strokeWidth={2} />
      <path d="M55 36 Q59 30 55 24" strokeWidth={2} />
      <path d="M70 38 Q74 32 70 26" strokeWidth={2} />
    </svg>
  );
}

export function LunchIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 110 110" className={className} {...baseProps}>
      {/* Plate */}
      <circle cx="55" cy="55" r="42" fill="#FFFFFF" />
      <circle cx="55" cy="55" r="35" strokeWidth={1.5} fill="none" />
      {/* Chicken */}
      <path d="M58 32 Q78 30 80 50 Q72 56 58 50 Q52 42 58 32 Z" fill="#FF5B2E" />
      <line x1="63" y1="38" x2="68" y2="44" strokeWidth={1.5} />
      <line x1="68" y1="38" x2="73" y2="44" strokeWidth={1.5} />
      {/* Rice */}
      <path
        d="M30 60 Q36 50 50 56 Q56 66 50 76 Q36 80 28 72 Q26 66 30 60 Z"
        fill="#FBF7EC"
      />
      <ellipse cx="36" cy="64" rx="2.5" ry="1.5" fill="#1A1815" stroke="none" />
      <ellipse cx="42" cy="68" rx="2.5" ry="1.5" fill="#1A1815" stroke="none" />
      <ellipse cx="38" cy="72" rx="2.5" ry="1.5" fill="#1A1815" stroke="none" />
      <ellipse cx="46" cy="62" rx="2.5" ry="1.5" fill="#1A1815" stroke="none" />
      {/* Broccoli */}
      <circle cx="72" cy="68" r="5" fill="#2EBF3A" />
      <circle cx="78" cy="74" r="5" fill="#2EBF3A" />
      <circle cx="68" cy="76" r="5" fill="#2EBF3A" />
      <circle cx="76" cy="64" r="4.5" fill="#2EBF3A" />
    </svg>
  );
}

export function SnackIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 110 110" className={className} {...baseProps}>
      {/* Cup */}
      <path d="M32 36 L78 36 L74 90 L36 90 Z" fill="#FFFFFF" />
      <ellipse cx="55" cy="36" rx="23" ry="6" fill="#FBF7EC" />
      <path d="M40 36 Q55 30 70 36" strokeWidth={1.8} />
      {/* Berry topping */}
      <circle cx="55" cy="32" r="4" fill="#FF5B2E" />
      <path d="M55 28 L57 25 L59 28" strokeWidth={1.5} />
      {/* Spoon */}
      <ellipse
        cx="80"
        cy="42"
        rx="6"
        ry="9"
        fill="#C7E843"
        transform="rotate(20 80 42)"
      />
      <line x1="84" y1="48" x2="92" y2="78" strokeWidth={2.5} />
      {/* Almonds */}
      <ellipse
        cx="22"
        cy="72"
        rx="5"
        ry="3"
        fill="#F8E5C5"
        transform="rotate(-15 22 72)"
      />
      <ellipse
        cx="18"
        cy="84"
        rx="5"
        ry="3"
        fill="#F8E5C5"
        transform="rotate(20 18 84)"
      />
      <ellipse
        cx="92"
        cy="92"
        rx="5"
        ry="3"
        fill="#F8E5C5"
        transform="rotate(-30 92 92)"
      />
      {/* Label lines */}
      <line x1="40" y1="60" x2="70" y2="60" strokeWidth={1.5} />
      <line x1="42" y1="68" x2="68" y2="68" strokeWidth={1.5} />
    </svg>
  );
}

export function DinnerEmptyIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 110 110" className={className} {...baseProps}>
      {/* Empty plate */}
      <circle cx="55" cy="55" r="38" fill="#FFFFFF" />
      <circle
        cx="55"
        cy="55"
        r="30"
        strokeWidth={1.5}
        fill="none"
        strokeDasharray="4 4"
      />
      {/* Fork */}
      <line x1="20" y1="22" x2="20" y2="48" strokeWidth={2} />
      <line x1="16" y1="22" x2="16" y2="40" strokeWidth={2} />
      <line x1="24" y1="22" x2="24" y2="40" strokeWidth={2} />
      <line x1="20" y1="48" x2="20" y2="92" strokeWidth={2.5} />
      {/* Knife */}
      <path d="M88 22 Q92 30 90 50 L88 92" strokeWidth={2.5} fill="#FBF7EC" />
      <text
        x="55"
        y="62"
        textAnchor="middle"
        fontFamily="Anton, sans-serif"
        fontSize="34"
        fill="#75716A"
        stroke="none"
      >
        ?
      </text>
    </svg>
  );
}
