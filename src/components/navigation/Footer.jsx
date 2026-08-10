function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-4">
      <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">

        <p>
          © {new Date().getFullYear()} Université de Mahajanga
        </p>

        <div className="flex items-center gap-4">
          <span>
            SGRH
          </span>

          <span className="text-slate-300">
            |
          </span>

          <span>
            Système de Gestion des Ressources Humaines
          </span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;