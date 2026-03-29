import { useEffect, useRef } from 'react'
import { drawStroke } from '../lib/drawing.js'

export function useSketchCanvas({
  tool,
  brushColor,
  brushSize,
  strokes,
  onStrokesChange,
}) {
  const canvasRef = useRef(null)
  const canvasWrapRef = useRef(null)
  const isDrawingRef = useRef(false)
  const activeStrokeRef = useRef(null)
  const strokesRef = useRef(strokes)

  function redrawCanvas(strokesToDraw, previewStroke) {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    const pixelRatio = window.devicePixelRatio || 1

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)

    strokesToDraw.forEach((stroke) => {
      drawStroke(context, stroke)
    })

    if (previewStroke) {
      drawStroke(context, previewStroke)
    }
  }

  useEffect(() => {
    strokesRef.current = strokes
    redrawCanvas(strokes)
  }, [strokes])

  useEffect(() => {
    function resizeCanvas() {
      const canvas = canvasRef.current
      const canvasWrap = canvasWrapRef.current

      if (!canvas || !canvasWrap) {
        return
      }

      const bounds = canvasWrap.getBoundingClientRect()
      const pixelRatio = window.devicePixelRatio || 1

      canvas.width = bounds.width * pixelRatio
      canvas.height = bounds.height * pixelRatio
      canvas.style.width = `${bounds.width}px`
      canvas.style.height = `${bounds.height}px`

      const context = canvas.getContext('2d')
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.clearRect(0, 0, bounds.width, bounds.height)
      redrawCanvas(strokesRef.current)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  function getPoint(event) {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  function redrawWithPreview(previewStroke) {
    redrawCanvas(strokesRef.current, previewStroke)
  }

  function handlePointerDown(event) {
    event.preventDefault()

    const point = getPoint(event)
    const nextStroke = {
      tool,
      color: brushColor,
      size: brushSize,
      points: [point],
    }

    isDrawingRef.current = true
    activeStrokeRef.current = nextStroke
    event.currentTarget.setPointerCapture(event.pointerId)
    redrawWithPreview(nextStroke)
  }

  function handlePointerMove(event) {
    if (!isDrawingRef.current || !activeStrokeRef.current) {
      return
    }

    const point = getPoint(event)

    activeStrokeRef.current = {
      ...activeStrokeRef.current,
      points: [...activeStrokeRef.current.points, point],
    }

    redrawWithPreview(activeStrokeRef.current)
  }

  function finishStroke() {
    if (!isDrawingRef.current || !activeStrokeRef.current) {
      return
    }

    const completedStroke = activeStrokeRef.current
    const nextStrokes = [...strokesRef.current, completedStroke]

    strokesRef.current = nextStrokes
    redrawCanvas(nextStrokes)
    onStrokesChange(nextStrokes)
    isDrawingRef.current = false
    activeStrokeRef.current = null
  }

  function handlePointerUp(event) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    finishStroke()
  }

  function handlePointerLeave() {
    finishStroke()
  }

  function handleSave() {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = url
    link.download = 'sketch.png'
    link.click()
  }

  return {
    canvasRef,
    canvasWrapRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerLeave,
    handleSave,
  }
}
