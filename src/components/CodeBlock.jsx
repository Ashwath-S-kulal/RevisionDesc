import { useEffect, useRef, useState } from 'react'
import { IconCheck, IconCopy, IconEye, IconEyeOff } from './icons'

// --- very small syntax tint: keywords in brand color, comments dim ----------
const SQL_KW = new Set(
  ('SELECT FROM WHERE AND OR NOT IN BETWEEN LIKE ANY ALL INSERT INTO VALUES UPDATE SET DELETE ' +
    'CREATE DROP ALTER TABLE DATABASE TABLES DATABASES IF EXISTS USE PRIMARY FOREIGN KEY REFERENCES ' +
    'DEFAULT CHECK UNIQUE NULL IS ORDER BY ASC DESC LIMIT DISTINCT GROUP HAVING JOIN INNER LEFT RIGHT ' +
    'FULL OUTER ON UNION AS VIEW CASCADE TRUNCATE ADD COLUMN RENAME TO CHANGE MODIFY UNSIGNED ' +
    'COUNT MAX MIN SUM AVG')
    .split(' ')
    .map((w) => w.toUpperCase()),
)

const GIT_KW = new Set(
  'git init status add restore commit log remote push clone branch checkout fetch pull stash revert diff merge rebase touch rm origin main'.split(' '),
)

const MONGO_KW = new Set(
  ('show dbs use show collections createCollection drop dropDatabase insertOne insertMany find findOne ' +
    'updateOne updateMany replaceOne deleteOne deleteMany countDocuments distinct sort limit skip aggregate ' +
    'createIndex getIndexes dropIndex dropIndexes explain startSession getMongo getDatabase withTransaction ' +
    'endSession $set $inc $unset $push $addToSet $pull $gt $gte $lt $lte $ne $in $exists $or $and $match ' +
    '$group $sum $avg $sort $project $unwind $lookup $jsonSchema bsonType required properties validator collMod')
    .split(' ')
    .map((w) => w.toUpperCase()),
)

const PYTHON_KW = new Set(
  ('False None True and as assert async await break class continue def del elif else except finally ' +
    'for from global if import in is lambda nonlocal not or pass raise return try while with yield ' +
    'self cls super staticmethod classmethod property')
    .split(' ')
    .map((w) => w.toUpperCase()),
)

function keywords(lang) {
  if (lang === 'bash') return GIT_KW
  if (lang === 'mongodb') return MONGO_KW
  if (lang === 'python') return PYTHON_KW
  return SQL_KW
}

function Line({ text, lang }) {
  if (lang === 'text') return <div className="whitespace-pre-wrap break-words">{text}</div>

  const marker = lang === 'bash' || lang === 'python' ? '#' : lang === 'mongodb' ? '//' : '--'
  const mongoComment = lang === 'mongodb' ? text.match(/(^|\s)\/\//) : null
  const ci = mongoComment
    ? mongoComment.index + mongoComment[1].length
    : text.indexOf(marker)
  const codePart = ci >= 0 ? text.slice(0, ci) : text
  const comment = ci >= 0 ? text.slice(ci) : null

  const parts = codePart.split(/(\$?[A-Za-z_][A-Za-z0-9_]*)/)
  const spans = parts.map((part, i) =>
    keywords(lang).has(part.toUpperCase()) ||
    (lang === 'bash' && GIT_KW.has(part)) ? (
      <span key={i} className="font-medium text-brand">
        {part}
      </span>
    ) : (
      part
    ),
  )

  return (
    <div className="whitespace-pre">
      {spans}
      {comment && <span className="italic text-dim">{comment}</span>}
    </div>
  )
}

function highlight(code, lang) {
  return code.split('\n').map((line, i) => <Line key={i} text={line} lang={lang} />)
}

// --- clipboard with a fallback for non-secure contexts ----------------------
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    document.body.removeChild(ta)
    return ok
  }
}

export default function CodeBlock({ label, code, lang = 'sql', hidden = false }) {
  const [revealed, setRevealed] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  const shown = hidden ? revealed : true

  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopy = async () => {
    const ok = await copyText(code)
    setCopied(ok)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  const smallBtn =
    'inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-surface px-2 text-[11px] font-medium text-soft transition-colors hover:border-linestrong hover:text-ink'

  return (
    <section className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-dim">
          {label}
        </span>
        <div className="flex items-center gap-1.5">
          {hidden && (
            <button
              type="button"
              className={smallBtn}
              onClick={() => setRevealed((v) => !v)}
              title={shown ? 'Hide again (self-test)' : 'Reveal — did you recall it?'}
            >
              {shown ? <IconEyeOff size={13} /> : <IconEye size={13} />}
              {shown ? 'Hide' : 'Reveal'}
            </button>
          )}
          <button type="button" className={smallBtn} onClick={onCopy} title="Copy to clipboard">
            {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {shown ? (
        <pre
          className={`overflow-x-auto px-4 pb-4 pt-2 font-mono text-[12.5px] leading-[1.7] text-ink ${
            lang === 'text' ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
          }`}
        >
          <code>{highlight(code, lang)}</code>
        </pre>
      ) : (
        <div className="mx-4 mb-4 mt-2 flex min-h-16 items-center justify-center rounded-lg border border-dashed border-line bg-raised/60 px-4 text-center text-[12px] text-dim">
          Hidden — recall it in your head, then hit Reveal.
        </div>
      )}
    </section>
  )
}
