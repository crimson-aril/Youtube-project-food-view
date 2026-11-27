const BackButton = ({ onClick, children = "Back", variant = "default" }) => {
  const variantClassName =
    variant === "overlay"
      ? "fixed left-4 top-4 z-[60] border-white/20 bg-black/55 text-white backdrop-blur-md hover:bg-black/70"
      : "border-line bg-panel-alt text-ink hover:bg-panel";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-control border px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${variantClassName}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
      {children}
    </button>
  );
};

export default BackButton;
