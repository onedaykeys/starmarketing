type StarMarkProps = {
  size?: number
  className?: string
}

export function StarMark({ size = 28, className }: StarMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 2.4 18.7 12l9.9.2-7.8 6.1 2.8 9.5L16 22.6 8.4 27.8l2.8-9.5L3.4 12.2 13.3 12 16 2.4Z"
        fill="currentColor"
      />
    </svg>
  )
}
