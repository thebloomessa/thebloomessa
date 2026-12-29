import { CTA, Ornament } from "@/components/ornaments";
export const metadata = { title: "Page not found | The Bloomessa" };
export default function Missing() {
  return (
    <div className="missing">
      <Ornament />
      <p>404</p>
      <h1>
        We couldn’t find <em>that page.</em>
      </h1>
      <CTA href="/">Return home</CTA>
    </div>
  );
}
