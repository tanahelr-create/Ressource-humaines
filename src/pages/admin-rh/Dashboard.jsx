import DashboardLayout from "../../components/layout/DashboardLayout";
import { adminRhMenu } from "../../config/menus";

function Dashboard() {
  const user = {
    name: "Administrateur RH",
    role: "Administration des ressources humaines",
    initials: "RH",
  };

  return (
    <DashboardLayout
      menuItems={adminRhMenu}
      pageTitle="Administration RH"
      pageDescription="Gestion des ressources humaines de l'Université de Mahajanga"
      userName={user.name}
      userRole={user.role}
      userInitials={user.initials}
    >

      <div className="space-y-6">

        {/* En-tête */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tableau de bord
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Vue générale des ressources humaines.
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Total employés
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              1 248
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Tous établissements
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Personnel enseignant
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              864
            </p>

            <p className="mt-1 text-xs text-slate-400">
              PE
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Personnel administratif
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              384
            </p>

            <p className="mt-1 text-xs text-slate-400">
              PAT
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <p className="text-sm text-slate-500">
              Demandes en attente
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              24
            </p>

            <p className="mt-1 text-xs text-slate-400">
              À traiter
            </p>
          </div>

        </div>

        {/* Deux blocs */}
        <div className="grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

            <h2 className="text-lg font-semibold text-slate-900">
              Demandes récentes
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Les dernières demandes nécessitant une intervention RH
              apparaîtront ici.
            </p>

          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

            <h2 className="text-lg font-semibold text-slate-900">
              Alertes RH
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Les alertes importantes concernant les employés
              apparaîtront ici.
            </p>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;