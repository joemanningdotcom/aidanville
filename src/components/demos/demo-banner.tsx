export function DemoBanner({ businessName }: { businessName: string }) {
  return (
    <div className="demo-banner" role="status">
      <p>
        Demo site by AI Danville. {businessName} is a fictional business.{" "}
        <a href="https://aidanville.com/websites">See website services</a>
      </p>
    </div>
  );
}
