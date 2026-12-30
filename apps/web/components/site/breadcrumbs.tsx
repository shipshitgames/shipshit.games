import Link from "next/link";

import { breadcrumbJsonLd, jsonLdString, type BreadcrumbItem } from "@/lib/seo";

/** Breadcrumb trail with BreadcrumbList JSON-LD. Last item is the current page. */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <script type="application/ld+json">
        {jsonLdString(breadcrumbJsonLd(items))}
      </script>
      <ol className="flex flex-wrap items-center gap-2 text-[15px] text-muted-foreground">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span aria-current="page" className="text-foreground">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
