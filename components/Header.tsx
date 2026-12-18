"use client";
import Image from "next/image";
import { useState } from "react";

const LINKS = [["#sobre", "Sobre nós"], ["#servicos", "Serviços"], ["#sectores", "Sectores"], ["#metodologia", "Metodologia"]] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <div className="wrap nav">
        <a href="#inicio" aria-label="ANGOPETRO — início">
          <Image className="logo" src="/logo-angopetro-original.jpeg" alt="ANGOPETRO Trade & Energy" width={580} height={155} priority />
        </a>
        <button className="toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="menu" className={open ? "links open" : "links"} aria-label="Menu principal">
          {LINKS.map(([href, label]) => <a key={href} href={href} onClick={close}>{label}</a>)}
          <a href="#contactos" className="btn" onClick={close}>Fale connosco</a>
        </nav>
      </div>
    </header>
  );
}
