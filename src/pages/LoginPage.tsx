import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, currentUser, loading } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && currentUser) {
    return <Navigate to="/chat" replace />;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(username, email);
      navigate("/chat");
    } catch {
      setError("Could not login. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <section className="w-full max-w-md space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-black/40">
        <div>
          <h1 className="text-2xl font-bold text-white">Pulse Chat</h1>
          <p className="mt-1 text-sm text-slate-400">Join the real-time messaging workspace.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Username</label>
            <input
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white outline-none ring-violet-500 placeholder:text-slate-600 focus:ring-2"
              placeholder="Alex"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white outline-none ring-violet-500 placeholder:text-slate-600 focus:ring-2"
              placeholder="alex@example.com"
            />
          </div>

          {error ? <p className="text-xs text-red-400">{error}</p> : null}

          <button
            disabled={submitting}
            className="h-11 w-full rounded-lg bg-violet-600 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-violet-800"
          >
            {submitting ? "Connecting..." : "Enter Chat"}
          </button>
        </form>
      </section>
    </main>
  );
}
