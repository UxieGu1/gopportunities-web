import { useState } from "react";
import { useApp } from "../context";
import { DEMO_CANDIDATE, DEMO_COMPANY } from "../data";
import { Button, Input, PasswordInput } from "../ui";
import { GopportunitiesLogo, GopportunitiesAuthLogo } from "../logo";
import { ThemeToggle } from "../layout";

// ─── AuthShell ─────────────────────────────────────────────────────────────────

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-gray-50 dark:bg-slate-900 flex">
      {/* Left panel — branding (always indigo, theme-invariant) */}
      <div className="hidden lg:flex flex-col w-[440px] flex-shrink-0 bg-indigo-600 p-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white" />
          <div className="absolute -bottom-32 -right-16 w-80 h-80 rounded-full bg-white" />
        </div>
        <div className="relative z-10">
          <div className="mb-16">
            <GopportunitiesAuthLogo />
            <p className="mt-2 text-indigo-200 text-sm">Find opportunities. Connect with talent.</p>
          </div>
          <h2 className="text-3xl font-bold text-white leading-tight mb-4">The smarter way to hire and get hired.</h2>
          <p className="text-indigo-200 text-base leading-relaxed mb-12">
            Connect top talent with great companies. A modern platform built for the way people work today.
          </p>
          <div className="space-y-4">
            {[
              "Search thousands of curated job openings",
              "Manage your pipeline with a built-in ATS",
              "Track applications from applied to hired",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-3 h-3 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-indigo-100 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto relative z-10">
          <div className="flex items-start gap-3 p-4 bg-white/10 rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&auto=format"
              alt="Testimonial"
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />
            <div>
              <p className="text-white text-xs leading-relaxed italic">
                "Found my dream job in under a week. The application tracking made the whole process so much less
                stressful."
              </p>
              <p className="text-indigo-300 text-xs mt-1.5 font-medium">— Camille T., Software Engineer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative">
        {/* Theme toggle top-right */}
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-[400px]">
          <div className="lg:hidden mb-8">
            <GopportunitiesLogo />
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Find opportunities. Connect with talent.</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── LoginPage ─────────────────────────────────────────────────────────────────

export function LoginPage() {
  const { navigate, setUser, addToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    if (email === DEMO_CANDIDATE.email) {
      setUser(DEMO_CANDIDATE);
      navigate("candidate-dashboard");
      addToast({ type: "success", title: "Welcome back, Alex!" });
    } else if (email === DEMO_COMPANY.email) {
      setUser(DEMO_COMPANY);
      navigate("company-dashboard");
      addToast({ type: "success", title: "Welcome back, Priya!" });
    } else {
      setErrors({ email: "No account found with this email" });
    }
  };

  return (
    <AuthShell>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1.5">Sign in to your account</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Demo:{" "}
          <button
            onClick={() => setEmail(DEMO_CANDIDATE.email)}
            className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
          >
            {DEMO_CANDIDATE.email}
          </button>{" "}
          or{" "}
          <button
            onClick={() => setEmail(DEMO_COMPANY.email)}
            className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
          >
            {DEMO_COMPANY.email}
          </button>{" "}
          (any password)
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
        <div className="space-y-1">
          <PasswordInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="current-password"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate("forgot-password")}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
            >
              Forgot password?
            </button>
          </div>
        </div>
        <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
          Sign In
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Don't have an account?{" "}
        <button
          onClick={() => navigate("register")}
          className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
        >
          Create one
        </button>
      </p>
    </AuthShell>
  );
}

// ─── RegisterPage ──────────────────────────────────────────────────────────────

type AccountType = "candidate" | "company";

export function RegisterPage() {
  const { navigate, setUser, addToast } = useApp();
  const [accountType, setAccountType] = useState<AccountType>("candidate");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8) e.password = "Must be at least 8 characters";
    if (!form.confirm) e.confirm = "Please confirm your password";
    else if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    const newUser = { id: "new", name: form.name, email: form.email, type: accountType };
    setUser(newUser);
    if (accountType === "candidate") navigate("candidate-dashboard");
    else navigate("company-dashboard");
    addToast({ type: "success", title: "Account created!", message: "Welcome to Gopportunities." });
  };

  return (
    <AuthShell>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">Create your account</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Join thousands of candidates and companies already on the platform.
        </p>
      </div>

      {/* Account type selector */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {(["candidate", "company"] as AccountType[]).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setAccountType(type)}
            className={`p-4 rounded-xl border-2 text-left transition-all duration-150 ${
              accountType === type
                ? "border-indigo-600 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg mb-2 flex items-center justify-center ${
                accountType === type ? "bg-indigo-100 dark:bg-indigo-900/60" : "bg-gray-100 dark:bg-gray-700"
              }`}
            >
              {type === "candidate" ? (
                <svg
                  className={`w-4 h-4 ${accountType === type ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500 dark:text-gray-400"}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              ) : (
                <svg
                  className={`w-4 h-4 ${accountType === type ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500 dark:text-gray-400"}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              )}
            </div>
            <p
              className={`text-sm font-semibold capitalize ${accountType === type ? "text-indigo-700 dark:text-indigo-300" : "text-gray-700 dark:text-gray-300"}`}
            >
              {type}
            </p>
            <p
              className={`text-xs mt-0.5 ${accountType === type ? "text-indigo-500 dark:text-indigo-400" : "text-gray-400 dark:text-gray-500"}`}
            >
              {type === "candidate" ? "I am looking for opportunities" : "I am hiring talent"}
            </p>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          placeholder="Alex Rivera"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          error={errors.name}
          autoComplete="name"
        />
        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
        <PasswordInput
          label="Password"
          placeholder="Min. 8 characters"
          value={form.password}
          onChange={(e) => set("password", e.target.value)}
          error={errors.password}
          autoComplete="new-password"
        />
        <PasswordInput
          label="Confirm Password"
          placeholder="Repeat password"
          value={form.confirm}
          onChange={(e) => set("confirm", e.target.value)}
          error={errors.confirm}
          autoComplete="new-password"
        />
        <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
          Create Account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Already have an account?{" "}
        <button
          onClick={() => navigate("login")}
          className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
        >
          Sign in
        </button>
      </p>
    </AuthShell>
  );
}

// ─── ForgotPasswordPage ────────────────────────────────────────────────────────

export function ForgotPasswordPage() {
  const { navigate } = useApp();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Email is required");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <AuthShell>
      {sent ? (
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-900/40 flex items-center justify-center mx-auto mb-5">
            <svg
              className="w-8 h-8 text-green-600 dark:text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22 6 12 13 2 6" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Check your inbox</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            We sent a recovery link to <strong className="text-gray-700 dark:text-gray-300">{email}</strong>. It expires
            in 15 minutes.
          </p>
          <Button variant="outline" onClick={() => navigate("login")} fullWidth>
            Back to Sign In
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1.5">Forgot your password?</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and we will send you a link to reset it.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              error={error}
              autoComplete="email"
            />
            <Button type="submit" fullWidth loading={loading} size="lg">
              Send Recovery Link
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Remembered it?{" "}
            <button
              onClick={() => navigate("login")}
              className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              Back to Sign In
            </button>
          </p>
        </>
      )}
    </AuthShell>
  );
}
