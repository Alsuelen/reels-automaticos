"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { createBrowserSupabaseClient } from "@/lib/supabase";

type Client = {
  id: string;
  company_name: string;
  niche: string;
  city: string | null;
  whatsapp: string | null;
  tone: string | null;
};

type InstagramAccount = {
  client_id: string;
  status: string | null;
};

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [instagramAccounts, setInstagramAccounts] = useState<InstagramAccount[]>([]);
  const [companyName, setCompanyName] = useState("Clinica Sorriso Claro");
  const [niche, setNiche] = useState("Dentista");
  const [city, setCity] = useState("Sao Paulo");
  const [whatsapp, setWhatsapp] = useState("(11) 99999-9999");
  const [tone, setTone] = useState("Profissional e acolhedor");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadClients();
  }, []);

  async function loadClients() {
    const supabase = createBrowserSupabaseClient();
    const { data, error } = await supabase
      .from("clients")
      .select("id, company_name, niche, city, whatsapp, tone")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(`Erro ao carregar clientes: ${error.message}`);
      return;
    }

    setClients(data ?? []);

    const { data: accounts } = await supabase
      .from("instagram_accounts")
      .select("client_id, status");

    setInstagramAccounts(accounts ?? []);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createBrowserSupabaseClient();
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      setLoading(false);
      setMessage("Entre na sua conta antes de cadastrar clientes.");
      return;
    }

    const { error } = await supabase.from("clients").insert({
      user_id: userData.user.id,
      company_name: companyName,
      niche,
      city,
      whatsapp,
      tone,
    });

    setLoading(false);

    if (error) {
      setMessage(`Erro ao salvar cliente: ${error.message}`);
      return;
    }

    setMessage("Cliente salvo com sucesso.");
    await loadClients();
  }

  return (
    <main className="clientsPage">
      <section className="clientsHeader">
        <div>
          <p className="eyebrow">Supabase</p>
          <h1>Clientes</h1>
          <p>Cadastre os clientes que vao receber reels automaticos.</p>
        </div>
        <Link className="secondaryButton" href="/">
          Voltar ao painel
        </Link>
      </section>

      <section className="workspace">
        <form className="panel formPanel" onSubmit={handleSubmit}>
          <div className="sectionHeading">
            <p className="eyebrow">Novo cliente</p>
            <h2>Perfil de marca</h2>
          </div>

          <label>
            Nome da empresa
            <input value={companyName} onChange={(event) => setCompanyName(event.target.value)} />
          </label>

          <label>
            Nicho
            <input value={niche} onChange={(event) => setNiche(event.target.value)} />
          </label>

          <label>
            Cidade
            <input value={city} onChange={(event) => setCity(event.target.value)} />
          </label>

          <label>
            WhatsApp
            <input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} />
          </label>

          <label>
            Tom de comunicacao
            <select value={tone} onChange={(event) => setTone(event.target.value)}>
              <option>Profissional e acolhedor</option>
              <option>Direto e comercial</option>
              <option>Educativo</option>
              <option>Descontraido</option>
            </select>
          </label>

          <button className="primaryButton" disabled={loading} type="submit">
            {loading ? "Salvando..." : "Salvar cliente"}
          </button>

          {message ? <p className="authMessage">{message}</p> : null}
        </form>

        <section className="panel">
          <div className="sectionHeading">
            <p className="eyebrow">Lista</p>
            <h2>Clientes cadastrados</h2>
          </div>

          <div className="clientList">
            {clients.length === 0 ? (
              <p className="emptyState">Nenhum cliente salvo ainda.</p>
            ) : (
              clients.map((client) => (
                <article className="clientItem" key={client.id}>
                  <strong>{client.company_name}</strong>
                  <span>{client.niche}</span>
                  <small>
                    {client.city || "Cidade nao informada"} - {client.tone}
                  </small>
                  <a className="secondaryButton" href={`/api/auth/instagram/start?client_id=${client.id}`}>
                    {instagramAccounts.some(
                      (account) => account.client_id === client.id && account.status === "connected",
                    )
                      ? "Instagram conectado"
                      : "Conectar Instagram"}
                  </a>
                </article>
              ))
            )}
          </div>
        </section>
      </section>
    </main>
  );
}
