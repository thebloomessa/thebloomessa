import { Crumbs } from "@/lib/seo";
import { CTA } from "./ornaments";
export function Policy({ name, path, children }: { name: string; path: string; children: React.ReactNode }) {
  return (
    <article className="ivory standalone">
      <div className="wrap">
        <Crumbs name={name} path={path} />
        <div className="prose">
          <h1>{name}</h1>
          {children}
          <CTA href="/contact" className="btn dark">
            Contact Kanchan
          </CTA>
        </div>
      </div>
    </article>
  );
}
