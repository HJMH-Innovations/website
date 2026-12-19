import {
  portalProgressSteps,
  progressStateFromStatus,
} from "@/lib/portal-labels";

export function JobProgressBar({ status }: { status: string }) {
  return (
    <ol className="portal-progress" aria-label="Job status">
      {portalProgressSteps.map((step, index) => {
        const state = progressStateFromStatus(status, index);
        return (
          <li
            key={step.key}
            data-state={state}
            data-step={String(index)}
            aria-current={state === "active" || state === "hold" ? "step" : undefined}
          >
            <span className="portal-progress-track" />
            <span className="portal-progress-label">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
