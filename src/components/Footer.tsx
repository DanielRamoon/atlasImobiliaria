import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <Logo className="h-7 w-auto" />
          <span className="text-sm text-ink-soft">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          <a href="#imoveis" className="hover:text-ink">
            Imóveis
          </a>
          <a href="#como-funciona" className="hover:text-ink">
            Como funciona
          </a>
          <a href="#anunciar" className="hover:text-ink">
            Anunciar
          </a>
          <a href="#faq" className="hover:text-ink">
            FAQ
          </a>
          <a href="#contato" className="hover:text-ink">
            Contato
          </a>
        </div>
      </div>
    </footer>
  );
}
