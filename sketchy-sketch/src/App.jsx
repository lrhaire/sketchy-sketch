import { useEffect, useState } from 'react'
import { CanvasPanel } from './components/CanvasPanel.jsx'
import { SketchLibrary } from './components/SketchLibrary.jsx'
import { Toolbar } from './components/Toolbar.jsx'
import { initialPalette } from './lib/drawing.js'
import {
  GRID_VISIBILITY_STORAGE_KEY,
  loadSavedGridVisibility,
  loadSavedSketches,
  loadSavedStrokes,
  SAVED_SKETCHES_STORAGE_KEY,
  STROKES_STORAGE_KEY,
} from './lib/storage.js'
import './App.css'

function App() {
  const [tool, setTool] = useState('brush')
  const [brushColor, setBrushColor] = useState(initialPalette[0])
  const [brushSize, setBrushSize] = useState(6)
  const [showGrid, setShowGrid] = useState(() => loadSavedGridVisibility())
  const [strokes, setStrokes] = useState(() => loadSavedStrokes())
  const [redoStack, setRedoStack] = useState([])
  const [savedSketches, setSavedSketches] = useState(() => loadSavedSketches())
  const [currentSketchId, setCurrentSketchId] = useState(null)
  const [sketchName, setSketchName] = useState('')

  useEffect(() => {
    window.localStorage.setItem(STROKES_STORAGE_KEY, JSON.stringify(strokes))
  }, [strokes])

  useEffect(() => {
    window.localStorage.setItem(
      SAVED_SKETCHES_STORAGE_KEY,
      JSON.stringify(savedSketches),
    )
  }, [savedSketches])

  useEffect(() => {
    window.localStorage.setItem(
      GRID_VISIBILITY_STORAGE_KEY,
      JSON.stringify(showGrid),
    )
  }, [showGrid])

  function handleUndo() {
    setStrokes((currentStrokes) => {
      const strokeToUndo = currentStrokes.at(-1)

      if (!strokeToUndo) {
        return currentStrokes
      }

      setRedoStack((currentRedoStack) => [...currentRedoStack, strokeToUndo])
      return currentStrokes.slice(0, -1)
    })
  }

  function handleRedo() {
    setRedoStack((currentRedoStack) => {
      const strokeToRestore = currentRedoStack.at(-1)

      if (!strokeToRestore) {
        return currentRedoStack
      }

      setStrokes((currentStrokes) => [...currentStrokes, strokeToRestore])
      return currentRedoStack.slice(0, -1)
    })
  }

  function handleClear() {
    setStrokes([])
    setRedoStack([])
  }

  function handleStrokesChange(nextStrokes) {
    setStrokes(nextStrokes)
    setRedoStack([])
  }

  function handleCreateNewSketch() {
    setCurrentSketchId(null)
    setSketchName('')
    setStrokes([])
    setRedoStack([])
  }

  function handleSaveSketch() {
    const trimmedName = sketchName.trim() || 'Untitled sketch'
    const nextId = currentSketchId ?? crypto.randomUUID()
    const savedAt = new Date().toISOString()

    const nextSketch = {
      id: nextId,
      name: trimmedName,
      strokes,
      updatedAt: savedAt,
    }

    setSavedSketches((currentSketches) => {
      const withoutCurrent = currentSketches.filter((sketch) => sketch.id !== nextId)

      return [nextSketch, ...withoutCurrent].sort(
        (left, right) => new Date(right.updatedAt) - new Date(left.updatedAt),
      )
    })

    setCurrentSketchId(nextId)
    setSketchName(trimmedName)
  }

  function handleLoadSketch(sketchId) {
    const sketchToLoad = savedSketches.find((sketch) => sketch.id === sketchId)

    if (!sketchToLoad) {
      return
    }

    setCurrentSketchId(sketchToLoad.id)
    setSketchName(sketchToLoad.name)
    setStrokes(sketchToLoad.strokes)
    setRedoStack([])
  }

  function handleDeleteSketch(sketchId) {
    setSavedSketches((currentSketches) =>
      currentSketches.filter((sketch) => sketch.id !== sketchId),
    )

    if (currentSketchId === sketchId) {
      handleCreateNewSketch()
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target
      const isEditableElement =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)

      if (isEditableElement) {
        return
      }

      const modifierPressed = event.metaKey || event.ctrlKey

      if (!modifierPressed) {
        return
      }

      const key = event.key.toLowerCase()

      if ((key === 'z' && event.shiftKey) || key === 'y') {
        if (redoStack.length === 0) {
          return
        }

        event.preventDefault()
        handleRedo()
        return
      }

      if (key === 'z') {
        if (strokes.length === 0) {
          return
        }

        event.preventDefault()
        handleUndo()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [redoStack.length, strokes.length])

  return (
    <main className="app-shell">
      <section className="intro-panel">
        <h1>Sketchy Sketch</h1>
        <p className="intro-copy">
          This fancy canvas will autosave your current draft, and you can also
          keep a small library of named sketches. Save a version, load it later,
          update it in place, or start a brand-new sketch without losing the
          others!  
        </p>

        <Toolbar
          tool={tool}
          onToolChange={setTool}
          showGrid={showGrid}
          onShowGridChange={setShowGrid}
          brushColor={brushColor}
          onBrushColorChange={setBrushColor}
          brushSize={brushSize}
          onBrushSizeChange={setBrushSize}
          strokesCount={strokes.length}
          redoCount={redoStack.length}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onClear={handleClear}
        />

        <SketchLibrary
          sketchName={sketchName}
          onSketchNameChange={setSketchName}
          savedSketches={savedSketches}
          activeSketchId={currentSketchId}
          onSaveSketch={handleSaveSketch}
          onLoadSketch={handleLoadSketch}
          onDeleteSketch={handleDeleteSketch}
          onCreateNewSketch={handleCreateNewSketch}
        />
      </section>

      <CanvasPanel
        tool={tool}
        brushColor={brushColor}
        brushSize={brushSize}
        showGrid={showGrid}
        strokes={strokes}
        onStrokesChange={handleStrokesChange}
      />
    </main>
  )
}

export default App
