import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import API_BASE_URL from "../api";

const RequireAuth = ({ children }) => {
  const [status, setStatus] = useState("checking");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    const minimumScreenTime = new Promise((resolve) => {
      window.setTimeout(resolve, 1000);
    });
    const sessionCheck = axios
      .get(`${API_BASE_URL}/api/auth/session`, { withCredentials: true })
      .then((response) => response.data.authenticated)
      .catch((error) => {
        if (error.response?.status === 401) return false;
        throw error;
      });

    Promise.allSettled([
      sessionCheck,
      minimumScreenTime,
    ])
      .then(([sessionResult]) => {
        if (!active) return;
        if (sessionResult.status === "rejected") {
          setStatus("error");
          return;
        }
        setStatus(sessionResult.value ? "authenticated" : "unauthenticated");
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  if (status === "checking") {
    return (
      <main className="grid min-h-dvh place-items-center bg-background text-ink">
        <div className="grid justify-items-center gap-4">
          <span
            aria-hidden="true"
            className="size-9 animate-spin rounded-full border-4 border-line border-t-red-500"
          />
          <p role="status">Checking your session...</p>
        </div>
      </main>
    );
  }

  if (status === "unauthenticated") {
    return <Navigate to="/user/login" replace />;
  }

  if (status === "error") {
    return (
      <main className="grid min-h-dvh place-items-center bg-background px-6 text-center text-ink">
        <div className="grid justify-items-center gap-4">
          <p role="alert">Could not connect to the service. Please try again.</p>
          <button
            className="rounded-control border border-line px-4 py-2"
            onClick={() => {
              setStatus("checking");
              setRetryCount((count) => count + 1);
            }}
            type="button"
          >
            Retry
          </button>
        </div>
      </main>
    );
  }

  return children;
};

export default RequireAuth;
