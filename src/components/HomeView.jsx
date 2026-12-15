import { STATUS_META } from './StatusBadge'
import { IconArrowRight, TrackIcon } from './icons'

function dot(status) {
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_META[status || 'Unseen'].dot}`} />
}

export default function HomeView({
  lessons,
  statuses,
  activeId,
  onSelectTopic,
  onStartTrack,
  onOpenCn,
}) {
  const allTopics = lessons.tracks.flatMap((t) => t.modules.flatMap((m) => m.topics))
  const confident = allTopics.filter((t) => statuses[t.id] === 'Confident').length
  const reviewing = allTopics.filter((t) => statuses[t.id] === 'Reviewing').length
  const lastActive = allTopics.find((t) => t.id === activeId)

  return (
    <div className="w-full px-4 py-6 sm:px-6 md:px-8 md:py-9 xl:px-10">
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-7 lg:p-8">
        <p className="overline-label">Revision desk</p>
        <h1 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-tight text-ink md:text-[34px]">
          SQL, Git, MongoDB and Python, in short cards.
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-[1.7] text-soft">
          Plain-English concepts, copy-ready commands, and a recall switch for self-testing. Built
          for quick revision — not for reading cover to cover.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {lessons.tracks.map((t) => (
            <button
              key={t.id}
              type="button"
              className="iconbtn-primary"
              onClick={() => onStartTrack(t)}
            >
              Start {t.label}
              <IconArrowRight size={13} />
            </button>
          ))}
          {lastActive && (
            <button type="button" className="iconbtn" onClick={() => onSelectTopic(lastActive.id)}>
              Resume: {lastActive.title}
            </button>
          )}
          <button type="button" className="iconbtn-primary" onClick={onOpenCn}>
            Open CN Notes
            <IconArrowRight size={13} />
          </button>
        </div>

        <p className="mt-4 font-mono text-[11px] text-dim">
          {confident}/{allTopics.length} confident
          {reviewing > 0 && ` · ${reviewing} need another pass`}
        </p>
      </div>

      {/* Track sections */}
      <div className="mt-10 space-y-9">
        {lessons.tracks.map((track) => {
          const topics = track.modules.flatMap((m) => m.topics)
          const c = topics.filter((t) => statuses[t.id] === 'Confident').length
          return (
            <section key={track.id}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface text-soft">
                  <TrackIcon icon={track.icon} size={14} />
                </span>
                <h2 className="text-[15px] font-semibold tracking-tight text-ink">{track.label}</h2>
                <span className="font-mono text-[11px] text-dim">
                  {c}/{topics.length}
                </span>
                {track.source && (
                  <a
                    href={track.source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto text-[11px] text-dim underline underline-offset-2 transition-colors hover:text-soft"
                  >
                    {track.source.label}
                  </a>
                )}
              </div>

              <div className="mt-3.5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {track.modules.map((module) => (
                  <div key={module.id} className="rounded-xl border border-line bg-surface p-4">
                    <p className="overline-label">{module.title}</p>
                    <div className="mt-2 space-y-0.5">
                      {module.topics.map((topic) => {
                        const active = topic.id === activeId
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => onSelectTopic(topic.id)}
                            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] transition-colors ${
                              active
                                ? 'bg-raised font-medium text-ink'
                                : 'text-soft hover:bg-page hover:text-ink'
                            }`}
                          >
                            {dot(statuses[topic.id])}
                            <span className="truncate">{topic.title}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {/* Footer hints */}
      <footer className="mt-12 space-y-1.5 border-t border-line pt-5 text-[12px] leading-[1.7] text-dim">
        <p>
          Shortcuts: <span className="kbd">/</span> search · <span className="kbd">F</span> focus
          mode · <span className="kbd">Esc</span> back out.
        </p>
        <p>
          Statuses and themes are saved in your browser. Use the Import button to paste your own
          lessons as JSON — ids keep your progress intact.
        </p>
      </footer>
    </div>
  )
}
