import DashboardLayout from "../../components/layout/DashboardLayout";

function Leaves({ menuItems, user }) {
  return (
    <DashboardLayout
      menuItems={menuItems}
      pageTitle="Mes congés"
      pageDescription="Consultez votre situation et vos demandes de congés"
      userName={user.name}
      userRole={user.role}
      userInitials={user.initials}
    >

      <div className="space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Mes congés
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Consultez vos droits et vos demandes de congés.
          </p>
        </div>

        {/* Résumé */}
        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Solde disponible
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              30
            </p>

            <p className="mt-1 text-xs text-slate-400">
              jours
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Jours utilisés
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              5
            </p>

            <p className="mt-1 text-xs text-slate-400">
              jours
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Demandes en attente
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              1
            </p>

            <p className="mt-1 text-xs text-slate-400">
              demande
            </p>
          </div>

        </div>

        {/* Action */}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

          <h2 className="text-lg font-semibold text-slate-900">
            Nouvelle demande
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Vous pourrez effectuer une demande de congé depuis cet espace.
          </p>

          <button
            type="button"
            className="mt-5 rounded-xl bg-[#351B6B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8E2B83]"
          >
            Demander un congé
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Leaves;