import { useEffect, useRef } from 'react'
import {
  IconMenu,
  IconMoon,
  IconSearch,
  IconSun,
  IconTarget,
  IconUpload,
  IconX,
  TrackIcon,
} from './icons'

function matchTitle(t) {
  return t.title
}

export default function TopBar({
  theme,
  onToggleTheme,
  focus,
  onToggleFocus,
  query,
  onQueryChange,
  searchRef,
  onOpenDrawer,
  onOpenImport,
  hasCustom,
  counts,
  onSelectTopic,
  onNavigateHome,
  matches,
}) {
  const boxRef = useRef(null)

  // Close the results dropdown when clicking outside of it.
  useEffect(() => {
    if (!query) return
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) onQueryChange('')
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [query, onQueryChange])

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && matches.length > 0) {
      onSelectTopic(matches[0].topic.id)
      onQueryChange('')
    }
    if (e.key === 'Escape') onQueryChange('')
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full shrink-0 items-center gap-2 border-b border-line bg-page/85 px-3 backdrop-blur md:gap-3 md:px-4">
      {!focus && (
        <button
          type="button"
          className="iconbtn px-2 md:hidden"
          onClick={onOpenDrawer}
          aria-label="Open topic rail"
        >
          <IconMenu size={15} />
        </button>
      )}

      {/* Brand */}
      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-baseline gap-2 text-left"
          aria-label="Go to home"
        >
          <span className="text-[13px] font-semibold tracking-tight text-ink">Revision Desk</span>
          <span className="hidden text-[10px] uppercase tracking-[0.14em] text-dim lg:inline">
            SQL × Git
          </span>
        </button>
      </div>

      {!focus && (
        <>
          {/* Instant search + results dropdown */}
          <div ref={boxRef} className="relative ml-1 min-w-0 flex-1 md:mx-2">
            <IconSearch size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-dim" />
            <input
              id="topic-search"
              ref={searchRef}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search topics, commands, syntax…"
              className="h-9 w-full rounded-md border border-line bg-surface pl-8 pr-10 text-[13px] text-ink outline-none transition-colors placeholder:text-dim focus:border-linestrong"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-dim hover:text-soft"
                aria-label="Clear search"
              >
                <IconX size={14} />
              </button>
            ) : (
              <span className="kbd absolute right-2 top-1/2 -translate-y-1/2">/</span>
            )}

            {query.trim() !== '' && (
              <div className="absolute left-0 right-0 top-full z-40 mt-2 max-h-80 overflow-y-auto rounded-lg border border-line bg-surface p-1.5 shadow-lg dark:shadow-black/40">
                {matches.length === 0 ? (
                  <p className="px-2.5 py-3 text-[12.5px] text-dim">
                    No matches for “{query.trim()}”.
                  </p>
                ) : (
                  matches.slice(0, 9).map(({ track, module, topic }) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => {
                        onSelectTopic(topic.id)
                        onQueryChange('')
                      }}
                      className="block w-full rounded-md px-2.5 py-2 text-left transition-colors hover:bg-raised"
                    >
                      <span className="flex items-center gap-2">
                        <span className="truncate text-[13px] font-medium text-ink">
                          {matchTitle(topic)}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-dim">
                          {track.label}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-[11.5px] text-dim">
                        {module.title}
                        {topic.summary ? ` · ${topic.summary}` : ''}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right cluster */}
          <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
            <span className="hidden font-mono text-[11px] text-dim xl:inline">
              {counts.confident}/{counts.total} confident
            </span>
            {hasCustom && (
              <button
                type="button"
                onClick={onOpenImport}
                className="iconbtn hidden border-brand/40 text-brand sm:inline-flex sm:hover:text-brand"
                title="Custom lessons are active — click to manage"
              >
                Custom notes
              </button>
            )}
            <button type="button" onClick={onOpenImport} className="iconbtn" title="Import / paste lessons JSON">
              <IconUpload size={14} />
              <span className="hidden sm:inline">Import</span>
            </button>
            <button
              type="button"
              onClick={onToggleFocus}
              className="iconbtn"
              title="Focus / Revision mode (F) — hides chrome, hides answers, highlights takeaways"
            >
              <IconTarget size={14} />
              <span className="hidden md:inline">Focus</span>
            </button>
          </div>
        </>
      )}

      {focus && (
        <div className="flex flex-1 items-center justify-end gap-2">
          <span className="inline-flex h-7 items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50 px-3 text-[11px] font-medium text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-400">
            <IconTarget size={12} />
            Focus mode · press F or Esc to exit
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={onToggleTheme}
        className="iconbtn justify-center px-2"
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark zinc theme'}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <IconSun size={15} /> : <IconMoon size={15} />}
      </button>
    </header>
  )
}
