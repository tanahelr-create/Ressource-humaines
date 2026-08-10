import { useLocation } from "react-router-dom";

function Navbar({
  title = "Espace personnel",
  description = "Gestion des ressources humaines",
  userName = "Personnel",
  userRole = "Personnel",
  userInitials = "PE",
}) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6">

      {/* Informations de la page */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>

        <p className="text-xs text-slate-500">
          {description}
        </p>
      </div>

      {/* Partie droite */}
      <div className="flex items-center gap-4">

        {/* Notifications */}
        <button
          type="button"
          className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#351B6B]"
          aria-label="Notifications"
        >
          🔔

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C91F26]" />
        </button>

        {/* Utilisateur */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8E2B83] text-sm font-bold text-white">
            {userInitials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {userName}
            </p>

            <p className="text-xs text-slate-500">
              {userRole}
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;