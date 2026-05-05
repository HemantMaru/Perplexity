import { useState } from "react";
import { useAuth } from "../Hooks/UseAuth";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";

const Login = () => {
  const user = useSelector((state) => state.auth.user);
  const loading = useSelector((state) => state.auth.loading);
  const navigate = useNavigate();
  const { handleLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const payLoad = {
      email,
      password,
    };
    await handleLogin(payLoad);

    setEmail("");
    setPassword("");
    console.log("helllo");
    navigate("/");
  }

  if (!loading && user) {
    navigate("/");
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(217,70,239,0.16),_transparent_30%),linear-gradient(to_bottom_right,_#020617,_#0f172a,_#111827)]" />
      <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl animate-pulse" />
      <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl animate-pulse" />
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:38px_38px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_25px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:grid-cols-2">
          <div className="hidden lg:flex flex-col justify-between border-r border-white/10 p-10 xl:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/70">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Secure access portal
              </span>

              <h1 className="mt-8 text-4xl font-semibold leading-tight xl:text-5xl">
                Welcome back to your
                <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  intelligent workspace
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
                A modern login interface with premium gradients, soft glass
                layers, subtle glow effects and a crisp product-first
                experience.
              </p>
            </div>

            <div className="relative mt-10 rounded-[28px] p-[1px] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(139,92,246,0.95),rgba(6,182,212,0.85),rgba(217,70,239,0.95),rgba(139,92,246,0.95))]">
              <div className="rounded-[28px] bg-[#0b1120]/90 p-6">
                <h3 className="text-lg font-medium">
                  Built for smooth sign in
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Design</p>
                    <h4 className="mt-1 font-medium">Glassmorphism</h4>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Visual</p>
                    <h4 className="mt-1 font-medium">Gradient Glow</h4>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Layout</p>
                    <h4 className="mt-1 font-medium">Fully Responsive</h4>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Feel</p>
                    <h4 className="mt-1 font-medium">Clean UX</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center p-4 sm:p-8 lg:p-10">
            <div className="w-full max-w-md">
              <div className="mb-6 text-center lg:hidden">
                <h2 className="text-3xl font-semibold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  Welcome Back
                </h2>
                <p className="mt-2 text-sm text-white/55">
                  Login to continue your journey
                </p>
              </div>

              <div className="relative rounded-[30px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-2xl sm:p-7">
                <div className="absolute inset-0 rounded-[30px] bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />

                <div className="relative">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold sm:text-3xl">
                      Sign In
                    </h2>
                    <p className="mt-2 text-sm text-white/55">
                      Access your account with your credentials
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm text-white/70">
                        Email address
                      </label>
                      <input
                        onInput={(e) => {
                          setEmail(e.target.value);
                        }}
                        type="email"
                        value={email}
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition duration-300 focus:border-violet-400/60 focus:bg-white/10"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-white/70">
                        Password
                      </label>
                      <input
                        onInput={(e) => {
                          setPassword(e.target.value);
                        }}
                        type="password"
                        value={password}
                        placeholder="Enter your password"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition duration-300 focus:border-fuchsia-400/60 focus:bg-white/10"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1 text-sm">
                      <label className="flex items-center gap-2 text-white/55">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border border-white/20 bg-transparent accent-violet-500"
                        />
                        Remember me
                      </label>

                      <button
                        type="button"
                        className="text-violet-300 transition hover:text-cyan-300"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 p-[1px] transition duration-300 hover:scale-[1.01]"
                    >
                      <span className="block rounded-2xl bg-[#0b1120] px-4 py-3.5 font-medium">
                        <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                          Continue
                        </span>
                      </span>
                    </button>
                  </form>

                  <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/10" />
                    <span className="text-xs uppercase tracking-[0.2em] text-white/35">
                      or
                    </span>
                    <div className="h-px flex-1 bg-white/10" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75 transition duration-300 hover:bg-white/10 hover:text-white">
                      Google
                    </button>
                    <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75 transition duration-300 hover:bg-white/10 hover:text-white">
                      GitHub
                    </button>
                  </div>

                  <p className="mt-6 text-center text-sm text-white/45">
                    New here?
                    <button className="ml-2 font-medium text-violet-300 transition hover:text-cyan-300">
                      Create account
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
