import { useEffect, useMemo, useRef, useState } from 'react'
import { defaultLessons, topicHaystack, trackTopics } from './data/lessons'
import { usePersistentState } from './hooks/usePersistentState'
import TopBar from './components/TopBar'
import Sidebar, { CollapsedRail } from './components/Sidebar'
import TopicView from './components/TopicView'
import HomeView from './components/HomeView'
import ImportModal from './components/ImportModal'
import cnPdfUrl from '../pdfs/cn.pdf'

export default function App() {
  // Persisted state -----------------------------------------------------------
  const [theme, setTheme] = usePersistentState('revdesk.theme', 'light')
  const [focus, setFocus] = usePersistentState('revdesk.focus', false)
  const [collapsed, setCollapsed] = usePersistentState('revdesk.rail', false)
  const [sidebarWidth, setSidebarWidth] = usePersistentState('revdesk.sidebarWidth', 272)
  const [trackId, setTrackId] = usePersistentState('revdesk.track', 'sql')
  const [activeId, setActiveId] = usePersistentState('revdesk.active', null)
  const [statuses, setStatuses] = usePersistentState('revdesk.progress', {})
  const [customLessons, setCustomLessons] = usePersistentState('revdesk.custom', null)

  // Session state -------------------------------------------------------------
  const [query, setQuery] = useState('')
  const [drawer, setDrawer] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [cnOpen, setCnOpen] = useState(false)
  const [hiddenAll, setHiddenAll] = useState({}) // per-topic "Hide answers" toggles
  const searchRef = useRef(null)
  const resizeStart = useRef(null)

  const resizeSidebar = (event) => {
    if (!resizeStart.current) return
    const width = resizeStart.current.width + event.clientX - resizeStart.current.x
    setSidebarWidth(Math.min(420, Math.max(220, width)))
  }

  const lessons = useMemo(
    () =>
      customLessons && Array.isArray(customLessons.tracks) && customLessons.tracks.length > 0
        ? customLessons
        : defaultLessons,
    [customLessons],
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Derived data ---------------------------------------------------------------
  const lookup = useMemo(() => {
    const map = new Map()
    for (const track of lessons.tracks)
      for (const module of track.modules)
        for (const topic of module.topics) map.set(topic.id, { track, module, topic })
    return map
  }, [lessons])

  const active = activeId ? lookup.get(activeId) : null

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const out = []
    for (const track of lessons.tracks)
      for (const module of track.modules)
        for (const topic of module.topics)
          if (topicHaystack(topic).includes(q)) out.push({ track, module, topic })
    return out
  }, [lessons, query])

  const counts = useMemo(() => {
    const topics = lessons.tracks.flatMap((t) => t.modules.flatMap((m) => m.topics))
    return {
      total: topics.length,
      confident: topics.filter((t) => statuses[t.id] === 'Confident').length,
    }
  }, [lessons, statuses])

  // Actions --------------------------------------------------------------------
  const cycleStatus = (id, next) => setStatuses((s) => ({ ...s, [id]: next }))

  const selectTopic = (id) => {
    const hit = lookup.get(id)
    if (hit) setTrackId(hit.track.id)
    setActiveId(id)
    setDrawer(false)
  }

  const navigateHome = () => {
    setActiveId(null)
    setQuery('')
    setDrawer(false)
    setFocus(false)
  }

  const startTrack = (track) => {
    const flat = trackTopics(track)
    const firstOpen = flat.find((x) => statuses[x.topic.id] !== 'Confident') || flat[0]
    if (firstOpen) selectTopic(firstOpen.topic.id)
  }

  const nav = useMemo(() => {
    if (!active) return { prev: null, next: null }
    const flat = trackTopics(active.track)
    const i = flat.findIndex((x) => x.topic.id === active.topic.id)
    return {
      prev: i > 0 ? flat[i - 1] : null,
      next: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null,
    }
  }, [active])

  const hideAnswers = focus || !!hiddenAll[activeId]
  const toggleHideAnswers = () => setHiddenAll((m) => ({ ...m, [activeId]: !m[activeId] }))

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(lessons, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'revision-desk-lessons.json'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  // Keyboard shortcuts -----------------------------------------------------------
  useEffect(() => {
    const onKey = (e) => {
      const t = e.target
      const typing =
        t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
      if (e.key === '/' && !typing) {
        e.preventDefault()
        searchRef.current?.focus()
      } else if ((e.key === 'f' || e.key === 'F') && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setFocus((v) => !v)
      } else if (e.key === 'Escape') {
        if (cnOpen) setCnOpen(false)
        else if (importOpen) setImportOpen(false)
        else if (drawer) setDrawer(false)
        else if (query) setQuery('')
        else if (focus) setFocus(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cnOpen, importOpen, drawer, query, focus, setFocus])

  const currentTrack = lessons.tracks.find((t) => t.id === trackId) || lessons.tracks[0]

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <TopBar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        focus={focus}
        onToggleFocus={() => setFocus((v) => !v)}
        query={query}
        onQueryChange={setQuery}
        searchRef={searchRef}
        onOpenDrawer={() => {
          if (active) setDrawer(true)
        }}
        onOpenImport={() => setImportOpen(true)}
        hasCustom={!!customLessons}
        counts={counts}
        matches={matches}
        onSelectTopic={selectTopic}
        onNavigateHome={navigateHome}
      />

      <div className="flex min-h-0 flex-1">
        {focus || !active ? null : collapsed ? (
          <CollapsedRail
            tracks={lessons.tracks}
            trackId={currentTrack.id}
            onSetTrack={(id) => {
              setTrackId(id)
              setCollapsed(false)
            }}
            onExpand={() => setCollapsed(false)}
          />
        ) : (
          <Sidebar
            tracks={lessons.tracks}
            trackId={currentTrack.id}
            width={sidebarWidth}
            onSetTrack={setTrackId}
            activeId={activeId}
            onSelectTopic={selectTopic}
            statuses={statuses}
            onCollapse={() => setCollapsed(true)}
            drawerOpen={drawer}
            onCloseDrawer={() => setDrawer(false)}
          />
        )}

        {!focus && active && !collapsed && (
          <div
            role="separator"
            aria-label="Resize topic sidebar"
            aria-controls="topic-sidebar"
            aria-orientation="vertical"
            aria-valuemin={220}
            aria-valuemax={420}
            aria-valuenow={sidebarWidth}
            tabIndex={0}
            title="Drag to resize sidebar; use left and right arrow keys"
            className="group hidden w-2 shrink-0 cursor-col-resize touch-none items-center justify-center outline-none md:flex"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              resizeStart.current = { x: event.clientX, width: sidebarWidth }
            }}
            onPointerMove={resizeSidebar}
            onPointerUp={() => {
              resizeStart.current = null
            }}
            onPointerCancel={() => {
              resizeStart.current = null
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault()
                setSidebarWidth((width) =>
                  Math.min(420, Math.max(220, width + (event.key === 'ArrowRight' ? 16 : -16))),
                )
              } else if (event.key === 'Home') {
                event.preventDefault()
                setSidebarWidth(220)
              } else if (event.key === 'End') {
                event.preventDefault()
                setSidebarWidth(420)
              }
            }}
          >
            <span className="h-8 w-0.5 rounded-full bg-line transition-colors group-hover:bg-brand/50 group-focus-visible:bg-brand" />
          </div>
        )}

        <main key={activeId} className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          {active ? (
            <TopicView
              track={active.track}
              module={active.module}
              topic={active.topic}
              status={statuses[active.topic.id] || 'Unseen'}
              onCycleStatus={(next) => cycleStatus(active.topic.id, next)}
              hideAnswers={hideAnswers}
              onToggleHideAnswers={toggleHideAnswers}
              focus={focus}
              prev={nav.prev}
              next={nav.next}
              onNavigate={selectTopic}
            />
          ) : (
            <HomeView
              lessons={lessons}
              statuses={statuses}
              activeId={activeId}
              onSelectTopic={selectTopic}
              onStartTrack={startTrack}
              onOpenCn={() => setCnOpen(true)}
            />
          )}
        </main>
      </div>

      {importOpen && (
        <ImportModal
          onClose={() => setImportOpen(false)}
          onImport={(data) => setCustomLessons(data)}
          onReset={() => setCustomLessons(null)}
          onDownload={downloadJson}
          hasCustom={!!customLessons}
        />
      )}

      {cnOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-page">
          <header className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-surface px-4">
            <h1 className="text-[13px] font-semibold text-ink">CN Notes</h1>
            <div className="flex items-center gap-2">
              <a
                href={cnPdfUrl}
                target="_blank"
                rel="noreferrer"
                className="iconbtn"
              >
                Open in browser
              </a>
              <button
                type="button"
                className="iconbtn"
                onClick={() => setCnOpen(false)}
                aria-label="Close CN notes"
              >
                Close
              </button>
            </div>
          </header>
          <embed
            src={cnPdfUrl}
            title="CN Notes"
            type="application/pdf"
            className="h-full w-full flex-1 border-0 bg-white"
          />
        </div>
      )}
    </div>
  )
}
