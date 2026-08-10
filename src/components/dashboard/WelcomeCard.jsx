function WelcomeCard() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#351B6B] p-6 text-white shadow-sm">

      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

        <div>
          <p className="text-sm font-medium text-white/70">
            Espace personnel
          </p>

          <h1 className="mt-2 text-2xl font-bold">
            Bonjour, Personnel 👋
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
            Retrouvez ici les informations importantes concernant
            votre situation administrative et votre activité.
          </p>
        </div>

        <div className="hidden text-6xl opacity-20 sm:block">
          👤
        </div>

      </div>

    </div>
  );
}

export default WelcomeCard;