import { Link } from "react-router-dom";

const AuthLayout = ({ title, subtitle, headingId, children, footer }) => (
  <main className="flex min-h-dvh items-center justify-center bg-background bg-[radial-gradient(circle_at_30%_20%,var(--color-surface-alt)_0%,var(--color-bg)_60%)] px-4 py-8 [background-attachment:fixed] dark:bg-[radial-gradient(circle_at_70%_60%,var(--color-surface-alt)_0%,var(--color-bg)_65%)]">
    <section
      className="flex w-full max-w-[420px] flex-col gap-5 rounded-card border border-line bg-panel px-6 pt-6 pb-5 shadow-card transition-colors duration-200 max-[480px]:px-5 max-[480px]:pt-5 max-[480px]:pb-4"
      role="region"
      aria-labelledby={headingId}
    >
      <header className="text-center">
        <h1
          id={headingId}
          className="mb-2 text-[1.45rem] font-semibold tracking-[0.5px]"
        >
          {title}
        </h1>
        <p className="text-[0.85rem] text-muted-ink">{subtitle}</p>
      </header>
      {children}
      {footer && (
        <div className="text-center text-[0.85rem] text-muted-ink">{footer}</div>
      )}
    </section>
  </main>
);

export const AccountSwitcher = ({ mode }) => (
  <nav className="mt-[-4px] text-center text-[0.85rem] text-muted-ink">
    <strong className="font-semibold">Switch:</strong>{" "}
    <Link className="font-semibold" to={`/user/${mode}`}>
      User
    </Link>{" "}
    •{" "}
    <Link className="font-semibold" to={`/food-partner/${mode}`}>
      Food partner
    </Link>
  </nav>
);

export default AuthLayout;
