import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { BreadcrumbItem } from "./Seo";

export function Breadcrumbs({ items, inverse = false }: { items: BreadcrumbItem[]; inverse?: boolean }) {
  return (
    <nav aria-label="Brotkrumen" className={`text-sm ${inverse ? "text-white/70" : "text-muted-foreground"}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />}
            {index === items.length - 1 ? (
              <span aria-current="page" className={inverse ? "text-white" : "text-foreground"}>{item.name}</span>
            ) : (
              <Link to={item.path} className={inverse ? "hover:text-white" : "hover:text-primary"}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
