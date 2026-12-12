// Validates and normalizes a pasted lessons JSON document.
// Returns { data } on success or { error } with a human-readable message.

function topicFrom(t, where) {
  if (!t || typeof t !== 'object') return { error: `${where} must be an object.` }
  if (!t.id || typeof t.id !== 'string') return { error: `${where}.id must be a non-empty string.` }
  if (!t.title || typeof t.title !== 'string') return { error: `${where}.title must be a non-empty string.` }
  if (t.blocks !== undefined && !Array.isArray(t.blocks))
    return { error: `${where}.blocks must be an array.` }

  const blocks = (t.blocks || []).map((b, bi) => {
    if (!b || typeof b !== 'object') return { error: `${where}.blocks[${bi}] must be an object.` }
    if (typeof b.code !== 'string') return { error: `${where}.blocks[${bi}].code must be a string.` }
    return { label: b.label || 'Code', code: b.code }
  })
  for (const b of blocks) if (b.error) return b

  if (t.takeaways !== undefined && !Array.isArray(t.takeaways))
    return { error: `${where}.takeaways must be an array of strings.` }

  return {
    topic: {
      id: t.id,
      title: t.title,
      summary: t.summary || t.oneLiner || '',
      concept: t.concept || '',
      blocks,
      watchOut: t.watchOut || null,
      takeaways: (t.takeaways || []).map(String),
    },
  }
}

export function validateLessons(raw) {
  // Accept either { tracks: [...] } or a bare array of tracks.
  const doc = Array.isArray(raw) ? { tracks: raw } : raw
  if (!doc || typeof doc !== 'object' || Array.isArray(doc))
    return { error: 'Root must be an object like { "tracks": [ … ] } — or a bare array of tracks.' }
  if (!Array.isArray(doc.tracks) || doc.tracks.length === 0)
    return { error: '"tracks" must be a non-empty array.' }

  const seenTracks = new Set()
  const seenTopics = new Set()
  const tracks = []

  for (const [ti, t] of doc.tracks.entries()) {
    const where = `tracks[${ti}]`
    if (!t || typeof t !== 'object') return { error: `${where} must be an object.` }
    if (!t.id || typeof t.id !== 'string') return { error: `${where}.id must be a non-empty string.` }
    if (seenTracks.has(t.id)) return { error: `Duplicate track id "${t.id}".` }
    if (!Array.isArray(t.modules)) return { error: `${where}.modules must be an array.` }
    seenTracks.add(t.id)

    const modules = []
    for (const [mi, m] of t.modules.entries()) {
      const mw = `${where}.modules[${mi}]`
      if (!m || typeof m !== 'object') return { error: `${mw} must be an object.` }
      if (!m.id || typeof m.id !== 'string') return { error: `${mw}.id must be a non-empty string.` }
      if (!m.title || typeof m.title !== 'string') return { error: `${mw}.title must be a non-empty string.` }
      if (!Array.isArray(m.topics)) return { error: `${mw}.topics must be an array.` }

      const topics = []
      for (const [xi, x] of m.topics.entries()) {
        const res = topicFrom(x, `${mw}.topics[${xi}]`)
        if (res.error) return { error: res.error }
        if (seenTopics.has(res.topic.id))
          return { error: `Duplicate topic id "${res.topic.id}" — ids must be unique across all tracks.` }
        seenTopics.add(res.topic.id)
        topics.push(res.topic)
      }
      modules.push({ id: m.id, title: m.title, topics })
    }

    tracks.push({
      id: t.id,
      label: t.label || t.id,
      icon: t.icon === 'git' ? 'git' : 'sql',
      source:
        t.source && typeof t.source === 'object' && t.source.url
          ? { label: String(t.source.label || 'Source'), url: String(t.source.url) }
          : null,
      modules,
    })
  }

  return { data: { version: doc.version || 1, tracks } }
}

export function parseLessonsJson(text) {
  let raw
  try {
    raw = JSON.parse(text)
  } catch (e) {
    return { error: `Invalid JSON: ${e.message}` }
  }
  return validateLessons(raw)
}
