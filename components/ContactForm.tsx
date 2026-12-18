"use client";
import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/actions";
import { initialState } from "@/lib/form";
import { SERVICE_OPTIONS } from "@/lib/content";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialState);
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const onPick = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      if (select.current) select.current.value = title;
    };
    window.addEventListener("prefill-service", onPick);
    return () => window.removeEventListener("prefill-service", onPick);
  }, []);

  const err = (k: keyof typeof state.errors) => state.errors[k];
  return (
    <form className="form" action={action} noValidate>
      <h3>Solicitar proposta</h3>
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label>Nome / Empresa
        <input name="nome" required autoComplete="organization" defaultValue={state.values.nome} aria-invalid={!!err("nome")} aria-describedby="e-nome" />
        <span id="e-nome" className="err">{err("nome")}</span>
      </label>
      <label>E-mail
        <input name="email" type="email" inputMode="email" required autoComplete="email" spellCheck={false} defaultValue={state.values.email} aria-invalid={!!err("email")} aria-describedby="e-email" />
        <span id="e-email" className="err">{err("email")}</span>
      </label>
      <label>Serviço
        <select name="servico" ref={select} required defaultValue={state.values.servico} aria-invalid={!!err("servico")} aria-describedby="e-servico">
          <option value="">Seleccione um serviço</option>
          {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
        <span id="e-servico" className="err">{err("servico")}</span>
      </label>
      <label>Mensagem
        <textarea name="mensagem" required autoComplete="off" defaultValue={state.values.mensagem} aria-invalid={!!err("mensagem")} aria-describedby="e-mensagem" />
        <span id="e-mensagem" className="err">{err("mensagem")}</span>
      </label>
      <button className="btn" type="submit" disabled={pending}>{pending ? "A enviar…" : "Enviar pedido"}</button>
      <p role="status" aria-live="polite" className={state.ok ? "ok" : "err"}>{state.message}</p>
    </form>
  );
}
