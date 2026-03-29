export const STROKES_STORAGE_KEY = 'sketch-pad-strokes'
export const GRID_VISIBILITY_STORAGE_KEY = 'sketch-pad-show-grid'
export const SAVED_SKETCHES_STORAGE_KEY = 'sketch-pad-saved-sketches'

export function loadSavedStrokes() {
  try {
    const savedValue = window.localStorage.getItem(STROKES_STORAGE_KEY)

    if (!savedValue) {
      return []
    }

    const parsedValue = JSON.parse(savedValue)

    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}

export function loadSavedGridVisibility() {
  try {
    const savedValue = window.localStorage.getItem(GRID_VISIBILITY_STORAGE_KEY)

    if (savedValue === null) {
      return true
    }

    return savedValue === 'true'
  } catch {
    return true
  }
}

export function loadSavedSketches() {
  try {
    const savedValue = window.localStorage.getItem(SAVED_SKETCHES_STORAGE_KEY)

    if (!savedValue) {
      return []
    }

    const parsedValue = JSON.parse(savedValue)

    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}
