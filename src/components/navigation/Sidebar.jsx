import { NavLink } from "react-router-dom";

function Sidebar({ menuItems = [] }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-[#351B6B] text-white md:flex">

      {/* Logo / identité */}
      <div className="flex h-20 items-center border-b border-white/10 px-6">
        <div>
          <h1 className="text-lg font-bold">
            SGRH
          </h1>

          <p className="text-xs text-white/60">
            Université de Mahajanga
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">

        <div className="space-y-2">

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`
              }
              >
              <span className="text-lg">
                {item.icon}
              </span>

              <span>
                {item.label}
              </span>
            </NavLink>
          ))}

        </div>

      </nav>

      {/* Bas du menu */}
      <div className="border-t border-white/10 p-4">
        <p className="text-xs text-white/50">
          Système de Gestion des Ressources Humaines
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;