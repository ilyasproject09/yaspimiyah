// Video dokumentasi memakai URL YouTube. Kolom "file" berisi URL video YouTube.
// Video lama yang masih berupa file MP4 tetap dianggap bukan URL YouTube.

export const YOUTUBE_EMBED_PARAMS = {
  rel: '0',
  modestbranding: '1',
  playsinline: '1',
}

export const YOUTUBE_THUMBNAIL_QUALITY = 'hqdefault'

const YOUTUBE_HOSTS = ['youtube.com', 'youtube-nocookie.com', 'youtu.be']
const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/

export function youtubeIdFromUrl(value = '') {
  const text = String(value || '').trim()
  if (!text) return ''

  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text)
    ? text
    : `https://${text.replace(/^\/+/, '')}`

  let url
  try {
    url = new URL(withScheme)
  } catch {
    return ''
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '')
  if (!YOUTUBE_HOSTS.includes(host)) return ''

  let id = ''
  if (host === 'youtu.be') {
    id = url.pathname.split('/').filter(Boolean)[0] || ''
  } else if (url.pathname === '/watch') {
    id = url.searchParams.get('v') || ''
  } else {
    const parts = url.pathname.split('/').filter(Boolean)
    if (['embed', 'shorts', 'live', 'v'].includes(parts[0])) id = parts[1] || ''
  }

  id = id.split(/[?&#]/)[0]
  return ID_PATTERN.test(id) ? id : ''
}

export function isYouTubeUrl(value) {
  return Boolean(youtubeIdFromUrl(value))
}

export function youtubeEmbedUrl(value, params = YOUTUBE_EMBED_PARAMS) {
  const id = youtubeIdFromUrl(value)
  if (!id) return ''
  const query = new URLSearchParams(params).toString()
  return `https://www.youtube-nocookie.com/embed/${id}${query ? `?${query}` : ''}`
}

export function youtubeThumbnailUrl(value, quality = YOUTUBE_THUMBNAIL_QUALITY) {
  const id = youtubeIdFromUrl(value)
  return id ? `https://img.youtube.com/vi/${id}/${quality}.jpg` : ''
}
