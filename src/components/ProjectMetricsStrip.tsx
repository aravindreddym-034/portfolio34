import { ProjectMetric } from '@/types/project'

interface ProjectMetricsStripProps {
  metrics?: ProjectMetric[]
  className?: string
}

/**
 * Renders up to three key quantitative metrics in a hairline-divided ledger bar.
 */
export const ProjectMetricsStrip = ({
  metrics,
  className = '',
}: ProjectMetricsStripProps) => {
  if (!metrics || metrics.length === 0) return null

  return (
    <dl
      className={`grid grid-cols-3 divide-x divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] ${className}`}
    >
      {metrics.slice(0, 3).map((metric) => (
        <div key={metric.label} className="px-3.5 sm:px-5 py-3.5 sm:py-4 min-w-0">
          <dt className="text-[11px] sm:text-xs text-[var(--ink-muted)] truncate">
            {metric.label}
          </dt>
          <dd className="text-base sm:text-xl font-semibold tracking-tight text-[var(--ink-primary)] tabular-nums truncate mt-0.5">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
