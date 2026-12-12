import CodeBlock from './CodeBlock'
import StatusBadge from './StatusBadge'
import { IconArrowRight, IconChevronLeft, IconChevronRight, IconEye, IconEyeOff } from './icons'

function Card({ label, accent = false, children }) {
  return (
    <section
      className={`rounded-xl border p-4 md:p-5 ${
        accent
          ? 'border-amber-300/70 bg-amber-50/70 dark:border-amber-400/25 dark:bg-amber-400/[0.06]'
          : 'border-line bg-surface'
      }`}
    >
      <p className={`overline-label ${accent ? 'text-amber-700 dark:text-amber-400' : ''}`}>{label}</p>
      <div className="mt-2">{children}</div>
    </section>
  )
}

export default function TopicView({
  track,
  module,
  topic,
  status,
  onCycleStatus,
  hideAnswers,
  onToggleHideAnswers,
  focus,
  prev,
  next,
  onNavigate,
}) {
  return (
    <article className="w-full px-4 py-6 sm:px-6 md:px-8 md:py-9 xl:px-10">
      {/* Breadcrumb */}
      <p className="font-mono text-[11px] text-dim">
        {track.label} <span className="mx-1 text-dim/60">/</span> {module.title}
      </p>

      <h1 className="mt-2 text-[22px] font-semibold tracking-tight text-ink md:text-2xl">
        {topic.title}
      </h1>
      {topic.summary && <p className="mt-1.5 text-[14px] text-soft">{topic.summary}</p>}

      {/* Controls */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <StatusBadge status={status} onCycle={onCycleStatus} />
        {!focus && (
          <button
            type="button"
            className="iconbtn"
            onClick={onToggleHideAnswers}
            title="Hide every code block on this card — recall each one, then reveal"
          >
            {hideAnswers ? <IconEye size={14} /> : <IconEyeOff size={14} />}
            {hideAnswers ? 'Show answers' : 'Hide answers'}
          </button>
        )}
        {focus && (
          <span className="text-[11px] text-dim">
            Recall mode on — answers are hidden until you reveal them.
          </span>
        )}
      </div>

      {/* Concept-first card stack */}
      <div className="mt-6 space-y-4">
        {topic.concept && (
          <Card label="Concept">
            <p className="text-[13.5px] leading-[1.75] text-ink">{topic.concept}</p>
          </Card>
        )}

        {(topic.blocks || []).map((block, i) => (
          <CodeBlock
            key={i}
            label={block.label}
            code={block.code}
            lang={track.id === 'git' ? 'bash' : 'sql'}
            hidden={hideAnswers}
          />
        ))}

        {topic.watchOut && (
          <Card label="Watch out · common slip" accent>
            <p className="text-[13px] leading-[1.7] text-ink">{topic.watchOut}</p>
          </Card>
        )}

        {topic.takeaways && topic.takeaways.length > 0 && (
          <Card label="Key takeaways" accent={focus}>
            <ul className="space-y-1.5">
              {topic.takeaways.map((t, i) => (
                <li key={i} className="flex gap-2.5 text-[13px] leading-[1.65] text-ink">
                  <span className={`mt-[7px] h-1 w-1 shrink-0 rounded-full ${focus ? 'bg-amber-500' : 'bg-dim'}`} />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Prev / next */}
      <nav className="mt-10 flex items-stretch justify-between gap-3 border-t border-line pt-5">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev.topic.id)}
            className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-left transition-colors hover:border-linestrong"
          >
            <IconChevronLeft size={14} className="shrink-0 text-dim group-hover:text-soft" />
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-dim">
                Previous
              </span>
              <span className="block truncate text-[12.5px] font-medium text-ink">{prev.topic.title}</span>
            </span>
          </button>
        ) : (
          <span className="flex-1" />
        )}
        {next ? (
          <button
            type="button"
            onClick={() => onNavigate(next.topic.id)}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-right transition-colors hover:border-linestrong"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-dim">
                Next
              </span>
              <span className="block truncate text-[12.5px] font-medium text-ink">{next.topic.title}</span>
            </span>
            <IconArrowRight size={14} className="shrink-0 text-dim group-hover:text-soft" />
          </button>
        ) : (
          <span className="flex-1" />
        )}
      </nav>
    </article>
  )
}
