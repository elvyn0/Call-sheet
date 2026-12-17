import { useState } from 'react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'cast', label: 'Cast' },
  { id: 'cast-form', label: 'Cast Form' },
  { id: 'crew', label: 'Crew' },
  { id: 'scenes', label: 'Scene List' },
  { id: 'shoot-details', label: 'Shoot Details' },
  { id: 'locations', label: 'Locations' },
]

function Navbar({
  activePage = 'dashboard',
  onNavigate,
  productionTitle = '',
  shootDay = '',
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSelect = (pageId) => {
    if (onNavigate) {
      onNavigate(pageId)
    }
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950 text-white shadow-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-sm font-black tracking-tight text-slate-950">
            CS
          </span>
          <div>
            <p className="text-sm font-bold tracking-wide text-white sm:text-base">
              {productionTitle || 'Movie Call Sheet'}
            </p>
            <p className="text-xs font-medium text-amber-400">
              {shootDay ? `Call Sheet • ${shootDay}` : 'Call Sheet'}
            </p>
          </div>
        </button>

        <nav
          aria-label="Call sheet navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 lg:hidden"
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile call sheet navigation"
          className="border-t border-slate-800 bg-slate-900 px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800/70 text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar

