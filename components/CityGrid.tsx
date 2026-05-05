import Link from "next/link";
import { cities, cityPath } from "@/data/cities";

export default function CityGrid({
  zone,
  exclude,
  limit,
}: {
  zone?: string;
  exclude?: string;
  limit?: number;
}) {
  let list = cities;
  if (zone) list = list.filter((c) => c.zone === zone);
  if (exclude) list = list.filter((c) => c.slug !== exclude);
  if (limit) list = list.slice(0, limit);

  return (
    <div className="cities-grid">
      {list.map((c) => (
        <Link key={c.slug} href={cityPath(c.slug)}>
          {c.name}
        </Link>
      ))}
    </div>
  );
}
