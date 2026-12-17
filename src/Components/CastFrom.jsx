import { useState } from 'react'

const EMPTY_FORM = {
  actorName: '',
  characterName: '',
  callTime: '07:00',
  castNumber: '',
  status: 'Confirmed',
  pickupTime: '',
  makeupTime: '',
  wardrobeTime: '',
  onSetTime: '',
  phone: '',
  notes: '',
}

function buildInitialState(editingCast) {
  if (!editingCast) return EMPTY_FORM
  return {
    actorName: editingCast.actorName || '',
    characterName: editingCast.characterName || '',
    callTime: editingCast.callTime || '07:00',
    castNumber: editingCast.castNumber || '',
    status: editingCast.status || 'Confirmed',
    pickupTime: editingCast.pickupTime || '',
    makeupTime: editingCast.makeupTime || '',
    wardrobeTime: editingCast.wardrobeTime || '',
    onSetTime: editingCast.onSetTime || '',
    phone: editingCast.phone || '',
    notes: editingCast.notes || '',
  }
}

function CastFrom({ editingCast = null, onSaveCast, onCancel }) {
  const [formData, setFormData] = useState(() => buildInitialState(editingCast))
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !formData.actorName.trim() ||
      !formData.characterName.trim() ||
      !formData.callTime
    ) {
      setError('Name, character, and call time are required.')
      return
    }

    if (onSaveCast) {
      onSaveCast({
        ...(editingCast ? { id: editingCast.id } : {}),
        ...formData,
        actorName: formData.actorName.trim(),
        characterName: formData.characterName.trim(),
        castNumber: formData.castNumber.trim(),
        phone: formData.phone.trim(),
        notes: formData.notes.trim(),
      })
    }

    if (!editingCast) {
      setFormData(EMPTY_FORM)
    }
  }

  return (
    <section className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {editingCast ? 'Edit Cast Member' : 'Add Cast Member'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Enter the actor name, character, and call time for the shoot day.
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Back to Cast
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}

        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-800">
            Cast Call Essentials
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Actor Name *
              </label>
              <input
                type="text"
                required
                name="actorName"
                value={formData.actorName}
                onChange={handleChange}
                placeholder="e.g. Aria Chen"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Character *
              </label>
              <input
                type="text"
                required
                name="characterName"
                value={formData.characterName}
                onChange={handleChange}
                placeholder="e.g. Detective Maya Lin"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Call Time *
              </label>
              <input
                type="time"
                required
                name="callTime"
                value={formData.callTime}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <details className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-slate-600">
            Optional Prep Times &amp; Contact Notes
          </summary>
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Cast #
                </label>
                <input
                  type="text"
                  name="castNumber"
                  value={formData.castNumber}
                  onChange={handleChange}
                  placeholder="1"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                >
                  <option value="Confirmed">Confirmed</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Wrapped">Wrapped</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Pickup
                </label>
                <input
                  type="time"
                  name="pickupTime"
                  value={formData.pickupTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  On Set
                </label>
                <input
                  type="time"
                  name="onSetTime"
                  value={formData.onSetTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Makeup / HMU
                </label>
                <input
                  type="time"
                  name="makeupTime"
                  value={formData.makeupTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Wardrobe
                </label>
                <input
                  type="time"
                  name="wardrobeTime"
                  value={formData.wardrobeTime}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 234-8891"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Wardrobe / Continuity Notes
              </label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Special wardrobe, stunts, or prop notes"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </details>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-300"
          >
            {editingCast ? 'Update Cast Member' : 'Save Cast Member'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default CastFrom
