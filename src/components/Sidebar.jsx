import { STATUS_META } from './StatusBadge'
import { IconPanel, IconX, TrackIcon } from './icons'

function statusDot(status) {
  const meta = STATUS_META[status || 'Unseen']
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${meta.dot}`} />
}

function moduleCounts(module, statuses) {
  const total = module.topics.length
  const confident = module.topics.filter((t) => statuses[t.id] === 'Confident').length
  const reviewing = module.topics.filter((t) => statuses[t.id] === 'Reviewing').length
  return { total, confident, reviewing }
}

function trackCounts(track, statuses) {
  const topics = track.modules.flatMap((m) => m.topics)
  return {
    total: topics.length,
    confident: topics.filter((t) => statuses[t.id] === 'Confident').length,
    reviewing: topics.filter((t) => statuses[t.id] === 'Reviewing').length,
  }
}

function TopicRow({ track, module, topic, activeId, onSelect }) {
  const active = topic.id === activeId
  return (
    <button
      type="button"
      onClick={() => onSelect(topic.id)}
      className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] transition-colors ${
        active ? 'bg-raised font-medium text-ink' : 'text-soft hover:bg-page hover:text-ink'
      }`}
    >
      {statusDot(topic._status)}
      <span className="truncate">{topic.title}</span>
    </button>
  )
}

// Shared rail body: track switcher + module/topic tree + status legend.
function RailContent({ tracks, trackId, onSetTrack, activeId, onSelectTopic, statuses }) {
  const track = tracks.find((t) => t.id === trackId) || tracks[0]
  const counts = trackCounts(track, statuses)

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Track switcher */}
      <div className="mx-3 mt-3 grid grid-cols-3 gap-1 rounded-lg border border-line bg-page p-1">
        {tracks.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onSetTrack(t.id)}
            className={`flex h-8 items-center justify-center gap-1.5 rounded-md text-[12px] font-semibold transition-colors ${
              t.id === track.id ? 'border border-line bg-surface text-ink' : 'text-dim hover:text-soft'
            }`}
          >
            <TrackIcon icon={t.icon} size={13} />
            {t.label}
          </button>
        ))}
      </div>

      <p className="mx-4 mt-2.5 flex items-center gap-2 font-mono text-[10.5px] text-dim">
        <span>{counts.confident}/{counts.total} confident</span>
        {counts.reviewing > 0 && (
          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {counts.reviewing} to review
          </span>
        )}
      </p>

      {/* Module / topic tree */}
      <nav className="mt-2 min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {track.modules.map((module) => {
          const c = moduleCounts(module, statuses)
          return (
            <div key={module.id} className="mt-4 first:mt-2">
              <div className="flex items-baseline justify-between px-2">
                <span className="overline-label">{module.title}</span>
                <span className="font-mono text-[10px] text-dim">
                  {c.confident}/{c.total}
                </span>
              </div>
              <div className="mt-1 space-y-0.5">
                {module.topics.map((topic) => (
                  <TopicRow
                    key={topic.id}
                    track={track}
                    module={module}
                    topic={{ ...topic, _status: statuses[topic.id] }}
                    activeId={activeId}
                    onSelect={onSelectTopic}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </nav>

      {/* Legend */}
      <div className="border-t border-line px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-dim">
          {['Unseen', 'Reviewing', 'Confident'].map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              {statusDot(s)}
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// Collapsed desktop rail: icons only.
function CollapsedRail({ tracks, trackId, onSetTrack, onExpand }) {
  return (
    <div className="flex w-[3.25rem] shrink-0 flex-col items-center border-r border-line bg-surface py-3">
      <button
        type="button"
        onClick={onExpand}
        className="iconbtn justify-center border-transparent px-0 text-dim hover:text-ink"
        title="Expand rail"
      >
        <TrackIcon icon={tracks.find((t) => t.id === trackId)?.icon || 'sql'} size={15} />
      </button>
      <div className="mt-2 space-y-1 border-t border-line pt-2">
        {tracks.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onSetTrack(t.id)}
            title={`${t.label} — click to switch & expand`}
            className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors ${
              t.id === trackId ? 'bg-raised text-ink' : 'text-dim hover:bg-page hover:text-soft'
            }`}
          >
            <TrackIcon icon={t.icon} size={15} />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Sidebar({
  tracks,
  trackId,
  width,
  onSetTrack,
  activeId,
  onSelectTopic,
  statuses,
  onCollapse,
  drawerOpen,
  onCloseDrawer,
}) {
  const selectAndClose = (id) => {
    onSelectTopic(id)
    onCloseDrawer()
  }

  return (
    <>
      {/* Desktop: static rail (hidden entirely in Focus mode by the parent) */}
      <aside
        id="topic-sidebar"
        className="hidden min-h-0 min-w-0 shrink-0 flex-col border-r border-line bg-surface md:flex"
        style={{ width }}
      >
        <div className="flex items-center justify-between pl-4 pr-3 pt-4">
          <span className="overline-label">Topics</span>
          <button
            type="button"
            onClick={onCollapse}
            className="iconbtn justify-center px-2"
            title="Collapse rail (topics move to the icon strip)"
          >
            <IconPanel size={14} />
          </button>
        </div>
        <RailContent
          tracks={tracks}
          trackId={trackId}
          onSetTrack={onSetTrack}
          activeId={activeId}
          onSelectTopic={onSelectTopic}
          statuses={statuses}
        />
      </aside>

      {/* Mobile: off-canvas drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/35" onClick={onCloseDrawer} />
          <div className="absolute bottom-0 left-0 top-0 flex w-[85vw] max-w-[22rem] flex-col border-r border-line bg-surface">
            <div className="flex items-center justify-between px-4 pt-4">
              <span className="overline-label">Topics</span>
              <button
                type="button"
                onClick={onCloseDrawer}
                className="iconbtn justify-center px-2"
                aria-label="Close"
              >
                <IconX size={14} />
              </button>
            </div>
            <RailContent
              tracks={tracks}
              trackId={trackId}
              onSetTrack={onSetTrack}
              activeId={activeId}
              onSelectTopic={selectAndClose}
              statuses={statuses}
            />
          </div>
        </div>
      )}
    </>
  )
}

export { CollapsedRail }
