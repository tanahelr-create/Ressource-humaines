import DashboardLayout from "../../components/layout/DashboardLayout";
import { peMenu } from "../../config/menus";

function Leaves() {
  return (
    <DashboardLayout
        menuItems={peMenu}
        pageTitle="Mes congés"
        pageDescription="Consultez votre situation et vos demandes de congés"
    >
      <div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Mes congés
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Consultez votre situation et vos demandes de congés.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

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
              0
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
              0
            </p>

            <p className="mt-1 text-xs text-slate-400">
              demande
            </p>
          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Leaves;