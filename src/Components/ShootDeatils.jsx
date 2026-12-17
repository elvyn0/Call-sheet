import { useState } from 'react'

const EMPTY_SHOOT_FORM = {
  productionTitle: '',
  productionCompany: '',
  episodeOrProjectCode: '',
  shootDate: '',
  shootDay: '',
  location: '',
  generalCrewCall: '',
  shootingCall: '',
  lunchTime: '',
  estimatedWrap: '',
  director: '',
  producer: '',
  firstAD: '',
  weatherSummary: '',
  sunrise: '',
  sunset: '',
  nearestHospital: '',
  safetyNotes: '',
}

function ShootDeatils({ shootDetails = {}, onSaveDetails }) {
  const [form, setForm] = useState(EMPTY_SHOOT_FORM)
  const [savedNotice, setSavedNotice] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (savedNotice) setSavedNotice(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSaveDetails) {
      onSaveDetails(form)
    }
    setForm(EMPTY_SHOOT_FORM)
    setSavedNotice(true)
  }

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">Shoot Day Details</h2>
        <p className="mt-1 text-sm text-slate-600">
          Set the shoot date, primary location, and general call time for the call sheet.
        </p>
        {(shootDetails.shootDate ||
          shootDetails.location ||
          shootDetails.generalCrewCall) && (
          <p className="mt-2 text-xs text-slate-500">
            Current Call Sheet: {shootDetails.shootDate || 'No date'} •{' '}
            {shootDetails.generalCrewCall || 'No call time'} •{' '}
            {shootDetails.location || 'No location'}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        {savedNotice && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            Shoot day details saved to the call sheet.
          </div>
        )}

        {/* Primary Shoot Day Fields */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 sm:p-5">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-800">
            Shoot Day Essentials
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Shoot Date *
              </label>
              <input
                type="date"
                required
                name="shootDate"
                value={form.shootDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                General Call Time *
              </label>
              <input
                type="time"
                required
                name="generalCrewCall"
                value={form.generalCrewCall}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Shoot Location *
              </label>
              <input
                type="text"
                required
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. SilverFrame Studios — Stage B, 880 Studio Lot Rd"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Movie / Production Title
              </label>
              <input
                type="text"
                name="productionTitle"
                value={form.productionTitle}
                onChange={handleChange}
                placeholder="e.g. Midnight Horizon"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Shoot Day Label
              </label>
              <input
                type="text"
                name="shootDay"
                value={form.shootDay}
                onChange={handleChange}
                placeholder="e.g. Day 08 of 24"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Additional Timing */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Day Schedule Milestones (Optional)
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Shooting Call
              </label>
              <input
                type="time"
                name="shootingCall"
                value={form.shootingCall}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Lunch
              </label>
              <input
                type="time"
                name="lunchTime"
                value={form.lunchTime}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Estimated Wrap
              </label>
              <input
                type="time"
                name="estimatedWrap"
                value={form.estimatedWrap}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Production Contacts & Weather */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Production Credits &amp; Weather
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Director
              </label>
              <input
                type="text"
                name="director"
                value={form.director}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                1st Assistant Director
              </label>
              <input
                type="text"
                name="firstAD"
                value={form.firstAD}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Producer
              </label>
              <input
                type="text"
                name="producer"
                value={form.producer}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Production Company
              </label>
              <input
                type="text"
                name="productionCompany"
                value={form.productionCompany}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Weather
              </label>
              <input
                type="text"
                name="weatherSummary"
                value={form.weatherSummary}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Sunrise
                </label>
                <input
                  type="time"
                  name="sunrise"
                  value={form.sunrise}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Sunset
                </label>
                <input
                  type="time"
                  name="sunset"
                  value={form.sunset}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-100 pt-5">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Nearest Hospital / Emergency Facility
            </label>
            <input
              type="text"
              name="nearestHospital"
              value={form.nearestHospital}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Safety &amp; General Notes
            </label>
            <textarea
              rows={2}
              name="safetyNotes"
              value={form.safetyNotes}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-4">
          <button
            type="submit"
            className="w-full rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-300 sm:w-auto"
          >
            Save Shoot Day
          </button>
        </div>
      </form>
    </section>
  )
}

export default ShootDeatils
