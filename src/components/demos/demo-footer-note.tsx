export function DemoFooterNote({ businessName }: { businessName: string }) {
  return (
    <p className="demo-footer-note">
      Demo site by AI Danville. {businessName} is a fictional business.{" "}
      <a href="https://aidanville.com/websites">aidanville.com/websites</a>
    </p>
  );
}
