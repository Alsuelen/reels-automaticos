"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createBrowserSupabaseClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createBrowserSupabaseClient();

    const result =
      mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    setMessage(
      mode === "signup"
        ? "Cadastro criado. Se o Supabase pedir confirmacao, confira seu email."
        : "Login realizado com sucesso.",
    );
  }

  return (
    <main className="authPage">
      <section className="authPanel">
        <p className="eyebrow">Reels Automaticos</p>
        <h1>{mode === "signup" ? "Criar conta" : "Entrar"}</h1>
        <p className="authIntro">
          Esta conta sera usada para salvar clientes, nichos, redes sociais e
          reels gerados.
        </p>

        <form className="authForm" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </label>

          <label>
            Senha
            <input
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              minLength={6}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>

          <button className="primaryButton" disabled={loading} type="submit">
            {loading ? "Aguarde..." : mode === "signup" ? "Criar conta" : "Entrar"}
          </button>
        </form>

        {message ? <p className="authMessage">{message}</p> : null}

        <button
          className="linkButton"
          onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          type="button"
        >
          {mode === "signup" ? "Ja tenho conta" : "Quero criar conta"}
        </button>

        <Link className="secondaryButton" href="/">
          Voltar ao painel
        </Link>
      </section>
    </main>
  );
}
