import { useState } from "react";
import useAuth from "@/utils/useAuth";
import { ShoppingBag } from "lucide-react";

export default function SignInPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { signInWithCredentials } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    // Dummy credentials for admin access
    if (email === "admin@example.com" && password === "admin123") {
      setLoading(false);
      setError(null);
      window.location.href = "/admin?dummyAdmin=true"; // Redirect to admin page with dummy flag
      return;
    }

    try {
      await signInWithCredentials({
        email,
        password,
        callbackUrl: "/",
        redirect: true,
      });
    } catch (err) {
      const errorMessages = {
        CredentialsSignin: "Invalid email or password. Please try again.",
        AccessDenied: "Access denied. Please check your credentials.",
      };

      setError(
        errorMessages[err.message] || "Something went wrong. Please try again.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
            style={{
              background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
              boxShadow: "0 4px 16px rgba(255, 215, 0, 0.3)",
            }}
          >
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 
            className="text-2xl font-bold text-black dark:text-white mb-2"
            style={{
              fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            Welcome Back to Zee Sparkles
          </h1>
          <p className="text-[#7B7B7B] dark:text-[#A0A0A0]">Sign in to access your account</p>
        </div>

        {/* Sign In Form */}
        <form
          onSubmit={onSubmit}
          className="bg-white dark:bg-[#1E1E1E] border border-[#F1F1F4] dark:border-[#333333] rounded-2xl p-8 shadow-lg"
        >
          <div className="space-y-6">
            <div className="space-y-2">
              <label 
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-[#E9E9E9] dark:border-[#333333] rounded-xl bg-white dark:bg-[#2A2A2A] text-black dark:text-white placeholder-[#7B7B7B] focus:outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-200"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              />
            </div>

            <div className="space-y-2">
              <label 
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-[#E9E9E9] dark:border-[#333333] rounded-xl bg-white dark:bg-[#2A2A2A] text-black dark:text-white placeholder-[#7B7B7B] focus:outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20 transition-all duration-200"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              />
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300 ease-out transform hover:scale-105 hover:shadow-[0_4px_16px_rgba(255,215,0,0.4)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                boxShadow: "0 2px 8px rgba(255, 215, 0, 0.3)",
              }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </div>
        </form>

        {/* Back to Store */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700] text-sm transition-colors"
          >
            ← Back to Store
          </a>
        </div>
      </div>
    </div>
  );
}
