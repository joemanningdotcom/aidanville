import { howItWorks, pricingGroups, publicPriceFloor, websiteOffers } from "@/config/site";

export function PriceLadder({ anchors = false }: { anchors?: boolean }) {
  const launch = websiteOffers.launch;
  const care = websiteOffers.care;

  return (
    <div className="mt-10">
      <section aria-labelledby="pricing-websites">
        <h3
          id="pricing-websites"
          className="font-display text-xl font-extrabold tracking-tight sm:text-2xl"
        >
          Websites
        </h3>
        <p className="mt-3 text-lg font-semibold leading-relaxed">
          {launch.name} is {launch.pricePhrase}. {launch.payment} {care.name} is {care.pricePhrase}.
          It is the recommended default, and it is still optional. Published fixed prices. No hourly
          billing.
        </p>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {[launch, care].map((tier) => (
            <li
              key={tier.id}
              id={anchors ? tier.id : undefined}
              className="flex scroll-mt-24 flex-col rounded-3xl border border-line bg-card px-6 py-7"
            >
              <h4 className="font-display text-2xl font-extrabold">{tier.name}</h4>
              <p className="mt-4 font-display text-3xl font-extrabold tracking-tight">{tier.price}</p>
              <p className="mt-1 font-semibold">{tier.priceNote}</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">{tier.description}</p>
              {"payment" in tier ? (
                <p className="mt-3 text-lg leading-relaxed">{tier.payment}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-10 text-lg font-semibold leading-relaxed">AI setups {publicPriceFloor}.</p>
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
                    id={anchors ? tier.id : undefined}
                    className="flex scroll-mt-24 flex-col rounded-3xl border border-line bg-card px-6 py-7"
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
