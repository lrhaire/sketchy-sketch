import { useSketchCanvas } from '../hooks/useSketchCanvas.js'

export function CanvasPanel({
  tool,
  brushColor,
  brushSize,
  showGrid,
  strokes,
  onStrokesChange,
}) {
  const {
    canvasRef,
    canvasWrapRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerLeave,
    handleSave,
  } = useSketchCanvas({
    tool,
    brushColor,
    brushSize,
    strokes,
    onStrokesChange,
  })

  return (
    <section className="canvas-panel">
      <div className="canvas-header">
        <div>
          <h2>Canvas</h2>
          <p>
            Draw with the brush, switch to eraser when you want to remove part of
            a stroke, and export the result as a PNG.
          </p>
        </div>
        <div className="canvas-actions">
          <p className="stroke-count">{strokes.length} saved stroke(s)</p>
          <button type="button" className="primary-button" onClick={handleSave}>
            Save PNG
          </button>
        </div>
      </div>

      <div
        className={showGrid ? 'canvas-wrap' : 'canvas-wrap canvas-wrap-plain'}
        ref={canvasWrapRef}
      >
        <canvas
          ref={canvasRef}
          className={tool === 'eraser' ? 'sketch-canvas erasing' : 'sketch-canvas'}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
        />
      </div>
    </section>
  )
}
