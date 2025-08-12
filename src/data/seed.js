import { addDays, formatISO } from 'date-fns'
import uid from '../utils/uid'

export const profitOf = (c) => Number(c.revenue || 0) - Number(c.cost || 0)

export const generateDaily = (from, to, clicks, cost, revenue) => {
  const start = new Date(from + 'T00:00:00')
  const end = new Date(to + 'T00:00:00')
  const days = []
  for (let d = new Date(start); d <= end; d = addDays(d, 1)) {
    days.push(formatISO(d, { representation: 'date' }))
  }
  if (!days.length) return []

  const rand = (base) => base * (0.85 + Math.random() * 0.3)
  const clicksPer = (clicks || 0) / days.length
  const costPer = (cost || 0) / days.length
  const revPer = (revenue || 0) / days.length
  return days.map(date => ({
    date,
    clicks: Math.max(0, Math.round(rand(clicksPer))),
    cost: Number(rand(costPer).toFixed(2)),
    revenue: Number(rand(revPer).toFixed(2))
  }))
}

export const seedCampaigns = () => {
  try {
    const raw = localStorage.getItem('fs_campaigns_v1')
    if (raw) return JSON.parse(raw)
  } catch {}

  const today = new Date()
  const iso = (d) => formatISO(d, { representation: 'date' })
  const mk = (name, startOffset, len, clicks, cost, revenue) => {
    const start = addDays(today, -startOffset)
    const end = addDays(start, len)
    const s = iso(start), e = iso(end)
    return { id: uid(), name, startDate: s, endDate: e, clicks, cost, revenue, daily: generateDaily(s, e, clicks, cost, revenue) }
  }
  return [
    mk('Brand Awareness', 20, 10, 12000, 850, 0),
    mk('Summer Sale', 15, 7, 6800, 430, 2100),
    mk('Retargeting', 5, 5, 3200, 180, 760)
  ]
}