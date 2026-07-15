"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  Property,
  PropertyInput,
  PropertyType,
} from "@/domain/entities/property";
import { formatPrice } from "@/presentation/formatters/property-format";
import { Logo } from "../Logo";

const emptyForm: PropertyInput = {
  title: "",
  description: "",
  price: 0,
  type: "venda",
  bedrooms: 1,
  bathrooms: 1,
  area: 0,
  location: "",
  imageUrl: "",
  gallery: [],
  featured: false,
};

type Props = {
  initialAuthenticated: boolean;
  initialProperties: Property[];
};

export function AdminPanel({ initialAuthenticated, initialProperties }: Props) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [properties, setProperties] = useState(initialProperties);
  const [form, setForm] = useState<PropertyInput>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authenticated) return;
    void refresh();
  }, [authenticated]);

  async function refresh() {
    const res = await fetch("/api/properties");
    if (res.ok) {
      setProperties(await res.json());
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError("");
    setBusy(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setAuthError("Senha incorreta.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function startEdit(property: Property) {
    setEditingId(property.id);
    setForm({
      title: property.title,
      description: property.description,
      price: property.price,
      type: property.type,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.area,
      location: property.location,
      imageUrl: property.imageUrl,
      gallery: property.gallery ?? [],
      featured: property.featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const url = editingId ? `/api/properties/${editingId}` : "/api/properties";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMessage(data.error || "Não foi possível salvar.");
        return;
      }
      setMessage(editingId ? "Imóvel atualizado." : "Imóvel publicado.");
      resetForm();
      await refresh();
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remover este imóvel do site?")) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      if (!res.ok) {
        setMessage("Falha ao remover.");
        return;
      }
      if (editingId === id) resetForm();
      await refresh();
      setMessage("Imóvel removido.");
    } finally {
      setBusy(false);
    }
  }

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setBusy(true);
    setMessage("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage(data.error || "Falha no upload da imagem.");
        return;
      }
      updateField("imageUrl", data.url as string);
      setMessage("Foto de capa enviada.");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  async function handleGalleryUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setBusy(true);
    setMessage("");
    try {
      const uploaded: string[] = [];
      for (const file of files) {
        const body = new FormData();
        body.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setMessage(data.error || "Falha no upload de uma das fotos.");
          return;
        }
        uploaded.push(data.url as string);
      }
      setForm((prev) => ({
        ...prev,
        gallery: [...prev.gallery, ...uploaded],
      }));
      setMessage(
        uploaded.length === 1
          ? "1 foto adicionada à galeria."
          : `${uploaded.length} fotos adicionadas à galeria.`,
      );
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  function removeGalleryImage(url: string) {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item !== url),
    }));
  }

  function updateField<K extends keyof PropertyInput>(key: K, value: PropertyInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist px-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md border border-line bg-paper p-8 shadow-sm"
        >
          <Logo className="h-7 w-auto" />
          <h1 className="mt-6 font-display text-3xl text-ink">Área administrativa</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Entre para publicar, editar ou remover imóveis do site.
          </p>
          <label className="mt-8 block text-xs uppercase tracking-[0.14em] text-brass">
            Senha
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border border-line bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-accent"
              autoComplete="current-password"
              required
            />
          </label>
          {authError && <p className="mt-3 text-sm text-red-700">{authError}</p>}
          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full bg-ink px-4 py-3 text-sm font-medium tracking-wide text-white transition hover:bg-ink-soft disabled:opacity-60"
          >
            {busy ? "Entrando…" : "Entrar"}
          </button>
          <p className="mt-4 text-center text-xs text-ink-soft">
            Senha padrão: <code className="text-ink">atlas2026</code>
          </p>
          <a href="/" className="mt-6 block text-center text-sm text-accent hover:underline">
            Voltar ao site
          </a>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-4">
            <Logo className="h-6 w-auto" />
            <span className="text-sm text-ink-soft">Admin</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="/" className="text-ink-soft hover:text-ink">
              Ver site
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="text-ink-soft hover:text-ink"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[1fr_1.1fr] md:px-8">
        <section className="border border-line bg-paper p-6 md:p-8">
          <h2 className="font-display text-2xl text-ink">
            {editingId ? "Editar imóvel" : "Novo imóvel"}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Os dados aparecem na seção de imóveis da landing page.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <Field label="Título">
              <input
                required
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="Descrição">
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                className={`${inputClass} resize-y`}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Tipo">
                <select
                  value={form.type}
                  onChange={(e) => updateField("type", e.target.value as PropertyType)}
                  className={inputClass}
                >
                  <option value="venda">Venda</option>
                  <option value="aluguel">Aluguel</option>
                </select>
              </Field>
              <Field label="Preço (R$)">
                <input
                  required
                  type="number"
                  min={0}
                  value={form.price || ""}
                  onChange={(e) => updateField("price", Number(e.target.value))}
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Dormitórios">
                <input
                  type="number"
                  min={0}
                  value={form.bedrooms}
                  onChange={(e) => updateField("bedrooms", Number(e.target.value))}
                  className={inputClass}
                />
              </Field>
              <Field label="Banheiros">
                <input
                  type="number"
                  min={0}
                  value={form.bathrooms}
                  onChange={(e) => updateField("bathrooms", Number(e.target.value))}
                  className={inputClass}
                />
              </Field>
              <Field label="Área (m²)">
                <input
                  type="number"
                  min={0}
                  value={form.area || ""}
                  onChange={(e) => updateField("area", Number(e.target.value))}
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Localização">
              <input
                required
                value={form.location}
                onChange={(e) => updateField("location", e.target.value)}
                className={inputClass}
                placeholder="Bairro, Cidade"
              />
            </Field>

            <Field label="Foto de capa">
              <div className="mt-1.5 space-y-3">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageUpload}
                  disabled={busy}
                  className="block w-full text-sm text-ink-soft file:mr-3 file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-ink-soft"
                />
                <input
                  required
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => updateField("imageUrl", e.target.value)}
                  className={inputClass}
                  placeholder="https://… ou /uploads/…"
                />
                {form.imageUrl && (
                  <div className="relative h-40 w-full overflow-hidden border border-line bg-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={form.imageUrl}
                      alt="Pré-visualização da capa"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </Field>

            <Field label="Fotos dos cômodos (galeria)">
              <div className="mt-1.5 space-y-3">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  onChange={handleGalleryUpload}
                  disabled={busy}
                  className="block w-full text-sm text-ink-soft file:mr-3 file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-ink-soft"
                />
                <p className="text-xs text-ink-soft">
                  Envie várias fotos de uma vez (sala, quartos, cozinha, banheiro…).
                </p>
                {form.gallery.length > 0 && (
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {form.gallery.map((url) => (
                      <li key={url} className="relative border border-line bg-mist">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt=""
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(url)}
                          className="absolute right-1 top-1 bg-ink/85 px-2 py-0.5 text-[11px] text-white hover:bg-ink"
                        >
                          Remover
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Field>

            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => updateField("featured", e.target.checked)}
              />
              Destacar no portfólio
            </label>

            {message && <p className="text-sm text-accent">{message}</p>}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                disabled={busy}
                className="bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-soft disabled:opacity-60"
              >
                {busy ? "Salvando…" : editingId ? "Salvar alterações" : "Publicar imóvel"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-line px-5 py-2.5 text-sm text-ink-soft hover:text-ink"
                >
                  Cancelar edição
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Imóveis no site ({properties.length})</h2>
          <ul className="mt-6 space-y-4">
            {properties.map((property) => (
              <li
                key={property.id}
                className="flex gap-4 border border-line bg-paper p-4"
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={property.imageUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{property.title}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-wider text-brass">
                    {property.type === "venda" ? "Venda" : "Aluguel"} · {property.location}
                  </p>
                  <p className="mt-1 text-sm text-accent">
                    {formatPrice(property.price, property.type)}
                  </p>
                  <div className="mt-3 flex gap-3 text-sm">
                    <button
                      type="button"
                      onClick={() => startEdit(property)}
                      className="text-ink hover:underline"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(property.id)}
                      className="text-red-700 hover:underline"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

const inputClass =
  "mt-1.5 w-full border border-line bg-white px-3 py-2.5 text-[0.95rem] text-ink outline-none focus:border-accent";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-xs uppercase tracking-[0.14em] text-brass">
      {label}
      {children}
    </label>
  );
}
