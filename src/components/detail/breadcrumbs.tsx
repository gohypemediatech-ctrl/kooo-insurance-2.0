import Link from "next/link";

/** Breadcrumb trail that sits cleanly above the page title without crowding it on phones. */
export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="relative z-20 mx-auto h-0 max-w-[90rem] px-6 md:px-8">
      <ol className="absolute top-23 flex flex-wrap items-center gap-x-2 gap-y-1 pr-6 text-[13px] leading-snug text-navy/70 sm:text-sm md:top-28">
        <li>
          <Link href="/" className="hover:text-navy hover:underline">
            Home
          </Link>
        </li>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              <span aria-hidden className="size-1 rounded-full bg-navy/40" />
              {last ? (
                <span aria-current="page" className="font-medium text-navy">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-navy hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
