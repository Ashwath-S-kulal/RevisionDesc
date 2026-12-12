import { IconChevronDown } from './icons'
import { STATUS_ORDER } from '../data/lessons'

const META = {
  Unseen: {
    dot: 'bg-zinc-400 dark:bg-zinc-600',
    cls: 'border-line text-soft',
  },
  Reviewing: {
    dot: 'bg-amber-500',
    cls: 'border-amber-300/70 bg-amber-50 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-400',
  },
  Confident: {
    dot: 'bg-emerald-500',
    cls: 'border-emerald-300/70 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400',
  },
}

export default function StatusBadge({ status = 'Unseen', onCycle, size = 'md' }) {
  const meta = META[status] || META.Unseen
  const next = STATUS_ORDER[(STATUS_ORDER.indexOf(status) + 1) % STATUS_ORDER.length]
  const cls =
    size === 'sm'
      ? 'inline-flex h-6 items-center gap-1.5 rounded-md border px-1.5 text-[11px] font-medium'
      : 'inline-flex h-8 items-center gap-2 rounded-md border px-2.5 text-[12px] font-medium'

  return (
    <button
      type="button"
      className={`${cls} transition-colors ${meta.cls}`}
      onClick={() => onCycle(next)}
      title={`Revision status: ${status} — click to set “${next}”`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {status}
      <IconChevronDown size={12} className="opacity-50" />
    </button>
  )
}

export { META as STATUS_META }
