export type Field = "nome" | "email" | "servico" | "mensagem";

export interface FormState {
  ok: boolean;
  message: string;
  errors: Partial<Record<Field, string>>;
  values: Record<Field, string>;
}

export const initialState: FormState = {
  ok: false,
  message: "",
  errors: {},
  values: { nome: "", email: "", servico: "", mensagem: "" },
};
