import { useState } from 'react'

const DEPARTMENTS = [
  'All',
  'Production',
  'Camera',
  'Grip & Electric',
  'Sound',
  'Art',
  'HMU & Wardrobe',
  'Locations',
]

const EMPTY_CREW = {
  name: '',
  department: 'Production',
  role: '',
  callTime: '06:30',
  phone: '',
  email: '',
  walkieChannel: 'CH 1',
}

function Crew({ crewList = [], onAddCrew, onDeleteCrew }) {
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(EMPTY_CREW)

  const filteredCrew = crewList.filter((member) => {
    const matchesDept =
      departmentFilter === 'All' || member.department === departmentFilter
    const needle = search.trim().toLowerCase()
    if (!needle) return matchesDept

    return (
      matchesDept &&
      [member.name, member.role, member.department, member.walkieChannel]
        .filter(Boolean)
        .some((v) => v.toLowerCase().includes(needle))
    )
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.role.trim()) return

    if (onAddCrew) {
      onAddCrew({
        ...formData,
        name: formData.name.trim(),
        role: formData.role.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        walkieChannel: formData.walkieChannel.trim(),
      })
    }

    setFormData(EMPTY_CREW)
    setShowForm(false)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Crew Directory & Call Times</h2>
          <p className="mt-1 text-sm text-slate-600">
            Department heads, crew call times, walkie channels, and production contacts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-300"
        >
          {showForm ? 'Close Form' : '+ Add Crew Member'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/40 p-6 shadow-sm"
        >
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            New Crew Member
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <select
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            >
              {DEPARTMENTS.filter((d) => d !== 'All').map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Role / Title *"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="time"
              value={formData.callTime}
              onChange={(e) =>
                setFormData({ ...formData, callTime: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Walkie Channel (e.g. CH 3)"
              value={formData.walkieChannel}
              onChange={(e) =>
                setFormData({ ...formData, walkieChannel: e.target.value })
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
              Add to Crew
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search crew name, role, or walkie..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none sm:max-w-sm"
        />

        <div className="flex flex-wrap gap-1.5">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDepartmentFilter(dept)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                departmentFilter === dept
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredCrew.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No crew members found for the selected filter.
          </div>
        ) : (
          filteredCrew.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    {member.department}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-slate-600">{member.role}</p>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-medium uppercase text-slate-400">
                    Call Time
                  </span>
                  <span className="font-mono text-base font-bold text-amber-700">
                    {member.callTime || '—'}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <div className="flex flex-wrap gap-3">
                  {member.phone && <span>Tel: {member.phone}</span>}
                  {member.walkieChannel && (
                    <span className="font-semibold text-slate-800">
                      Walkie: {member.walkieChannel}
                    </span>
                  )}
                </div>
                {onDeleteCrew && (
                  <button
                    type="button"
                    onClick={() => onDeleteCrew(member.id)}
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

export default Crew

