"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle"; // Using the same toggle across the app

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Faz a requisição para a sua rota de login existente
      const res = await fetch("/api/routes/auth/login", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        // Salva o token em um Cookie com segurança (válido por 1 dia)
        document.cookie = `token=${data.token}; path=/; max-age=86400; SameSite=Lax`;

        // Salvar os dados do usuário no localStorage (Recomendado para objetos complexos)
        localStorage.setItem("user", JSON.stringify(data.analyst));

        // Redireciona para a página de analistas e recarrega os layouts do servidor
        router.push("/dashboard/analysts"); 
        router.refresh();
      } else {
        setError(data.error || "Falha no login. Verifique suas credenciais.");
      }
    } catch (err: any) {
      setError("Erro interno ao tentar fazer login.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-secondary transition-colors relative">
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
        <ThemeToggle />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-12 h-12 bg-brand-solid rounded-xl flex items-center justify-center shadow-xs">
          <Building2 className="w-6 h-6 text-primary_on-brand" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-primary">
          Log in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-tertiary">
          Welcome back! Please enter your details.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-primary py-8 px-4 shadow-sm sm:rounded-xl sm:px-10 border border-secondary transition-colors">
          <form className="space-y-6" onSubmit={handleLogin}>
            
            {error && (
               <div className="p-3 bg-error-secondary border border-error_subtle rounded-md">
                 <p className="text-sm font-medium text-error-primary">{error}</p>
               </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-secondary"
              >
                Email
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  disabled={loading}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full appearance-none rounded-md border border-primary bg-primary px-3 py-2 text-primary placeholder-placeholder shadow-sm focus:border-brand-solid focus:outline-none focus:ring-brand-solid sm:text-sm transition-colors"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-secondary"
              >
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  disabled={loading}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full appearance-none rounded-md border border-primary bg-primary px-3 py-2 text-primary placeholder-placeholder shadow-sm focus:border-brand-solid focus:outline-none focus:ring-brand-solid sm:text-sm transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-primary bg-primary text-brand-solid focus:ring-brand-solid"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-secondary"
                >
                  Remember for 30 days
                </label>
              </div>

              <div className="text-sm">
                <a
                  href="#"
                  className="font-medium text-brand-secondary hover:text-brand-secondary_hover transition-colors"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center rounded-md border border-transparent bg-brand-solid py-2 px-4 text-sm font-medium text-primary_on-brand shadow-sm hover:bg-brand-solid_hover focus:outline-none focus:ring-2 focus:ring-brand-solid focus:ring-offset-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Entrando..." : "Sign in"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
