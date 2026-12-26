// Dates are shown in this time zone everywhere, whatever the server's is.
const TIME_ZONE = 'Asia/Kolkata'

// Keeps letters, marks and numbers from any script, so Hindi titles get a slug too.
export function slugify(text: string): string {
  const slug = text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, '')
    .replace(/[\s_-]+/g, '-')
  return Array.from(slug.replace(/^-/, '')).slice(0, 80).join('').replace(/-$/, '') || 'post'
}

// Cuts by character, so an emoji at the limit isn't split in half.
export function excerpt(text: string, max = 160): string {
  const chars = Array.from(text)
  return chars.length > max ? `${chars.slice(0, max).join('').trim()}…` : text
}

export function formatDate(date: Date | string, month: 'long' | 'short' = 'long'): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: TIME_ZONE,
  })
}
