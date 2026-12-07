import Link from "next/link";
import { ProductImage } from "../ProductImage";
import type { Category, Product } from "@/lib/types";

/** Categories framed as temple-doorway arches, scrolling sideways on phones. */
export function CategoryRail({ categories, products }: { categories: Category[]; products: Product[] }) {
  return (
    <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-8">
      {categories.map((c) => {
        const cover = c.image || products.find((p) => p.categoryId === c.id && p.images[0])?.images[0];
        const count = products.filter((p) => p.categoryId === c.id).length;
        return (
          <li key={c.id} className="w-[112px] shrink-0 snap-start sm:w-auto">
            <Link href={`/category/${c.slug}`} className="group block text-center">
              <div className="arch relative aspect-[3/4] overflow-hidden bg-petal ring-1 ring-line">
                <ProductImage src={cover} alt={c.name} sizes="(min-width: 1024px) 150px, 112px" className="transition-transform duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-2 text-[13px] font-semibold leading-tight text-ink sm:text-sm">{c.name}</p>
              <p className="text-xs text-muted">{count} item{count === 1 ? "" : "s"}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
