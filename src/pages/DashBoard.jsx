import { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import Cast from '../Components/Cast'
import CastFrom from '../Components/CastFrom'
import Crew from '../Components/Crew'
import SceneList from '../Components/SceneList'
import ShootDeatils from '../Components/ShootDeatils'
import Location from '../Components/Location'
import { EMPTY_CALL_SHEET } from '../data/initialCallSheet'
import {
  buildTimelineEvents,
  formatDisplayTime,
} from '../utils/scheduleUtils'

const STORAGE_KEY = 'movie_call_sheet_v2'

function cloneCallSheet(data) {
  return JSON.parse(JSON.stringify(data))
}
const VALID_PAGES = new Set([
  'dashboard',
  'cast',
  'cast-form',
  'crew',
  'scenes',
  'shoot-details',
  'locations',
])

const EVENT_STYLES = {
  milestone: {
    pill: 'bg-slate-900 text-amber-400 border-slate-900',
    card: 'border-slate-300 bg-slate-50',
  },
  cast: {
    pill: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    card: 'border-slate-200 bg-white',
  },
  scene: {
    pill: 'bg-amber-100 text-amber-900 border-amber-200',
    card: 'border-slate-200 bg-white',
  },
  crew: {
    pill: 'bg-sky-100 text-sky-800 border-sky-200',
    card: 'border-slate-200 bg-white',
  },
}

function getInitialPage() {
  const hash = window.location.hash.replace('#', '')
  return VALID_PAGES.has(hash) ? hash : 'dashboard'
}

function loadCallSheet() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return cloneCallSheet(EMPTY_CALL_SHEET)
    const parsed = JSON.parse(saved)
    return {
      shootDetails: {
        ...EMPTY_CALL_SHEET.shootDetails,
        ...(parsed.shootDetails || {}),
      },
      cast: Array.isArray(parsed.cast) ? parsed.cast : [],
      crew: Array.isArray(parsed.crew) ? parsed.crew : [],
      scenes: Array.isArray(parsed.scenes) ? parsed.scenes : [],
      locations: Array.isArray(parsed.locations) ? parsed.locations : [],
    }
  } catch {
    return cloneCallSheet(EMPTY_CALL_SHEET)
  }
}

function DashBoard() {
  const [activePage, setActivePage] = useState(getInitialPage)
  const [callSheet, setCallSheet] = useState(loadCallSheet)
  const [editingCast, setEditingCast] = useState(null)
  const [timelineFilter, setTimelineFilter] = useState('all')
  const [includeCrewInTimeline, setIncludeCrewInTimeline] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(callSheet))
    } catch {
      // Ignore storage quota errors
    }
  }, [callSheet])

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (VALID_PAGES.has(hash)) {
        setActivePage(hash)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigateTo = (pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'dashboard'
    if (target !== 'cast-form') {
      setEditingCast(null)
    }
    setStatusMessage('')
    setActivePage(target)
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target
    }
  }

  const handleSaveCast = (castMember) => {
    setCallSheet((prev) => {
      const exists = prev.cast.some((item) => item.id === castMember.id)
      const nextCast = exists
        ? prev.cast.map((item) =>
            item.id === castMember.id ? castMember : item,
          )
        : [...prev.cast, { ...castMember, id: `cast-${Date.now()}` }]
      return { ...prev, cast: nextCast }
    })
    setEditingCast(null)
    navigateTo('cast')
  }

  const handleEditCast = (member) => {
    setEditingCast(member)
    setActivePage('cast-form')
    window.location.hash = 'cast-form'
  }

  const handleDeleteCast = (id) => {
    setCallSheet((prev) => ({
      ...prev,
      cast: prev.cast.filter((item) => item.id !== id),
    }))
  }

  const handleAddCrew = (crewMember) => {
    setCallSheet((prev) => ({
      ...prev,
      crew: [...prev.crew, { ...crewMember, id: `crew-${Date.now()}` }],
    }))
  }

  const handleDeleteCrew = (id) => {
    setCallSheet((prev) => ({
      ...prev,
      crew: prev.crew.filter((item) => item.id !== id),
    }))
  }

  const handleAddScene = (scene) => {
    setCallSheet((prev) => ({
      ...prev,
      scenes: [...prev.scenes, { ...scene, id: `scene-${Date.now()}` }],
    }))
  }

  const handleToggleSceneStatus = (id) => {
    const order = ['Scheduled', 'In Progress', 'Shot']
    setCallSheet((prev) => ({
      ...prev,
      scenes: prev.scenes.map((scene) => {
        if (scene.id !== id) return scene
        const idx = order.indexOf(scene.status)
        const nextStatus = order[(idx + 1) % order.length]
        return { ...scene, status: nextStatus }
      }),
    }))
  }

  const handleDeleteScene = (id) => {
    setCallSheet((prev) => ({
      ...prev,
      scenes: prev.scenes.filter((item) => item.id !== id),
    }))
  }

  const handleSaveDetails = (updatedDetails) => {
    const nonEmptyUpdates = Object.fromEntries(
      Object.entries(updatedDetails).filter(([, value]) => value !== ''),
    )
    setCallSheet((prev) => ({
      ...prev,
      shootDetails: {
        ...prev.shootDetails,
        ...nonEmptyUpdates,
      },
    }))
  }

  const handleAddLocation = (location) => {
    setCallSheet((prev) => ({
      ...prev,
      locations: [
        ...prev.locations,
        { ...location, id: `loc-${Date.now()}` },
      ],
    }))
  }

  const handleDeleteLocation = (id) => {
    setCallSheet((prev) => ({
      ...prev,
      locations: prev.locations.filter((item) => item.id !== id),
    }))
  }

  const handleClearAll = () => {
    const cleared = cloneCallSheet(EMPTY_CALL_SHEET)
    setCallSheet(cleared)
    setEditingCast(null)
    setTimelineFilter('all')
    setIncludeCrewInTimeline(false)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleared))
    } catch {
      // Ignore storage quota errors
    }
    setStatusMessage('All call sheet data cleared.')
  }

  const { shootDetails, cast, crew, scenes, locations } = callSheet

  const timelineEvents = buildTimelineEvents({
    shootDetails,
    cast,
    crew,
    scenes,
    includeCrew: includeCrewInTimeline,
  }).filter((event) => {
    if (timelineFilter === 'all') return true
    return event.type === timelineFilter
  })

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        productionTitle={shootDetails.productionTitle}
        shootDay={shootDetails.shootDay}
      />

      <main className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
        {activePage === 'dashboard' && (
          <div className="space-y-5">
            {/* Mobile-First Call Sheet Masthead */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-950 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                      {shootDetails.shootDay || 'Shoot Day'}
                    </span>
                    {shootDetails.productionCompany && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {shootDetails.productionCompany}
                      </span>
                    )}
                  </div>
                  <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                    {shootDetails.productionTitle || 'Movie Call Sheet'}
                  </h1>
                  {(shootDetails.director || shootDetails.firstAD) && (
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                      {shootDetails.director && (
                        <span>
                          Dir:{' '}
                          <strong className="text-slate-900">
                            {shootDetails.director}
                          </strong>
                        </span>
                      )}
                      {shootDetails.director && shootDetails.firstAD && ' • '}
                      {shootDetails.firstAD && (
                        <span>
                          1st AD:{' '}
                          <strong className="text-slate-900">
                            {shootDetails.firstAD}
                          </strong>
                        </span>
                      )}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={() => navigateTo('shoot-details')}
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm"
                  >
                    Edit Shoot Day
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-300 sm:text-sm"
                  >
                    Print / Save PDF
                  </button>
                </div>
              </div>

              {/* Shoot Day Core Info: Date, General Call Time, Location */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-950 p-3.5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    General Call Time
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-amber-400">
                    {formatDisplayTime(shootDetails.generalCrewCall)}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Shoot Date
                  </p>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {shootDetails.shootDate || 'Not set'}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {shootDetails.location || 'Not set'}
                  </p>
                </div>
              </div>

              {/* Quick Actions for Mobile */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 print:hidden">
                <button
                  type="button"
                  onClick={() => navigateTo('scenes')}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-xs font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-amber-50/50"
                >
                  + Add Scene ({scenes.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCast(null)
                    navigateTo('cast-form')
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-xs font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-amber-50/50"
                >
                  + Add Cast ({cast.length})
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('crew')}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-xs font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-amber-50/50"
                >
                  Crew ({crew.length})
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('locations')}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-xs font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-amber-50/50"
                >
                  Locations ({locations.length})
                </button>
              </div>
            </section>

            {/* Clean Phone-Friendly Call Sheet in Time Order */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950 sm:text-xl">
                    Call Sheet Schedule (In Time Order)
                  </h2>
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Chronological run of day — call times, cast, and scenes from call to wrap.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 print:hidden">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'scene', label: 'Scenes' },
                    { id: 'cast', label: 'Cast' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTimelineFilter(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        timelineFilter === tab.id
                          ? 'bg-slate-950 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIncludeCrewInTimeline((prev) => !prev)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      includeCrewInTimeline
                        ? 'border-sky-300 bg-sky-100 text-sky-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {includeCrewInTimeline ? 'Crew: Shown' : '+ Show Crew'}
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {timelineEvents.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                    Nothing scheduled yet. Add scenes, cast, or shoot day call times.
                  </div>
                ) : (
                  timelineEvents.map((item) => {
                    const style = EVENT_STYLES[item.type] || EVENT_STYLES.scene
                    return (
                      <article
                        key={item.id}
                        className={`flex flex-col gap-2 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:gap-4 ${style.card}`}
                      >
                        <div className="flex items-center justify-between gap-2 sm:w-32 sm:shrink-0 sm:flex-col sm:items-start">
                          <span className="font-mono text-sm font-black text-slate-950">
                            {formatDisplayTime(item.time)}
                          </span>
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${style.pill}`}
                          >
                            {item.badge}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-sm font-bold text-slate-950 sm:text-base">
                              {item.title}
                            </h3>
                            {item.rawTimeRange &&
                              item.rawTimeRange.includes('-') && (
                                <span className="font-mono text-xs text-slate-500">
                                  {item.rawTimeRange}
                                </span>
                              )}
                          </div>
                          {item.subtitle && (
                            <p className="mt-0.5 text-sm text-slate-700">
                              {item.subtitle}
                            </p>
                          )}
                          {item.meta && (
                            <p className="mt-1 text-xs text-slate-500">
                              {item.meta}
                            </p>
                          )}
                        </div>
                      </article>
                    )
                  })
                )}
              </div>
            </section>

            {/* Safety & Emergency Info */}
            <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <p className="font-bold text-slate-900">
                    Safety &amp; Emergency Info
                  </p>
                  {shootDetails.weatherSummary && (
                    <p className="text-xs text-slate-700 sm:text-sm">
                      <span className="font-semibold">Weather:</span>{' '}
                      {shootDetails.weatherSummary}
                      {(shootDetails.sunrise || shootDetails.sunset) &&
                        ` (Sunrise ${shootDetails.sunrise || '—'} / Sunset ${shootDetails.sunset || '—'})`}
                    </p>
                  )}
                  <p className="text-xs text-slate-700 sm:text-sm">
                    <span className="font-semibold">Nearest Hospital:</span>{' '}
                    {shootDetails.nearestHospital || 'Not specified'}
                  </p>
                  {shootDetails.safetyNotes && (
                    <p className="text-xs text-slate-700 sm:text-sm">
                      <span className="font-semibold">Notes:</span>{' '}
                      {shootDetails.safetyNotes}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="shrink-0 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    Clear All Data
                  </button>
                </div>
              </div>
              {statusMessage && (
                <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 print:hidden">
                  {statusMessage}
                </p>
              )}
            </section>
          </div>
        )}

        {activePage === 'cast' && (
          <Cast
            castList={cast}
            onAddCastClick={() => {
              setEditingCast(null)
              navigateTo('cast-form')
            }}
            onEditCast={handleEditCast}
            onDeleteCast={handleDeleteCast}
          />
        )}

        {activePage === 'cast-form' && (
          <CastFrom
            key={editingCast ? editingCast.id : 'new'}
            editingCast={editingCast}
            onSaveCast={handleSaveCast}
            onCancel={() => navigateTo('cast')}
          />
        )}

        {activePage === 'crew' && (
          <Crew
            crewList={crew}
            onAddCrew={handleAddCrew}
            onDeleteCrew={handleDeleteCrew}
          />
        )}

        {activePage === 'scenes' && (
          <SceneList
            scenes={scenes}
            onAddScene={handleAddScene}
            onToggleSceneStatus={handleToggleSceneStatus}
            onDeleteScene={handleDeleteScene}
          />
        )}

        {activePage === 'shoot-details' && (
          <ShootDeatils
            shootDetails={shootDetails}
            onSaveDetails={handleSaveDetails}
          />
        )}

        {activePage === 'locations' && (
          <Location
            locations={locations}
            onAddLocation={handleAddLocation}
            onDeleteLocation={handleDeleteLocation}
          />
        )}
      </main>
    </div>
  )
}

export default DashBoard
