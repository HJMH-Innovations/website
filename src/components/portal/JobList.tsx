"use client";

import { JobTitleIcon } from "@/components/portal/JobTitleIcon";
import { PortalNavigationHint } from "@/components/portal/PortalHeader";
import { StatusPill } from "@/components/portal/PortalChrome";
import { portalApiStatus } from "@/lib/portal-labels";
import {
  portalPath,
  type PortalAccountView,
  type PortalJobView,
} from "@/lib/portal-view";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const statusOrder = Object.values(portalApiStatus);

export function JobList({
  account,
  view,
  onRefresh,
  refreshing = false,
}: {
  account: PortalAccountView;
  view: "active" | "completed";
  onRefresh: () => void;
  refreshing?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [tabNavigation, setTabNavigation] = useState(0);

  useEffect(() => {
    if (!tabNavigation) return;
    const timeout = window.setTimeout(() => setTabNavigation(0), 220);
    return () => window.clearTimeout(timeout);
  }, [tabNavigation]);

  useEffect(() => {
    setStatus("all");
  }, [view]);
  const activeCount = account.jobs.filter((job) => job.bucket === "active").length;
  const completedCount = account.jobs.length - activeCount;
  const listed = account.jobs.filter((job) => job.bucket === view);
  const listLabel = view === "active" ? "Active jobs" : "Completed jobs";
  const statuses = statusOrder.filter((label) => listed.some((job) => job.status === label));
  const filtered = useMemo(() => filterJobs(listed, query, status), [listed, query, status]);
  const searching = query.trim().length > 0 || status !== "all";

  return (
    <>
      <header className="portal-hero">
        <div className="portal-hero-inner">
          <p className="portal-eyebrow">Your jobs</p>
          <h1>{account.name}</h1>
          <p className="portal-lede">
            Track the status of your jobs, how they are coming along, and any notes from the studio.
          </p>
        </div>
      </header>
      <div className="portal-jobs-area">
        <div className="portal-account">
          <div className="portal-switch-row">
            <nav className="portal-switch" aria-label="Job lists">
              {tabNavigation > 0 ? <span hidden data-portal-link-pending /> : null}
              <Link
                href={portalPath()}
                aria-current={view === "active" ? "page" : undefined}
                onNavigate={view !== "active" ? () => setTabNavigation((count) => count + 1) : undefined}
              >
                Active <span className="portal-count">{activeCount}</span>
                <PortalNavigationHint />
              </Link>
              <Link
                href={portalPath({ view: "completed" })}
                aria-current={view === "completed" ? "page" : undefined}
                onNavigate={view !== "completed" ? () => setTabNavigation((count) => count + 1) : undefined}
              >
                Completed <span className="portal-count">{completedCount}</span>
                <PortalNavigationHint />
              </Link>
            </nav>
            <JobListRefresh
              className="portal-refresh--with-tabs"
              pending={refreshing}
              onRefresh={onRefresh}
            />
          </div>

          {listed.length > 0 ? (
            <div className="portal-tools">
              <label className="portal-search">
                <span className="portal-sr">Search jobs</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by title, reference, or product"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </label>
              <div className="portal-filter-row">
                <StatusFilter value={status} options={statuses} onChange={setStatus} />
                <JobListRefresh
                  className="portal-refresh--with-filter"
                  pending={refreshing}
                  onRefresh={onRefresh}
                />
              </div>
            </div>
          ) : null}

          <section className="portal-stack" aria-label={listLabel}>
            {listed.length === 0 ? (
              <p className="portal-empty">{emptyCopy(view, activeCount, completedCount)}</p>
            ) : filtered.length === 0 ? (
              <p className="portal-empty">
                No jobs match {searching ? "that search" : "this list"}.
                {searching ? (
                  <>
                    {" "}
                    <button className="portal-clear" type="button" onClick={() => { setQuery(""); setStatus("all"); }}>
                      Clear search
                    </button>
                  </>
                ) : null}
              </p>
            ) : (
              <>
                {searching ? (
                  <p className="portal-result">
                    {filtered.length} of {listed.length} {listLabel.toLowerCase()}
                  </p>
                ) : null}
                <ul className="portal-jobs">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <JobCard job={item} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

function JobListRefresh({
  className,
  pending,
  onRefresh,
}: {
  className?: string;
  pending: boolean;
  onRefresh: () => void;
}) {
  return (
    <button
      type="button"
      className={className ? `portal-refresh ${className}` : "portal-refresh"}
      aria-label="Refresh job list"
      aria-busy={pending}
      disabled={pending}
      onClick={onRefresh}
    >
      <RefreshIcon />
    </button>
  );
}

function RefreshIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 4V1L8 5l4 4V6a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8Z"
      />
    </svg>
  );
}

function StatusFilter({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const items = ["all", ...options];
  const optionKey = items.join("|");
  const label = value === "all" ? "All statuses" : value;

  useEffect(() => {
    setOpen(false);
  }, [optionKey]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (option: string) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <div className={`portal-filter${open ? " is-open" : ""}`} ref={rootRef}>
      <button
        type="button"
        className="portal-filter-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="portal-status-menu"
        aria-label="Filter by status"
        onClick={() => setOpen((current) => !current)}
      >
        <span>{label}</span>
        <span className="portal-filter-chevron" aria-hidden="true" />
      </button>
      <ul
        className="portal-filter-menu"
        id="portal-status-menu"
        role="listbox"
        aria-label="Status"
        hidden={!open}
      >
        {items.map((option) => {
          const selected = value === option;
          const text = option === "all" ? "All statuses" : option;
          return (
            <li key={option} role="none">
              <button
                type="button"
                className="portal-filter-option"
                role="option"
                aria-selected={selected}
                tabIndex={open ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  choose(option);
                }}
              >
                {text}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function JobCard({ job }: { job: PortalJobView }) {
  return (
    <Link className="portal-card" href={portalPath({ view: job.bucket, job: job.id })} scroll={false}>
      <PortalNavigationHint />
      <div className="portal-card-head">
        <JobTitleIcon />
        <div className="portal-card-identity">
          <h2>{job.title}</h2>
          <p className="portal-ref">{job.reference}</p>
        </div>
        <StatusPill status={job.status} />
      </div>
      {job.product ? (
        <p className="portal-card-sub">
          {job.product}
          {job.quantity ? ` · ${job.quantity}` : ""}
        </p>
      ) : null}
      <p className="portal-due">
        <span>Expected completion</span>
        <strong>
          {job.expectedCompletion ? (
            <time dateTime={job.expectedCompletion}>{job.expectedCompletionLabel}</time>
          ) : (
            job.expectedCompletionLabel
          )}
        </strong>
      </p>
      <div className="portal-card-footer">
        {job.latestUpdate ? (
          <div className="portal-card-update">
            <p className="portal-update-type">{job.latestUpdate.typeLabel}</p>
            <time dateTime={job.latestUpdate.publishedAt}>{job.latestUpdate.publishedLabel}</time>
            {job.latestUpdate.message ? <p className="portal-clamp">{job.latestUpdate.message}</p> : null}
          </div>
        ) : (
          <p className="portal-card-quiet">No published update yet.</p>
        )}
        <span className="portal-card-arrow" aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

function filterJobs(jobs: PortalJobView[], query: string, status: string) {
  const needle = query.trim().toLowerCase();
  return jobs.filter((job) => {
    if (status !== "all" && job.status !== status) return false;
    if (!needle) return true;
    const haystack = [
      job.title,
      job.reference,
      job.product,
      job.quantity,
      job.status,
      job.latestUpdate?.typeLabel,
      job.latestUpdate?.message,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

function emptyCopy(view: "active" | "completed", activeCount: number, completedCount: number) {
  if (activeCount === 0 && completedCount === 0) return "HJMH has not added a job to this portal yet.";
  if (view === "active") return "Nothing is in progress. Completed jobs are in the other list.";
  return "Completed jobs show here after handover.";
}
