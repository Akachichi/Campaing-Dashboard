import React, { useMemo, useState } from 'react'
import { generateDaily } from '../data/seed'
import uid from '../utils/uid'

const empty = { name: '', startDate: '', endDate: '', clicks: '', cost: '', revenue: '' }

export default function CampaignForm({ onAdd }) {
  const [form, setForm] = useState(empty)
  const [touched, setTouched] = useState({})

  const patch = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const markTouched = (k) => setTouched(t => ({ ...t, [k]: true }))

  const sanitizeInt = (v) => (v || '').replace(/\D+/g, '')
  const sanitizeDecimal = (v) => {
    const s = (v || '').replace(/[^\d.]/g, '')
    const [a, b] = s.split('.')
    return b !== undefined ? `${a}.${b.replace(/\./g, '')}` : a
  }

  const errors = useMemo(() => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.startDate) e.startDate = 'Start date is required'
    if (!form.endDate) e.endDate = 'End date is required'
    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      e.endDate = 'End date must be on/after Start date'
    }
    if (form.clicks === '') e.clicks = 'Clicks are required'
    else if (!/^\d+$/.test(form.clicks)) e.clicks = 'Clicks must be an integer ≥ 0'

    const isValidNumber = (s) => s !== '' && !Number.isNaN(Number(s))
    if (form.cost === '') e.cost = 'Cost is required'
    else if (!isValidNumber(form.cost) || Number(form.cost) < 0) e.cost = 'Cost must be a number ≥ 0'

    if (form.revenue === '') e.revenue = 'Revenue is required'
    else if (!isValidNumber(form.revenue) || Number(form.revenue) < 0) e.revenue = 'Revenue must be a number ≥ 0'

    return e
  }, [form])

  const hasErrors = Object.keys(errors).length > 0

  const submit = (e) => {
    e.preventDefault()
    setTouched({ name: true, startDate: true, endDate: true, clicks: true, cost: true, revenue: true })
    if (hasErrors) return

    const clicks = Number(form.clicks || 0)
    const cost = Number(parseFloat(form.cost || 0).toFixed(2))
    const revenue = Number(parseFloat(form.revenue || 0).toFixed(2))
    const daily = generateDaily(form.startDate, form.endDate, clicks, cost, revenue)

    onAdd({ id: uid(), name: form.name.trim(), startDate: form.startDate, endDate: form.endDate, clicks, cost, revenue, daily })
    setForm(empty)
    setTouched({})
  }

  const inputBase = 'rounded-xl border px-3 py-2 outline-none bg-slate-950 border-slate-700 focus:ring-2 focus:ring-indigo-500';
  const errorText = 'text-xs text-rose-400 mt-1';

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
        <label className="text-xs text-slate-400 flex flex-col gap-1">
          Name
          <input
            className={`${inputBase} ${touched.name && errors.name ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
            placeholder="Black Friday"
            value={form.name}
            onChange={e => patch('name', e.target.value)}
            onBlur={() => markTouched('name')}
            aria-invalid={touched.name && !!errors.name}
          />
          {touched.name && errors.name && <span className={errorText}>{errors.name}</span>}
        </label>

        <label className="text-xs text-slate-400 flex flex-col gap-1">
          Start
          <input type="date"
            className={`${inputBase} ${touched.startDate && errors.startDate ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
            value={form.startDate}
            onChange={e => patch('startDate', e.target.value)}
            onBlur={() => markTouched('startDate')}
            aria-invalid={touched.startDate && !!errors.startDate}
          />
          {touched.startDate && errors.startDate && <span className={errorText}>{errors.startDate}</span>}
        </label>

        <label className="text-xs text-slate-400 flex flex-col gap-1">
          End
          <input type="date"
            className={`${inputBase} ${touched.endDate && errors.endDate ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
            value={form.endDate}
            onChange={e => patch('endDate', e.target.value)}
            onBlur={() => markTouched('endDate')}
            aria-invalid={touched.endDate && !!errors.endDate}
          />
          {touched.endDate && errors.endDate && <span className={errorText}>{errors.endDate}</span>}
        </label>

        <label className="text-xs text-slate-400 flex flex-col gap-1">
          Clicks
          <input inputMode="numeric"
            className={`${inputBase} ${touched.clicks && errors.clicks ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
            value={form.clicks}
            onChange={e => patch('clicks', sanitizeInt(e.target.value))}
            onBlur={() => markTouched('clicks')}
            aria-invalid={touched.clicks && !!errors.clicks}
          />
          {touched.clicks && errors.clicks && <span className={errorText}>{errors.clicks}</span>}
        </label>

        <label className="text-xs text-slate-400 flex flex-col gap-1">
          Cost
          <input inputMode="decimal"
            className={`${inputBase} ${touched.cost && errors.cost ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
            value={form.cost}
            onChange={e => patch('cost', sanitizeDecimal(e.target.value))}
            onBlur={() => markTouched('cost')}
            aria-invalid={touched.cost && !!errors.cost}
          />
          {touched.cost && errors.cost && <span className={errorText}>{errors.cost}</span>}
        </label>

        <label className="text-xs text-slate-400 flex flex-col gap-1">
          Revenue
          <input inputMode="decimal"
            className={`${inputBase} ${touched.revenue && errors.revenue ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
            value={form.revenue}
            onChange={e => patch('revenue', sanitizeDecimal(e.target.value))}
            onBlur={() => markTouched('revenue')}
            aria-invalid={touched.revenue && !!errors.revenue}
          />
          {touched.revenue && errors.revenue && <span className={errorText}>{errors.revenue}</span>}
        </label>
      </div>

      <div className="flex justify-end gap-2">
        <button type="reset" onClick={() => { setForm(empty); setTouched({}) }} className="px-3 py-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800">Clear</button>
        <button className={'px-3 py-2 rounded-xl text-white bg-indigo-600 hover:bg-indigo-500'}>Add campaign</button>
      </div>
    </form>
  )
}