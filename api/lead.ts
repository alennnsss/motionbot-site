import { toLeadInput, validateLead } from '../src/lib/lead.js'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
// shortcut: лимит в памяти одного инстанса, сбрасывается при холодном старте; при спаме перенести в Vercel KV / Upstash
const hits = new Map<string, number[]>()

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(ip, list)
    return true
  }
  list.push(now)
  hits.set(ip, list)
  return false
}

export async function POST(req: Request): Promise<Response> {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return json(400, { ok: false, error: 'Некорректный запрос' })
  }
  const lead = toLeadInput(body)
  if (lead.website) return json(200, { ok: true }) // honeypot: тихо игнорируем

  const errors = validateLead(lead)
  if (Object.keys(errors).length) return json(400, { ok: false, error: 'Проверь поля формы', errors })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) return json(429, { ok: false, error: 'Слишком много заявок. Попробуй через 10 минут' })

  const token = process.env.LEAD_BOT_TOKEN
  const chatId = process.env.LEAD_CHAT_ID
  if (!token || !chatId) {
    console.error('lead: LEAD_BOT_TOKEN or LEAD_CHAT_ID is not set')
    return json(500, { ok: false, error: 'Сервер не настроен' })
  }

  const text = [
    '🆕 <b>Заявка с сайта MotionBot</b>',
    `Имя: ${esc(lead.name.trim())}`,
    `Контакт: ${esc(lead.contact.trim())}`,
    `Что нужно: ${esc(lead.topic)}`,
    `Материалы: ${esc(lead.link.trim()) || '—'}`,
    `Комментарий: ${esc(lead.comment.trim()) || '—'}`,
  ].join('\n')

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
    })
    if (!r.ok) {
      console.error('lead: telegram error', r.status, await r.text())
      return json(500, { ok: false, error: 'Не удалось отправить заявку' })
    }
  } catch (e) {
    console.error('lead: telegram fetch failed', e)
    return json(500, { ok: false, error: 'Не удалось отправить заявку' })
  }
  return json(200, { ok: true })
}
