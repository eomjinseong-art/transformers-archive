const CAR_SIGNAL = {
  href: "https://nadoo-traffic-car.vercel.app",
  label: "🚦 자동차 유튜브 신호등",
} as const;

const OTHER_SIGNALS = [
  { href: "https://nadoo-traffic-realestate.vercel.app", label: "부동산" },
  { href: "https://nadoo-traffic-coin.vercel.app", label: "코인" },
] as const;

const TAGLINE = "유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요";

const linkRel = { target: "_blank", rel: "noopener noreferrer" } as const;

const chipClass =
  "rounded-full border border-line px-2.5 py-1 text-[11px] text-muted hover:border-gold/60 hover:text-gold";

function SignalChips() {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {OTHER_SIGNALS.map((site) => (
        <li key={site.href}>
          <a href={site.href} {...linkRel} className={chipClass}>
            {site.label}
            <span className="sr-only"> 신호등, 새 탭</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function TrafficSignalPromo({ variant }: { variant: "footer" | "card" }) {
  if (variant === "card") {
    return (
      <aside className="mt-4 rounded-xl border border-line bg-card px-4 py-3 sm:px-5">
        <a
          href={CAR_SIGNAL.href}
          {...linkRel}
          className="font-serif text-base text-paper hover:text-gold"
        >
          {CAR_SIGNAL.label}
          <span className="sr-only">, 새 탭</span>
        </a>
        <p className="mt-1 text-sm leading-6 text-muted">{TAGLINE}</p>
        <div className="mt-2">
          <SignalChips />
        </div>
      </aside>
    );
  }

  return (
    <div className="mt-5 max-w-3xl">
      <p className="text-xs leading-6">
        <a
          href={CAR_SIGNAL.href}
          {...linkRel}
          className="text-paper underline decoration-line underline-offset-4 hover:text-gold"
        >
          {CAR_SIGNAL.label}
          <span className="sr-only">, 새 탭</span>
        </a>
        <span className="text-muted"> — {TAGLINE}</span>
      </p>
      <div className="mt-2">
        <SignalChips />
      </div>
    </div>
  );
}
