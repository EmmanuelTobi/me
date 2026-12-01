type Props = { className?: string }

/** Flag of Austria (red–white–red, 3:2). Inline SVG so it looks the same on every OS. */
export default function AustriaFlag({ className = 'h-3 w-[18px]' }: Props) {
  return (
    <svg viewBox="0 0 9 6" className={`${className} shrink-0 rounded-[2px] ring-1 ring-white/20`} role="img" aria-label="Austria">
      <rect width="9" height="6" fill="#ED2939" />
      <rect y="2" width="9" height="2" fill="#FFFFFF" />
    </svg>
  )
}
