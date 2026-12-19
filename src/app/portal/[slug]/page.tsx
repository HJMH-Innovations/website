import { notFound, redirect } from "next/navigation";

type PortalSlugPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ view?: string | string[]; job?: string | string[] }>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function PortalSlugRedirectPage({ params, searchParams }: PortalSlugPageProps) {
  const { slug } = await params;
  // Cache Components requires a placeholder param; do not redirect during its prerender.
  if (slug === "_") notFound();

  const sp = await searchParams;
  const query = new URLSearchParams();
  if (first(sp.view) === "completed") query.set("view", "completed");
  const job = first(sp.job);
  if (job) query.set("job", job);
  const suffix = query.toString();
  redirect(suffix ? `/portal?${suffix}` : "/portal");
}

export function generateStaticParams() {
  return [{ slug: "_" }];
}
