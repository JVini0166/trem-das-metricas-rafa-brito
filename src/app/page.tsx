"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import SidebarLink from "./components/SidebarLink";

export default function Home() {
  const brand = "#d7312c"; // primary
  const actionBlue = "#d7312c"; // use primary for actions to match reference style

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  const onLogin = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (!res.ok) {
        throw new Error("Falha no login");
      }
      setIsAuth(true);
      window.location.href = "/dashboard";
    } catch (e) {
      console.warn("Login failed", e);
    } finally {
      setLoading(false);
    }
  };

  const onForgotSubmit = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      setForgotOpen(false);
    } catch (e) {
      console.warn("Forgot password failed", e);
    }
  };

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = await res.json();
        setIsAuth(Boolean(data?.authenticated));
      } catch {
        setIsAuth(false);
      }
    };
    check();
  }, []);

  useEffect(() => {
    if (isAuth) {
      window.location.href = "/dashboard";
    }
  }, [isAuth]);

  if (isAuth) {
    return null;
  }

  return (
    <div
      className="min-h-screen w-full flex items-stretch justify-center"
      style={{ backgroundColor: brand }}
    >
      {/* Decorative shapes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-12 -right-20 rounded-full"
          style={{ width: 260, height: 260, backgroundColor: "rgba(255,255,255,0.08)" }}
        />
        <div
          className="absolute top-16 -left-8 rounded-full"
          style={{ width: 120, height: 120, backgroundColor: "rgba(255,255,255,0.12)" }}
        />
      </div>

      <div className="relative z-10 mx-auto mt-[12vh] mb-8 w-full max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">
          {/* Left panel */}
          <div
            className="relative hidden md:flex flex-col items-center justify-center p-10"
            style={{ backgroundColor: brand }}
          >
            <Image
              src="/logo.png"
              alt="Gestão Conecta AI"
              width={260}
              height={260}
              className="drop-shadow-[0_6px_18px_rgba(0,0,0,0.25)]"
              priority
            />
            <h1 className="mt-4 text-white text-2xl font-bold text-center">
            </h1>
            <p className="mt-2 text-[#ffe6e2] text-sm text-center max-w-xs">
              Bem-vindo! Faça login para continuar sua jornada.
            </p>
          </div>

          {/* Right panel (form) */}
          <div className="bg-white p-6 sm:p-10">
            <div className="md:hidden flex flex-col items-center mb-4">
              <Image src="/logo.png" alt="Logo" width={120} height={120} priority />
              <h2 className="mt-2 text-[#0F1E42] text-xl font-bold">Gestão Conecta AI</h2>
              <p className="text-[#5A6B95] text-sm">Bem-vindo! Faça login para continuar</p>
            </div>

            <form
              className="space-y-4"
              onSubmit={e => {
                e.preventDefault();
                onLogin();
              }}
            >
              {/* Email */}
              <div className="space-y-1">
                <label htmlFor="email" className="block text-sm font-medium text-[#0F1E42]">
                  E-mail
                </label>
                <div className="h-12 flex items-center gap-3 rounded-xl border border-[#ffd0c9] bg-[#fff3f1] px-3 focus-within:ring-2 focus-within:ring-offset-0" style={{ boxShadow: "inset 0 0 0 0 rgba(0,0,0,0)", outline: "none" }}>
                  {/* email icon */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" stroke={brand} strokeWidth="1.6"/>
                    <path d="m22 8-10 6L2 8" stroke={brand} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <input
                    id="email"
                    type="email"
                    className="flex-1 h-full bg-transparent outline-none text-[16px] text-[#0F1E42] placeholder-[#b06b61]"
                    placeholder="E-mail"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label htmlFor="password" className="block text-sm font-medium text-[#0F1E42]">
                  Senha
                </label>
                <div className="h-12 flex items-center gap-3 rounded-xl border border-[#ffd0c9] bg-[#fff3f1] px-3">
                  {/* lock icon */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="10" width="16" height="10" rx="2" stroke={brand} strokeWidth="1.6"/>
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={brand} strokeWidth="1.6" strokeLinecap="round"/>
                  </svg>
                  <input
                    id="password"
                    type={secure ? "password" : "text"}
                    className="flex-1 h-full bg-transparent outline-none text-[16px] text-[#0F1E42] placeholder-[#b06b61]"
                    placeholder="Senha"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setSecure(s => !s)}
                    className="p-1 rounded hover:bg-[#fde3de] cursor-pointer"
                    aria-label={secure ? "Mostrar senha" : "Ocultar senha"}
                  >
                    {secure ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke={brand} strokeWidth="1.6"/>
                        <circle cx="12" cy="12" r="3" stroke={brand} strokeWidth="1.6"/>
                      </svg>
                    ) : (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.77 18.77 0 0 1 5.06-5.94M9.9 4.24A10.9 10.9 0 0 1 12 4c6.5 0 10 7 10 7a18.9 18.9 0 0 1-3.22 4.15M1 1l22 22" stroke={brand} strokeWidth="1.6" strokeLinecap="round"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-sm font-semibold cursor-pointer"
                  style={{ color: brand }}
                >
                  Esqueci minha senha
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="relative w-full h-12 rounded-2xl text-white font-bold border-2 border-white shadow-md hover:shadow-lg transition active:translate-y-[1px] cursor-pointer"
                style={{ backgroundColor: actionBlue }}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Entrando...
                  </span>
                ) : (
                  "Entrar"
                )}
              </button>

              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(215,49,44,0.28)" }} />
                <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#5A6B95" }}>ou</span>
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(215,49,44,0.28)" }} />
              </div>

              <button
                type="button"
                className="w-full h-12 rounded-xl border border-[#ffd0c9] bg-[#fff3f1] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-[#ffeae6] cursor-pointer"
                style={{ color: brand }}
                onClick={() => {}}
              >
                {/* account plus icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="3.5" stroke={brand} strokeWidth="1.6"/>
                  <path d="M4 20a8 8 0 0 1 16 0" stroke={brand} strokeWidth="1.6" strokeLinecap="round"/>
                  <path d="M19 6v4M21 8h-4" stroke={brand} strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
                Criar conta
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Forgot password modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setForgotOpen(false)} />
          <div className="absolute left-1/2 -translate-x-1/2 top-[12vh] w-full max-w-md mx-4 rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[#0F1E42]">Recuperar senha</h3>
                <p className="text-sm text-[#5A6B95] mt-1">
                  Informe seu e-mail para enviarmos o link de redefinição.
                </p>
              </div>
              <button
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Fechar"
                onClick={() => setForgotOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="#334155" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div className="mt-4">
              <label htmlFor="forgot-email" className="block text-sm font-medium text-[#0F1E42]">
                E-mail
              </label>
              <input
                id="forgot-email"
                type="email"
                className="mt-1 w-full h-11 rounded-lg border border-[#ffd0c9] bg-[#fff3f1] px-3 text-[16px] text-[#0F1E42] placeholder-[#b06b61] outline-none"
                placeholder="seu@email.com"
                value={forgotEmail}
                onChange={e => setForgotEmail(e.target.value)}
              />
            </div>

            <div className="mt-6 flex gap-3 justify-end">
              <button
                type="button"
                className="h-10 rounded-lg px-4 font-semibold cursor-pointer"
                onClick={() => setForgotOpen(false)}
                style={{ color: brand }}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="h-10 rounded-lg px-4 text-white font-semibold shadow hover:shadow-md cursor-pointer"
                style={{ backgroundColor: actionBlue }}
                onClick={onForgotSubmit}
              >
                Enviar link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
