import { statusKey, type PortalJobView } from "@/lib/portal-view";

export function JobDetailContent({
  job,
  layout = "sheet",
}: {
  job: PortalJobView;
  layout?: "sheet" | "page";
}) {
  const hasHistory = job.statusHistory.length > 0;
  const body = (
    <>
      <section className="portal-panel portal-project-panel" aria-labelledby="portal-job-facts">
        <h2 id="portal-job-facts">Project details</h2>
        <dl className="portal-facts">
          <div>
            <dt>Product</dt>
            <dd>{job.product}</dd>
          </div>
          <div>
            <dt>Quantity</dt>
            <dd>{job.quantity}</dd>
          </div>
          <div>
            <dt>Date received</dt>
            <dd>
              <time dateTime={job.receivedOn}>{job.receivedLabel}</time>
            </dd>
          </div>
          <div>
            <dt>Expected completion</dt>
            <dd>
              {job.expectedCompletion ? (
                <time dateTime={job.expectedCompletion}>{job.expectedCompletionLabel}</time>
              ) : (
                job.expectedCompletionLabel
              )}
            </dd>
          </div>
          <div>
            <dt>Expected delivery</dt>
            <dd>
              {job.expectedDelivery ? (
                <time dateTime={job.expectedDelivery}>{job.expectedDeliveryLabel}</time>
              ) : (
                job.expectedDeliveryLabel
              )}
            </dd>
          </div>
        </dl>
      </section>

      <div className="portal-split">
        <section className="portal-panel" aria-labelledby="portal-progress-title">
          <h2 id="portal-progress-title">Production progress</h2>
          {hasHistory || job.progressPublished ? null : (
            <p className="portal-note">
              Production steps will appear here as HJMH publishes them.
            </p>
          )}
          <ol className="portal-timeline" aria-labelledby="portal-progress-title" role="list">
            {hasHistory ? job.statusHistory.map(({ status, at, atLabel }, index) => (
              <li
                className="portal-stage portal-stage-publication"
                data-status={statusKey(status)}
                key={`${status}-${at}-${index}`}
                aria-current={index === job.statusHistory.length - 1 ? "true" : undefined}
              >
                <span className="portal-stage-dot" aria-hidden="true" />
                <div className="portal-stage-copy">
                  <span className="portal-stage-label">{status}</span>
                  <time dateTime={at}>{atLabel}</time>
                </div>
              </li>
            )) : job.timeline.map((stage) => (
              <li className="portal-stage" data-state={stage.state} key={stage.id}>
                <span className="portal-stage-dot" aria-hidden="true" />
                <span className="portal-stage-copy">
                  <span className="portal-stage-label">{stage.label}</span>
                  <span className="portal-stage-state" data-state={stage.state}>
                    {stage.stateLabel}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="portal-panel" aria-labelledby="portal-updates-title">
          <h2 id="portal-updates-title">Updates from HJMH</h2>
          {job.updates.length === 0 ? (
            <div className="portal-updates-empty">
              <span className="portal-updates-empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5.5 5.75h13A1.75 1.75 0 0 1 20.25 7.5v8.25A1.75 1.75 0 0 1 18.5 17.5H9.4L5.75 20.1V17.5h-.25A1.75 1.75 0 0 1 3.75 15.75V7.5A1.75 1.75 0 0 1 5.5 5.75Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="M8.25 10.25h7.5M8.25 13.25h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <p>No notes yet</p>
              <p>Published notes from HJMH will show here.</p>
            </div>
          ) : (
            <ol className="portal-updates">
              {job.updates.map((update) => (
                <li className="portal-update" data-type={update.type} key={update.id}>
                  <p className="portal-update-type">{update.typeLabel}</p>
                  <time dateTime={update.publishedAt}>{update.publishedLabel}</time>
                  {update.message ? <p>{update.message}</p> : null}
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </>
  );

  if (layout === "page") {
    return <div className="portal-job-detail-body">{body}</div>;
  }

  return <article className="portal-account portal-job-sheet-inner">{body}</article>;
}
