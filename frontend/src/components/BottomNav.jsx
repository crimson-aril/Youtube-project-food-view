import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";

const itemClassName = ({ isActive }) =>
  `flex cursor-pointer flex-col items-center justify-center gap-0.5 border-0 bg-transparent p-0 text-xs leading-[1.2] transition-colors hover:text-ink focus-visible:text-ink ${isActive ? "text-ink" : "text-muted-ink"}`;

const BottomNav = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await Promise.allSettled([
        axios.get(`${API_BASE_URL}/api/auth/user/logout`, {
          withCredentials: true,
        }),
        axios.get(`${API_BASE_URL}/api/auth/food-partner/logout`, {
          withCredentials: true,
        }),
      ]);
    } finally {
      navigate("/user/login", { replace: true });
    }
  };

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 h-14 border border-white/15 border-t-line bg-black/35 pb-[max(env(safe-area-inset-bottom),0px)] text-white shadow-card backdrop-blur-[2px]"
      role="navigation"
      aria-label="Bottom"
    >
      <div className="mx-auto grid h-full max-w-[720px] grid-cols-4">
        <NavLink
          to="/"
          end
          className={itemClassName}
        >
          <span className="flex items-center justify-center leading-none" aria-hidden="true">
            {/* home icon */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
            </svg>
          </span>
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/create-food"
          className={itemClassName}
        >
          <span className="flex items-center justify-center leading-none" aria-hidden="true">
            {/* upload / plus icon */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </svg>
          </span>
          <span>Upload</span>
        </NavLink>

        <NavLink
          to="/saved"
          className={itemClassName}
        >
          <span className="flex items-center justify-center leading-none" aria-hidden="true">
            {/* bookmark icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
            </svg>
          </span>
          <span>Saved</span>
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className={itemClassName({ isActive: false })}
        >
          <span className="flex items-center justify-center leading-none" aria-hidden="true">
            {/* logout icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </span>
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
