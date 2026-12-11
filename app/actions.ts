"use server";
import { SERVICE_OPTIONS, SITE } from "@/lib/content";

type Field = "nome" | "email" | "servico" | "mensagem";
export interface FormState {
  ok: boolean;
  message: string;
  errors: Partial<Record<Field, string>>;
  values: Record<Field, string>;
}
export const initialState: FormState = { ok: false, message: "", errors: {}, values: { nome: "", email: "", servico: "", mensagem: "" } };

const text = (d: FormData, k: string) => String(d.get(k) ?? "").trim();

export async function submitContact(_prev: FormState, data: FormData): Promise<FormState> {
  const values = { nome: text(data, "nome"), email: text(data, "email"), servico: text(data, "servico"), mensagem: text(data, "mensagem") };
  if (text(data, "website")) return { ...initialState, ok: true, message: "Pedido enviado." }; // honeypot

  const errors: FormState["errors"] = {};
  if (values.nome.length < 2 || values.nome.length > 120) errors.nome = "Indique o seu nome ou empresa.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email) || values.email.length > 200) errors.email = "Indique um e-mail válido.";
  if (!(SERVICE_OPTIONS as readonly string[]).includes(values.servico)) errors.servico = "Seleccione um serviço.";
  if (values.mensagem.length < 10 || values.mensagem.length > 4000) errors.mensagem = "Escreva uma mensagem com pelo menos 10 caracteres.";
  if (Object.keys(errors).length) return { ok: false, message: "Corrija os campos assinalados.", errors, values };

  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, errors: {}, values, message: `O envio automático ainda não está activo. Escreva para ${SITE.email} ou use o WhatsApp.` };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "ANGOPETRO <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO ?? SITE.email],
        reply_to: values.email,
        subject: `Pedido de proposta — ${values.servico}`,
        text: `Nome / Empresa: ${values.nome}\nE-mail: ${values.email}\nServiço: ${values.servico}\n\n${values.mensagem}`,
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true, errors: {}, values: initialState.values, message: "Pedido enviado. Responderemos o mais brevemente possível." };
  } catch {
    return { ok: false, errors: {}, values, message: `Não foi possível enviar agora. Tente novamente ou escreva para ${SITE.email}.` };
  }
}
