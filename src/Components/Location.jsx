import { useState } from 'react'

const EMPTY_LOCATION = {
  name: '',
  address: '',
  basecamp: '',
  parkingNotes: '',
  contactName: '',
  contactPhone: '',
}

function Location({ locations = [], onAddLocation, onDeleteLocation }) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(EMPTY_LOCATION)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.address.trim()) return

    if (onAddLocation) {
      onAddLocation({
        ...formData,
        name: formData.name.trim(),
        address: formData.address.trim(),
        basecamp: formData.basecamp.trim(),
        parkingNotes: formData.parkingNotes.trim(),
        contactName: formData.contactName.trim(),
        contactPhone: formData.contactPhone.trim(),
      })
    }

    setFormData(EMPTY_LOCATION)
    setShowForm(false)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Shooting Locations &amp; Basecamp</h2>
          <p className="mt-1 text-sm text-slate-600">
            Addresses, parking instructions, basecamp info, and on-site location contacts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-300"
        >
          {showForm ? 'Close Form' : '+ Add Location'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/40 p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Location Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="text"
              required
              placeholder="Street Address *"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Basecamp Location"
              value={formData.basecamp}
              onChange={(e) =>
                setFormData({ ...formData, basecamp: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Parking & Permit Notes"
              value={formData.parkingNotes}
              onChange={(e) =>
                setFormData({ ...formData, parkingNotes: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Site Contact Name"
              value={formData.contactName}
              onChange={(e) =>
                setFormData({ ...formData, contactName: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Site Contact Phone"
              value={formData.contactPhone}
              onChange={(e) =>
                setFormData({ ...formData, contactPhone: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Save Location
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {locations.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No shooting locations added yet.
          </div>
        ) : (
          locations.map((loc) => (
            <article
              key={loc.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">{loc.name}</h3>
                <p className="text-sm font-medium text-slate-700">{loc.address}</p>
                {loc.basecamp && (
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Basecamp:</span>{' '}
                    {loc.basecamp}
                  </p>
                )}
                {loc.parkingNotes && (
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Parking:</span>{' '}
                    {loc.parkingNotes}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                <span>
                  {loc.contactName ? `${loc.contactName} ` : ''}
                  {loc.contactPhone ? `(${loc.contactPhone})` : ''}
                </span>
                {onDeleteLocation && (
                  <button
                    type="button"
                    onClick={() => onDeleteLocation(loc.id)}
                    className="font-semibold text-rose-600 hover:text-rose-800 print:hidden"
                  >
                    Remove
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

export default Location

