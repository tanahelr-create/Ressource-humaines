import DashboardLayout from "../../components/layout/DashboardLayout";
import { peMenu } from "../../config/menus";

function Documents() {
  return (
    <DashboardLayout
        menuItems={peMenu}
        pageTitle="Mes documents"
        pageDescription="Consultez vos documents administratifs"
    >

      <div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Mes documents
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Retrouvez ici vos documents administratifs.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-100">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#8E2B83]/10 text-2xl">
            📄
          </div>

          <h2 className="mt-4 text-lg font-bold text-slate-900">
            Aucun document
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Vos documents administratifs apparaîtront ici
            lorsqu'ils seront disponibles.
          </p>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Documents;