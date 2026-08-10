import { useState } from "react";
import logo from "../assets/logo.png";
import Input from "../components/ui/input";
import Button from "../components/ui/button";

function Login() 
{

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
  e.preventDefault();

  const newErrors = {};

  if (!email.trim()) {
    newErrors.email = "Veuillez saisir votre adresse e-mail.";
  } else if (!email.includes("@")) {
    newErrors.email = "Veuillez saisir une adresse e-mail valide.";
  }

  if (!password.trim()) {
    newErrors.password = "Veuillez saisir votre mot de passe.";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) {
    return;
  }

  console.log("Email :", email);
  console.log("Mot de passe :", password);
};

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      <div className="flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* =========================
            PARTIE GAUCHE
        ========================== */}
        <div className="hidden md:flex md:w-1/2 relative overflow-hidden">

          {/* Dégradé */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#351B6B] via-[#8E2B83] to-[#C91F26]" />

          {/* Décorations */}
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />

          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-black/10" />

          {/* Contenu */}
          <div className="relative z-10 flex w-full flex-col items-center justify-center px-12 py-16 text-center text-white">

            <img
              src={logo}
              alt="Université de Mahajanga"
              className="mb-8 h-40 w-auto object-contain"
            />

            <h1 className="text-3xl font-bold">
              Université de Mahajanga
            </h1>

            <div className="mt-3 h-1 w-16 rounded-full bg-white/80" />

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/85">
              Système de gestion des ressources humaines
              de l'Université de Mahajanga.
            </p>

          </div>
        </div>


        {/* =========================
            PARTIE DROITE
        ========================== */}
        <div className="w-full md:w-1/2">

          <div className="flex min-h-[650px] flex-col justify-center px-8 py-12 sm:px-12 lg:px-16">

            {/* Logo mobile */}
            <div className="mb-8 flex justify-center md:hidden">
              <img
                src={logo}
                alt="Université de Mahajanga"
                className="h-28 w-auto object-contain"
              />
            </div>


            {/* Titre */}
            <div className="mb-8">

              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#8E2B83]">
                Espace professionnel
              </p>

              <h2 className="text-3xl font-bold text-slate-900">
                Bienvenue
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Connectez-vous à votre espace de gestion RH.
              </p>

            </div>


            {/* Formulaire */}
            <form className="space-y-5" onSubmit={handleSubmit}>

              {/* Email */}
              <Input
                label="Adresse e-mail"
                id="email"
                type="email"
                placeholder="exemple@univ-mahajanga.mg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                required
              />


              {/* Mot de passe */}
              <div>
               <Input
                label="Mot de passe"
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)} error={errors.password}
                required
                rightElement={
                  <button
                    type="button"
                    className="text-xs font-semibold text-[#8E2B83] transition hover:text-[#351B6B]"
                  >
                    Mot de passe oublié ?
                  </button>
                }
              />
              </div>


              {/* Remember me */}
              <div className="flex items-center gap-2">

                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 accent-[#8E2B83]"
                />

                <label
                  htmlFor="remember"
                  className="text-sm text-slate-600"
                >
                  Se souvenir de moi
                </label>

              </div>


              {/* Bouton */}
            <Button type="submit">
                Se connecter
            </Button>

            </form>


            {/* Footer */}
            <div className="mt-10 border-t border-slate-100 pt-6 text-center">

              <p className="text-xs text-slate-400">
                © 2026 Université de Mahajanga
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Service des Ressources Humaines
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;