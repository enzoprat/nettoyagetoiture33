import { jsonLdToScript } from "@/lib/schema";

export default function JsonLd({ data }: { data: unknown | unknown[] }) {
  const arr = Array.isArray(data) ? data : [data];
  return (
    <>
      {arr.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdToScript(d)}
        />
      ))}
    </>
  );
}
