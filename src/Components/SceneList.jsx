import { useState } from 'react'
import {
  extractStartTime,
  formatDisplayTime,
  sortByTime,
} from '../utils/scheduleUtils'

const STATUS_STYLE = {
  Scheduled: 'bg-sky-100 text-sky-800 border-sky-200',
  'In Progress': 'bg-amber-100 text-amber-800 border-amber-200',
  Shot: 'bg-emerald-100 text-emerald-800 border-emerald-200',
}

const EMPTY_SCENE = {
  sceneNumber: '',
  description: '',
  startTime: '08:00',
  endTime: '',
  intExt: 'INT',
  dayNight: 'DAY',
  locationName: '',
  pages: '',
  castIds: '',
  status: 'Scheduled',
}

function SceneList({
  scenes = [],
  onAddScene,
  onToggleSceneStatus,
  onDeleteScene,
}) {
  const [showForm, setShowForm] = useState(true)
  const [formData, setFormData] = useState(EMPTY_SCENE)
  const [error, setError] = useState('')

  const sortedScenes = sortByTime(scenes, (s) => s.scheduledTime)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.sceneNumber.trim() || !formData.description.trim() || !formData.startTime) {
      setError('Scene number, short description, and time are required.')
      return
    }

    const scheduledTime = formData.endTime
      ? `${formData.startTime} - ${formData.endTime}`
      : formData.startTime

    if (onAddScene) {
      onAddScene({
        sceneNumber: formData.sceneNumber.trim(),
        description: formData.description.trim(),
        scheduledTime,
        intExt: formData.intExt,
        dayNight: formData.dayNight,
        locationName: formData.locationName.trim(),
        pages: formData.pages.trim(),
        status: formData.status,
        castIds: formData.castIds
          .split(',')
          .map((id) => id.trim())
          .filter(Boolean),
      })
    }

    setFormData(EMPTY_SCENE)
    setError('')
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Scenes ({sortedScenes.length})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Add scenes with scene number, short description, and time. Shown in time order.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-300"
        >
          {showForm ? 'Hide Form' : '+ Add Scene'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/40 p-5 shadow-sm sm:p-6"
        >
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Add Scene
          </h3>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Scene Number *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 12A"
                value={formData.sceneNumber}
                onChange={(e) => {
                  setFormData({ ...formData, sceneNumber: e.target.value })
                  if (error) setError('')
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Short Description *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Maya confronts Victor in interrogation room"
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value })
                  if (error) setError('')
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Time *
              </label>
              <input
                type="time"
                required
                value={formData.startTime}
                onChange={(e) => {
                  setFormData({ ...formData, startTime: e.target.value })
                  if (error) setError('')
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <details className="rounded-xl border border-slate-200 bg-white/80 p-3.5">
            <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-slate-600">
              Optional Scene Details (End Time, INT/EXT, Set, Pages, Cast #)
            </summary>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  End Time
                </label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-600">
                    INT / EXT
                  </label>
                  <select
                    value={formData.intExt}
                    onChange={(e) =>
                      setFormData({ ...formData, intExt: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="INT">INT</option>
                    <option value="EXT">EXT</option>
                    <option value="INT/EXT">INT/EXT</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-600">
                    DAY / NIGHT
                  </label>
                  <select
                    value={formData.dayNight}
                    onChange={(e) =>
                      setFormData({ ...formData, dayNight: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="DAY">DAY</option>
                    <option value="NIGHT">NIGHT</option>
                    <option value="DUSK">DUSK</option>
                    <option value="DAWN">DAWN</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Set / Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Stage B"
                  value={formData.locationName}
                  onChange={(e) =>
                    setFormData({ ...formData, locationName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Pages
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2 4/8"
                  value={formData.pages}
                  onChange={(e) =>
                    setFormData({ ...formData, pages: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">
                  Cast # (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1, 2"
                  value={formData.castIds}
                  onChange={(e) =>
                    setFormData({ ...formData, castIds: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </details>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 sm:w-auto"
            >
              Add Scene
            </button>
          </div>
        </form>
      )}

      {/* Mobile Card List (Phone Friendly, Time Ordered) */}
      <div className="space-y-3 md:hidden">
        {sortedScenes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No scenes added yet.
          </div>
        ) : (
          sortedScenes.map((scene) => (
            <article
              key={scene.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold text-amber-700">
                    {formatDisplayTime(scene.scheduledTime)}
                    {scene.scheduledTime &&
                    scene.scheduledTime.includes('-') &&
                    extractStartTime(scene.scheduledTime)
                      ? ` (${scene.scheduledTime})`
                      : ''}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    Scene {scene.sceneNumber}
                    {scene.locationName ? ` — ${scene.locationName}` : ''}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onToggleSceneStatus && onToggleSceneStatus(scene.id)
                  }
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    STATUS_STYLE[scene.status] ||
                    'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {scene.status}
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                {scene.description || 'No description'}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                <span>
                  {scene.intExt} / {scene.dayNight}
                  {scene.pages ? ` • ${scene.pages} pgs` : ''}
                </span>
                {onDeleteScene && (
                  <button
                    type="button"
                    onClick={() => onDeleteScene(scene.id)}
                    className="font-semibold text-rose-600"
                  >
                    Remove
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      {/* Desktop Table (Time Ordered) */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wider text-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Scene #</th>
                <th className="px-4 py-3 font-semibold">Short Description</th>
                <th className="px-4 py-3 font-semibold">Set / I/E</th>
                <th className="px-4 py-3 font-semibold">Pages</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold print:hidden">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedScenes.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    No scenes scheduled yet.
                  </td>
                </tr>
              ) : (
                sortedScenes.map((scene) => (
                  <tr key={scene.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-amber-700">
                      {formatDisplayTime(scene.scheduledTime)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-bold text-slate-900">
                      {scene.sceneNumber}
                    </td>
                    <td className="px-4 py-3.5 text-slate-800">
                      {scene.description || '—'}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">
                        {scene.locationName || '—'}
                      </span>{' '}
                      <span className="text-slate-500">
                        ({scene.intExt} / {scene.dayNight})
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-700">
                      {scene.pages || '—'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          onToggleSceneStatus && onToggleSceneStatus(scene.id)
                        }
                        title="Click to cycle scene status"
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          STATUS_STYLE[scene.status] ||
                          'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {scene.status}
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right print:hidden">
                      {onDeleteScene && (
                        <button
                          type="button"
                          onClick={() => onDeleteScene(scene.id)}
                          className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                        >
                          Remove
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default SceneList
