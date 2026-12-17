import { howItWorks, pricingGroups, publicPriceFloor } from "@/config/site";

export function PriceLadder() {
  return (
    <div className="mt-10">
      <p className="text-lg font-semibold leading-relaxed">Setups {publicPriceFloor}.</p>
      <div className="mt-8 space-y-10">
        {pricingGroups.map((group) => {
          const tiers = howItWorks.tiers.filter((tier) => tier.group === group.id);
          return (
            <section key={group.id} aria-labelledby={`pricing-${group.id}`}>
              <h3
                id={`pricing-${group.id}`}
                className="font-display text-xl font-extrabold tracking-tight sm:text-2xl"
              >
                {group.label}
              </h3>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {tiers.map((tier) => (
                  <li
                    key={tier.id}
                    className="flex flex-col rounded-3xl border border-line bg-card px-6 py-7"
                  >
                    <h4 className="font-display text-2xl font-extrabold">{tier.name}</h4>
                    <p className="mt-4 font-display text-3xl font-extrabold tracking-tight">
                      {tier.price}
                    </p>
                    {"priceNote" in tier && tier.priceNote ? (
                      <p className="mt-1 font-semibold">{tier.priceNote}</p>
                    ) : null}
                    <p className="mt-4 text-lg leading-relaxed text-muted">{tier.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
