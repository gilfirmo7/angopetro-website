"use client";
export function ServiceLink({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <a href="#contactos" onClick={() => window.dispatchEvent(new CustomEvent("prefill-service", { detail: title }))}>
      {children}
    </a>
  );
}
