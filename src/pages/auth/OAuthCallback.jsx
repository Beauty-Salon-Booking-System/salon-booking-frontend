
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { homeFor, setAuth } from "../../utils/auth";

// API Configuration
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8000/api"
).replace(/\/+$/, "");

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      navigate("/login?error=oauth_failed", {
        replace: true,
      });
      return;
    }

    let cancelled = false;

    const loadUser = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Unable to load authenticated user.");
        }

        const payload = await response.json();

        const user =
          payload?.data?.user ??
          payload?.data ??
          payload?.user;

        if (!user?.role) {
          throw new Error("Authenticated user has no role.");
        }

        if (cancelled) return;

        // Save authentication
        setAuth(token, user);

        // Redirect based on user role
        navigate(homeFor(user.role), {
          replace: true,
        });

      } catch (error) {
        console.error("OAuth Callback Error:", error);

        if (!cancelled) {
          navigate("/login?error=oauth_failed", {
            replace: true,
          });
        }
      }
    };

    loadUser();

    return () => {
      cancelled = true;
    };

  }, [token, navigate]);

  return (
    <main className="grid min-h-screen place-items-center bg-[#eceae5] px-4 font-sans text-[#242424]">

      <div className="rounded-xl border border-white/80 bg-white px-6 py-5 text-center shadow-sm">

        <p className="text-sm font-medium text-[#202124]">
          Signing you in...
        </p>

        <p className="mt-1 text-xs text-[#686762]">
          Please wait while we complete your authentication.
        </p>

      </div>

    </main>
  );
}
