import DashboardLayout from "../../components/layout/DashboardLayout";
import { peMenu } from "../../config/menus";

function Profile() {
  return (
    <DashboardLayout
        menuItems={peMenu}
        pageTitle="Mon profil"
        pageDescription="Consultez et gérez vos informations personnelles"
    >

      <div>
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Mon profil
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Consultez et gérez vos informations personnelles.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

          <div className="flex items-center gap-5 border-b border-slate-100 pb-6">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#8E2B83] text-xl font-bold text-white">
              PE
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Personnel
              </h2>

              <p className="text-sm text-slate-500">
                Personnel enseignant
              </p>
            </div>

          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Nom
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                Non renseigné
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Prénom
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                Non renseigné
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Adresse e-mail
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                Non renseigné
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Type de personnel
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                PE
              </p>
            </div>

          </div>

        </div>
      </div>

    </DashboardLayout>
  );
}

export default Profile;