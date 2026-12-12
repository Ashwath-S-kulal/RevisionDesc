import { useRef, useState } from 'react'
import { IconDownload, IconRotate, IconX } from './icons'
import { parseLessonsJson } from '../lib/validate'

const PLACEHOLDER = `{
  "tracks": [
    {
      "id": "sql",
      "label": "SQL",
      "icon": "sql",
      "modules": [
        {
          "id": "joins",
          "title": "Joins",
          "topics": [
            {
              "id": "left-join",
              "title": "LEFT JOIN",
              "summary": "Keep every left row.",
              "concept": "LEFT JOIN keeps every row of the left table…",
              "blocks": [{ "label": "Syntax", "code": "SELECT …" }],
              "watchOut": "…",
              "takeaways": ["…"]
            }
          ]
        }
      ]
    }
  ]
}`

export default function ImportModal({ onClose, onImport, onReset, onDownload, hasCustom }) {
  const [text, setText] = useState('')
  const [error, setError] = useState(null)
  const [ok, setOk] = useState(false)
  const taRef = useRef(null)

  const submit = () => {
    const res = parseLessonsJson(text)
    if (res.error) {
      setError(res.error)
      setOk(false)
      return
    }
    onImport(res.data)
    setOk(true)
    setError(null)
    setTimeout(onClose, 500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 dark:bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Import lessons JSON"
        className="relative flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl dark:shadow-black/60"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 className="text-[14px] font-semibold text-ink">Import lessons JSON</h2>
          <button type="button" onClick={onClose} className="iconbtn justify-center px-2" aria-label="Close">
            <IconX size={14} />
          </button>
        </div>

        <div className="space-y-3 overflow-y-auto px-5 py-4">
          <p className="text-[12.5px] leading-[1.65] text-soft">
            Paste JSON in the same shape as the built-in lessons. Revision statuses survive the
            swap for every topic whose <span className="font-mono text-[11.5px]">id</span> still
            exists.
          </p>

          <textarea
            ref={taRef}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setError(null)
              setOk(false)
            }}
            rows={10}
            spellCheck={false}
            placeholder={PLACEHOLDER}
            className="w-full resize-y rounded-lg border border-line bg-page p-3 font-mono text-[11.5px] leading-[1.7] text-ink outline-none transition-colors placeholder:text-dim/70 focus:border-linestrong"
          />

          {error && (
            <p className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-[12px] leading-[1.6] text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {error}
            </p>
          )}
          {ok && (
            <p className="rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-[12px] text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
              Lessons imported.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              <button type="button" className="iconbtn" onClick={onDownload} title="Download the current lessons as JSON">
                <IconDownload size={13} />
                Current JSON
              </button>
              {hasCustom && (
                <button
                  type="button"
                  className="iconbtn"
                  onClick={() => {
                    onReset()
                    onClose()
                  }}
                  title="Go back to the built-in lessons"
                >
                  <IconRotate size={13} />
                  Built-in
                </button>
              )}
            </div>
            <div className="flex gap-1.5">
              <button type="button" className="iconbtn" onClick={onClose}>
                Cancel
              </button>
              <button
                type="button"
                className="iconbtn-primary disabled:cursor-not-allowed disabled:opacity-40"
                onClick={submit}
                disabled={text.trim() === ''}
              >
                Replace lessons
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
