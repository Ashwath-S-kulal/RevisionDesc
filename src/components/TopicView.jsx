
import CodeBlock from './CodeBlock'
import StatusBadge from './StatusBadge'
import { IconArrowRight, IconChevronLeft, IconChevronRight, IconEye, IconEyeOff } from './icons'

function Card({ label, accent = false, children }) {
  return (
    <section
      className={`rounded-xl border p-4 md:p-5 my-5 ${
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

function getCheatsheetSections(text) {
  const lines = text.split('\n')
  const starts = []

  for (let i = 0; i < lines.length - 1; i += 1) {
    if (/^\d+\.\s/.test(lines[i]) && /^-+$/.test(lines[i + 1])) {
      starts.push({ index: i, title: lines[i].replace(/^\d+\.\s*/, '') })
    } else if (lines[i] === 'DSA STUDY ORDER' && /^-+$/.test(lines[i + 1])) {
      starts.push({ index: i, title: lines[i] })
    }
  }

  return starts.map((section, index) => {
    const end = starts[index + 1]?.index ?? lines.length
    return {
      id: `cheatsheet-section-${index + 1}`,
      title: section.title,
      content: lines.slice(section.index + 2, end).join('\n').trimEnd(),
    }
  })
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
  const cheatsheetSections =
    topic.layout === 'cheatsheet' ? getCheatsheetSections(topic.blocks?.[0]?.code || '') : []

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

      {topic.layout === 'cheatsheet' ? (
        <>
          <section className="mt-6 rounded-xl border border-line bg-surface p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[13px] font-semibold text-ink">Quick navigation</h2>
                <p className="mt-0.5 text-[11.5px] text-dim">Jump to a section or copy its reference card.</p>
              </div>
              <span className="rounded-full border border-line bg-page px-2.5 py-1 font-mono text-[10px] text-dim">
                {cheatsheetSections.length} sections
              </span>
            </div>
            <nav aria-label="Cheatsheet sections" className="mt-3 flex flex-wrap gap-2">
              {cheatsheetSections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="rounded-full border border-line bg-page px-2.5 py-1 text-[11px] text-soft transition-colors hover:border-linestrong hover:text-ink"
                >
                  {String(index + 1).padStart(2, '0')} · {section.title}
                </a>
              ))}
            </nav>
          </section>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {cheatsheetSections.map((section, index) => (
              <div key={section.id} id={section.id} className="min-w-0 scroll-mt-20">
                <CodeBlock
                  label={`${String(index + 1).padStart(2, '0')} · ${section.title}`}
                  code={section.content}
                  lang="text"
                  hidden={hideAnswers}
                />
              </div>
            ))}
          </div>
        </>
      ) : (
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
              lang={block.lang || (track.id === 'git' ? 'bash' : track.id === 'mongodb' ? 'mongodb' : track.id === 'oops' ? 'python' : 'sql')}
              hidden={hideAnswers}
            />
          ))}
        </div>
      )}

      <div className={topic.layout === 'cheatsheet' ? 'mt-4 space-y-4' : ''}>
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
