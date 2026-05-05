import { useNavigate } from "react-router";
import { useAuth } from "../Hooks/UseAuth";
import { useState } from "react";

const Register = () => {
  const navigate = useNavigate();
  const { handleRegister } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    const payLoad = {
      email,
      password,
      username,
    };
    await handleRegister(payLoad);

    setEmail("");
    setPassword("");
    setUsername("");
    console.log("helllo");
    navigate("/");
  }
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(6,182,212,0.16),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.18),_transparent_32%),linear-gradient(to_bottom_right,_#020617,_#111827,_#0f172a)]" />
      <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
      <div className="absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl animate-pulse" />
      <div className="absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-3xl animate-pulse" />
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:38px_38px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_25px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:grid-cols-2">
          <div className="order-2 flex items-center justify-center p-4 sm:p-8 lg:order-1 lg:p-10">
            <div className="w-full max-w-md">
              <div className="mb-6 text-center lg:hidden">
                <h2 className="text-3xl font-semibold bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Create Account
                </h2>
                <p className="mt-2 text-sm text-white/55">
                  Join with a premium experience
                </p>
              </div>

              <div className="relative rounded-[30px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-2xl sm:p-7">
                <div className="absolute inset-0 rounded-[30px] bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />

                <div className="relative">
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold sm:text-3xl">
                      Create Account
                    </h2>
                    <p className="mt-2 text-sm text-white/55">
                      Start with your basic details and get going
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm text-white/70">
                        Username
                      </label>
                      <input
                        value={username}
                        onInput={(e) => {
                          setUsername(e.target.value);
                        }}
                        type="text"
                        placeholder="Enter your username"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition duration-300 focus:border-cyan-400/60 focus:bg-white/10"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-white/70">
                        Email address
                      </label>
                      <input
                        value={email}
                        onInput={(e) => {
                          setEmail(e.target.value);
                        }}
                        type="email"
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition duration-300 focus:border-violet-400/60 focus:bg-white/10"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-white/70">
                        Password
                      </label>
                      <input
                        value={password}
                        onInput={(e) => {
                          setPassword(e.target.value);
                        }}
                        type="password"
                        placeholder="Create your password"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition duration-300 focus:border-fuchsia-400/60 focus:bg-white/10"
                      />
                    </div>

                    <label className="flex items-start gap-3 pt-1 text-sm text-white/55">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 rounded border border-white/20 bg-transparent accent-violet-500"
                      />
                      <span>
                        I agree to the{" "}
                        <button
                          type="button"
                          className="text-violet-300 hover:text-cyan-300"
                        >
                          Terms
                        </button>{" "}
                        and{" "}
                        <button
                          type="button"
                          className="text-violet-300 hover:text-cyan-300"
                        >
                          Privacy Policy
                        </button>
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 p-[1px] transition duration-300 hover:scale-[1.01]"
                    >
                      <span className="block rounded-2xl bg-[#0b1120] px-4 py-3.5 font-medium">
                        <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                          Create Account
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
                    Already have an account?
                    <button className="ml-2 font-medium text-violet-300 transition hover:text-cyan-300">
                      Sign in
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 hidden border-l border-white/10 lg:order-2 lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/70">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                Create your access identity
              </span>

              <h1 className="mt-8 text-4xl font-semibold leading-tight xl:text-5xl">
                Build your account with
                <span className="block bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  a futuristic signup flow
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
                A refined registration interface crafted for clarity, elegance,
                trust and an impressive first impression across devices.
              </p>
            </div>

            <div className="relative mt-10 rounded-[28px] p-[1px] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(6,182,212,0.95),rgba(139,92,246,0.9),rgba(217,70,239,0.95),rgba(6,182,212,0.95))]">
              <div className="rounded-[28px] bg-[#0b1120]/90 p-6">
                <h3 className="text-lg font-medium">
                  Everything feels premium
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Onboarding</p>
                    <h4 className="mt-1 font-medium">Simple & Elegant</h4>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Visual Identity</p>
                    <h4 className="mt-1 font-medium">Glow + Conic Border</h4>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/45">Responsiveness</p>
                    <h4 className="mt-1 font-medium">Mobile to Desktop</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
