/**
 * Extracts the start time (HH:MM) from a time or range string like "07:45" or "07:45 - 10:30".
 */
export function extractStartTime(value) {
  if (!value || typeof value !== 'string') return ''
  const match = value.match(/(\d{1,2}):(\d{2})/)
  if (!match) return ''
  const hours = match[1].padStart(2, '0')
  const minutes = match[2]
  return `${hours}:${minutes}`
}

/**
 * Converts a time or time-range string into minutes from midnight for chronological sorting.
 */
export function parseTimeToMinutes(value) {
  const start = extractStartTime(value)
  if (!start) return Number.POSITIVE_INFINITY
  const [hoursStr, minutesStr] = start.split(':')
  const hours = Number(hoursStr)
  const minutes = Number(minutesStr)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return Number.POSITIVE_INFINITY
  }
  return hours * 60 + minutes
}

/**
 * Formats a 24-hour "HH:MM" string into a compact 12-hour label like "7:45 AM".
 */
export function formatDisplayTime(value) {
  const start = extractStartTime(value)
  if (!start) return value || 'TBD'
  const [hoursStr, minutesStr] = start.split(':')
  const hours24 = Number(hoursStr)
  const suffix = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return `${hours12}:${minutesStr} ${suffix}`
}

/**
 * Sorts items chronologically by the given time field.
 */
export function sortByTime(items, getTime) {
  return [...items].sort(
    (a, b) => parseTimeToMinutes(getTime(a)) - parseTimeToMinutes(getTime(b)),
  )
}

/**
 * Builds a unified chronological call sheet timeline from shoot details, cast, crew, and scenes.
 */
export function buildTimelineEvents({
  shootDetails = {},
  cast = [],
  crew = [],
  scenes = [],
  includeCrew = false,
}) {
  const events = []

  if (shootDetails.generalCrewCall) {
    events.push({
      id: 'milestone-general-call',
      type: 'milestone',
      time: shootDetails.generalCrewCall,
      title: 'General Call Time',
      subtitle: shootDetails.location
        ? `Location: ${shootDetails.location}`
        : 'All crew report to basecamp',
      badge: 'Call',
    })
  }

  cast.forEach((member) => {
    events.push({
      id: `cast-${member.id}`,
      type: 'cast',
      time: member.callTime || '',
      title: member.actorName,
      subtitle: `as ${member.characterName}`,
      meta: [
        member.onSetTime ? `On Set ${formatDisplayTime(member.onSetTime)}` : '',
        member.notes || '',
      ]
        .filter(Boolean)
        .join(' • '),
      badge: member.castNumber ? `Cast #${member.castNumber}` : 'Cast',
      status: member.status,
    })
  })

  scenes.forEach((scene) => {
    const context = [scene.intExt, scene.locationName, scene.dayNight]
      .filter(Boolean)
      .join(' ')
    events.push({
      id: `scene-${scene.id}`,
      type: 'scene',
      time: scene.scheduledTime || '',
      rawTimeRange: scene.scheduledTime || '',
      title: `Scene ${scene.sceneNumber}`,
      subtitle: scene.description || context || 'Scheduled scene',
      meta:
        scene.description && context
          ? `${context}${scene.pages ? ` • ${scene.pages} pgs` : ''}`
          : scene.pages
            ? `${scene.pages} pgs`
            : '',
      badge: 'Scene',
      status: scene.status,
    })
  })

  if (includeCrew) {
    crew.forEach((member) => {
      events.push({
        id: `crew-${member.id}`,
        type: 'crew',
        time: member.callTime || '',
        title: member.name,
        subtitle: `${member.role} (${member.department})`,
        meta: member.walkieChannel ? `Walkie ${member.walkieChannel}` : '',
        badge: 'Crew',
      })
    })
  }

  if (shootDetails.lunchTime) {
    events.push({
      id: 'milestone-lunch',
      type: 'milestone',
      time: shootDetails.lunchTime,
      title: 'Lunch Break',
      subtitle: 'Catered meal / 60 min',
      badge: 'Break',
    })
  }

  if (shootDetails.estimatedWrap) {
    events.push({
      id: 'milestone-wrap',
      type: 'milestone',
      time: shootDetails.estimatedWrap,
      title: 'Estimated Wrap',
      subtitle: 'Camera wrap & equipment strike',
      badge: 'Wrap',
    })
  }

  const typePriority = {
    milestone: 0,
    crew: 1,
    cast: 2,
    scene: 3,
  }

  return events.sort((a, b) => {
    const diff = parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time)
    if (diff !== 0) return diff
    return (typePriority[a.type] ?? 9) - (typePriority[b.type] ?? 9)
  })
}

