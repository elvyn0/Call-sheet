import { useState } from 'react'
import { formatDisplayTime, sortByTime } from '../utils/scheduleUtils'

const STATUS_BADGES = {
  Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'On Hold': 'bg-amber-100 text-amber-800 border-amber-200',
  Wrapped: 'bg-slate-200 text-slate-700 border-slate-300',
}

function Cast({
  castList = [],
  onAddCastClick,
  onEditCast,
  onDeleteCast,
}) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredCast = sortByTime(
    castList.filter((member) => {
      const matchesStatus =
        statusFilter === 'All' || member.status === statusFilter
      const needle = query.trim().toLowerCase()
      if (!needle) return matchesStatus

      return (
        matchesStatus &&
        [member.actorName, member.characterName, member.castNumber, member.notes]
          .filter(Boolean)
          .some((val) => val.toLowerCase().includes(needle))
      )
    }),
    (member) => member.callTime,
  )

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Cast Call Times ({filteredCast.length})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Ordered chronologically by call time.
          </p>
        </div>
        {onAddCastClick && (
          <button
            type="button"
            onClick={onAddCastClick}
            className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-300"
          >
            + Add Cast Member
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search actor, character, or notes..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none sm:max-w-sm"
        />

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Confirmed', 'On Hold', 'Wrapped'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                statusFilter === status
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Card List (Phone Friendly) */}
      <div className="space-y-3 md:hidden">
        {filteredCast.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No cast members match your filter.
          </div>
        ) : (
          filteredCast.map((member) => (
            <article
              key={member.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold text-amber-700">
                    Call: {formatDisplayTime(member.callTime)}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900">
                    {member.actorName}
                  </h3>
                  <p className="text-xs text-slate-600">
                    as {member.characterName}
                    {member.castNumber ? ` • #${member.castNumber}` : ''}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    STATUS_BADGES[member.status] ||
                    'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {member.status}
                </span>
              </div>

              {(member.onSetTime || member.makeupTime || member.notes) && (
                <div className="mt-3 space-y-1 text-xs text-slate-600">
                  {(member.makeupTime || member.wardrobeTime || member.onSetTime) && (
                    <p className="font-mono">
                      {member.makeupTime ? `HMU ${formatDisplayTime(member.makeupTime)} ` : ''}
                      {member.wardrobeTime ? `• Ward ${formatDisplayTime(member.wardrobeTime)} ` : ''}
                      {member.onSetTime ? `• Set ${formatDisplayTime(member.onSetTime)}` : ''}
                    </p>
                  )}
                  {member.notes && <p>{member.notes}</p>}
                </div>
              )}

              <div className="mt-3 flex items-center justify-end gap-2 border-t border-slate-100 pt-2.5 print:hidden">
                {onEditCast && (
                  <button
                    type="button"
                    onClick={() => onEditCast(member)}
                    className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    Edit
                  </button>
                )}
                {onDeleteCast && (
                  <button
                    type="button"
                    onClick={() => onDeleteCast(member.id)}
                    className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-700"
                  >
                    Remove
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wider text-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Call</th>
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Actor / Character</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Makeup</th>
                <th className="px-4 py-3 font-semibold">Wardrobe</th>
                <th className="px-4 py-3 font-semibold">On Set</th>
                <th className="px-4 py-3 font-semibold">Notes</th>
                <th className="px-4 py-3 text-right font-semibold print:hidden">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredCast.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    No cast members match your filter. Add a cast member using Cast Form.
                  </td>
                </tr>
              ) : (
                filteredCast.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-amber-700">
                      {formatDisplayTime(member.callTime)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-bold text-slate-700">
                      {member.castNumber || '—'}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {member.actorName}
                      </p>
                      <p className="text-xs text-slate-500">
                        as {member.characterName}
                        {member.phone ? ` • ${member.phone}` : ''}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          STATUS_BADGES[member.status] ||
                          'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-700">
                      {member.makeupTime ? formatDisplayTime(member.makeupTime) : '—'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-700">
                      {member.wardrobeTime ? formatDisplayTime(member.wardrobeTime) : '—'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-slate-800">
                      {member.onSetTime ? formatDisplayTime(member.onSetTime) : '—'}
                    </td>
                    <td className="max-w-xs px-4 py-3.5 text-xs text-slate-600">
                      {member.notes || '—'}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right print:hidden">
                      <div className="inline-flex items-center gap-2">
                        {onEditCast && (
                          <button
                            type="button"
                            onClick={() => onEditCast(member)}
                            className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            Edit
                          </button>
                        )}
                        {onDeleteCast && (
                          <button
                            type="button"
                            onClick={() => onDeleteCast(member.id)}
                            className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                          >
                            Remove
                          </button>
                        )}
                      </div>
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

export default Cast
