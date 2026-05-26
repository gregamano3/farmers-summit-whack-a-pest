export function ShopPlaceholder() {
  return (
    <>
      <header className="z-50 flex h-20 w-full items-center justify-between border-b-2 border-secondary/10 bg-surface px-4 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:px-12">
        <h1 className="font-display text-3xl font-bold text-primary">Whack-a-Pest</h1>
      </header>

      <main className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 pb-32">
        <div className="max-w-md rounded-xl border-2 border-secondary/20 bg-surface-container p-10 text-center shadow-[0_6px_0_0_rgba(67,40,24,0.1)]">
          <span className="material-symbols-outlined text-6xl text-secondary">shopping_basket</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-primary">Farm Shop</h2>
          <p className="mt-2 text-on-surface-variant">
            New tools and upgrades are coming soon. Keep whacking pests to earn your place on the
            leaderboard!
          </p>
          <p className="mt-6 rounded-full bg-secondary-container px-4 py-2 text-sm font-semibold text-on-secondary-container">
            Coming Soon
          </p>
        </div>
      </main>
    </>
  );
}
