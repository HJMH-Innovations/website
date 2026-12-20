"use client";

import { PortalAccount } from "@/components/portal/PortalAccount";
import { JobDetailPage } from "@/components/portal/JobDetailPage";
import { PortalContactBand, PortalGate, PortalOpening } from "@/components/portal/PortalChrome";
import { PortalHeader, type RefreshNotice } from "@/components/portal/PortalHeader";
import { SignInForm } from "@/components/portal/SignInForm";
import {
  PortalApiError,
  fetchPortalJob,
  fetchPortalJobs,
  fetchPortalPublicContact,
  fetchPortalShare,
  loadPortalTokens,
  portalSignOut,
  type PortalTokens,
} from "@/lib/portal-api";
import {
  buildPortalAccount,
  contactFromApi,
  defaultPortalContact,
  mapJobDetail,
} from "@/lib/portal-map";
import { portalPath, type PortalAccountView, type PortalContact, type PortalJobView } from "@/lib/portal-view";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type PortalAppClientProps = {
  shareToken: string | null;
  view: "active" | "completed";
  selectedJobId: string | null;
  track: boolean;
};

export function PortalAppClient({ shareToken, view, selectedJobId, track }: PortalAppClientProps) {
  const router = useRouter();
  const [booting, setBooting] = useState(false);
  const [locked, setLocked] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [invalidShare, setInvalidShare] = useState(false);
  const [account, setAccount] = useState<PortalAccountView | null>(null);
  const [sharedJob, setSharedJob] = useState<PortalJobView | null>(null);
  const [sharedContact, setSharedContact] = useState<PortalContact | null>(null);
  const [loadedJobId, setLoadedJobId] = useState<string | null>(null);
  const [sessionSlug, setSessionSlug] = useState<string | null>(null);
  const [authTick, setAuthTick] = useState(0);
  const [shareTick, setShareTick] = useState(0);
  const [publicContact, setPublicContact] = useState<PortalContact>(defaultPortalContact);
  const [signingOut, setSigningOut] = useState(false);
  const [refreshNotice, setRefreshNotice] = useState<RefreshNotice>(null);
  const refreshRequested = useRef(false);

  useEffect(() => {
    if (!refreshNotice) return;
    const timer = window.setTimeout(() => setRefreshNotice(null), 1550);
    return () => window.clearTimeout(timer);
  }, [refreshNotice]);

  function refreshOrders() {
    if (booting || refreshRequested.current) return;
    refreshRequested.current = true;
    setRefreshNotice(null);
    setError(null);
    setBooting(true);
    if (track) setShareTick((value) => value + 1);
    else setAuthTick((value) => value + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    fetchPortalPublicContact(controller.signal)
      .then((contact) => setPublicContact(contactFromApi(contact)))
      .catch(() => {
        /* keep local fallback */
      });
    return () => controller.abort();
  }, []);

  const loadJobs = useCallback(
    async (slug: string, jobId: string | null, signal: AbortSignal) => {
      const [active, completed, openedDetail] = await Promise.all([
        fetchPortalJobs(slug, "active", signal),
        fetchPortalJobs(slug, "completed", signal),
        jobId ? fetchPortalJob(slug, jobId, signal) : null,
      ]);
      const contact = contactFromApi(active.contact);
      const rawDetails = new Map<string, NonNullable<typeof openedDetail>>();
      if (openedDetail) rawDetails.set(openedDetail.id, openedDetail);

      await Promise.all(
        active.items.map(async (item) => {
          if (rawDetails.has(item.id)) return;
          try {
            const job = await fetchPortalJob(slug, item.id, signal);
            rawDetails.set(job.id, job);
          } catch {
            /* list item fallback */
          }
        }),
      );

      const jobDetails = new Map(
        [...rawDetails.values()].map((job) => [job.id, mapJobDetail(job)] as const),
      );
      return buildPortalAccount({
        slug,
        name: active.client.name,
        contact,
        activeJobs: active.items,
        completedJobs: completed.items,
        jobDetails,
      });
    },
    [],
  );

  useEffect(() => {
    if (!track) return;
    if (!shareToken) {
      setInvalidShare(true);
      setBooting(false);
      setSharedJob(null);
      return;
    }

    const controller = new AbortController();
    setError(null);
    setInvalidShare(false);
    setBooting(true);
    let alive = true;

    const manualRefresh = refreshRequested.current;
    refreshRequested.current = false;
    fetchPortalShare(shareToken, controller.signal)
      .then((job) => {
        if (!alive) return;
        setSharedJob(mapJobDetail(job));
        setSharedContact(contactFromApi(job.contact));
        setLocked(false);
        setBooting(false);
        if (manualRefresh) setRefreshNotice("success");
      })
      .catch((failure: unknown) => {
        if (!alive || controller.signal.aborted) return;
        if (failure instanceof DOMException && failure.name === "AbortError") return;
        if (failure instanceof PortalApiError && (failure.status === 401 || failure.status === 404)) {
          setInvalidShare(true);
          setSharedJob(null);
          setBooting(false);
          return;
        }
        setError(failure instanceof Error ? failure.message : "Unable to open this track link.");
        setBooting(false);
        if (manualRefresh) setRefreshNotice("error");
      });

    return () => {
      alive = false;
      controller.abort();
    };
  }, [track, shareToken, shareTick]);

  useEffect(() => {
    if (track) return;
    const stored = loadPortalTokens();
    if (!stored) {
      setBooting(false);
      setLocked(true);
      setAccount(null);
      return;
    }

    const slug = stored.portalId;
    const controller = new AbortController();
    setError(null);
    setBooting(true);
    let alive = true;

    const manualRefresh = refreshRequested.current;
    refreshRequested.current = false;
    loadJobs(slug, selectedJobId, controller.signal)
      .then((nextAccount) => {
        if (!alive) return;
        setAccount(nextAccount);
        setSessionSlug(slug);
        setLoadedJobId(selectedJobId);
        setLocked(false);
        setBooting(false);
        if (manualRefresh) setRefreshNotice("success");
      })
      .catch((failure: unknown) => {
        if (!alive || controller.signal.aborted) return;
        if (failure instanceof DOMException && failure.name === "AbortError") return;
        if (failure instanceof PortalApiError && failure.status === 401) {
          setLocked(true);
          setAccount(null);
          setBooting(false);
          return;
        }
        setError(failure instanceof Error ? failure.message : "Unable to load your jobs.");
        setBooting(false);
        if (manualRefresh) setRefreshNotice("error");
      });

    return () => {
      alive = false;
      controller.abort();
    };
  }, [selectedJobId, loadJobs, authTick, track]);

  async function onUnavailableSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await portalSignOut();
    } finally {
      setSigningOut(false);
      setError(null);
      setAccount(null);
      setSessionSlug(null);
      setLocked(true);
      setBooting(false);
      setAuthTick((value) => value + 1);
    }
  }

  function onSignedIn(tokens: PortalTokens) {
    const target = portalPath({
      view: view === "completed" ? "completed" : undefined,
      job: selectedJobId ?? undefined,
    });
    setSessionSlug(tokens.portalId);
    setLocked(false);
    setBooting(true);
    setAuthTick((value) => value + 1);
    router.replace(target);
  }

  if (track) {
    if (invalidShare) {
      return (
        <PortalGate
          title="This link is not valid"
          lede="Ask HJMH for a fresh track link. This page is for a single shared job, not the full account."
          contact={publicContact}
        />
      );
    }
    if (error && !sharedJob) {
      return (
        <PortalGate title="This job is unavailable" lede={error} contact={publicContact}>
          <button
            className="portal-button"
            type="button"
            onClick={() => {
              setError(null);
              setShareTick((value) => value + 1);
            }}
          >
            Try again
          </button>
        </PortalGate>
      );
    }
    if (!sharedJob) {
      return <PortalOpening />;
    }
    return (
      <>
        <PortalHeader share loading={booting} onRefresh={refreshOrders} refreshNotice={refreshNotice} />
        <main className="portal-shell" aria-busy={booting}>
          <JobDetailPage accountName="Shared job" job={sharedJob} share />
        </main>
        <PortalContactBand contact={sharedContact ?? publicContact} />
      </>
    );
  }

  if (booting && (locked || !account || account.slug !== sessionSlug)) {
    return <PortalOpening />;
  }

  if (error && !account) {
    return (
      <PortalGate title="Your portal is unavailable" lede={error} contact={publicContact}>
        <div className="portal-gate-actions">
          <button
            className="portal-button"
            type="button"
            disabled={signingOut}
            onClick={() => {
              setError(null);
              setBooting(true);
              setAuthTick((value) => value + 1);
            }}
          >
            Try again
          </button>
          <button
            className="portal-button portal-button--quiet"
            type="button"
            disabled={signingOut}
            onClick={() => void onUnavailableSignOut()}
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </PortalGate>
    );
  }

  if (locked || !account) {
    return (
      <PortalGate
        title="Sign in to your portal"
        lede="Use your account email and the portal password HJMH shared with you."
        contact={publicContact}
      >
        <SignInForm onSignedIn={onSignedIn} />
      </PortalGate>
    );
  }

  const selectedJob = loadedJobId ? (account.jobs.find((job) => job.id === loadedJobId) ?? null) : null;
  const resolvedView = selectedJob?.bucket ?? view;

  return (
    <PortalAccount
      account={account}
      view={resolvedView}
      selectedJobId={selectedJob?.id ?? null}
      loading={booting || (!error && loadedJobId !== selectedJobId)}
      error={error}
      onRetry={() => {
        setError(null);
        setBooting(true);
        setAuthTick((value) => value + 1);
      }}
      onRefresh={refreshOrders}
      refreshNotice={refreshNotice}
    />
  );
}
