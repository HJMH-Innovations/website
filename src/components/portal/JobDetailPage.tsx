import { JobDetailContent } from "@/components/portal/JobDetailContent";
import { JobProgressBar } from "@/components/portal/JobProgressBar";
import { PortalNavigationHint } from "@/components/portal/PortalHeader";
import { StatusPill } from "@/components/portal/PortalChrome";
import { portalPath, type PortalJobView } from "@/lib/portal-view";
import Link from "next/link";

export function JobDetailPage({
  accountName,
  job,
  share = false,
}: {
  accountName: string;
  job: PortalJobView;
  share?: boolean;
}) {
  return (
    <article className="portal-account portal-job-detail">
      {share ? null : (
        <Link className="portal-back" href={portalPath({ view: job.bucket })} scroll={false}>
          <span aria-hidden="true">←</span> All jobs
          <PortalNavigationHint />
        </Link>
      )}
      <header className="portal-intro portal-job-head">
        <p className="portal-eyebrow">{accountName}</p>
        <div className="portal-job-title-row">
          <h1>{job.title}</h1>
          <StatusPill status={job.status} />
        </div>
        <p className="portal-ref">
          <span>Reference</span> {job.reference}
        </p>
        <JobProgressBar status={job.status} />
      </header>
      <JobDetailContent job={job} layout="page" />
    </article>
  );
}
