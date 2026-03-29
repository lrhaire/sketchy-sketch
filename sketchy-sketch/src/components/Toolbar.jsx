import { initialPalette } from '../lib/drawing.js'

export function Toolbar({
  tool,
  onToolChange,
  showGrid,
  onShowGridChange,
  brushColor,
  onBrushColorChange,
  brushSize,
  onBrushSizeChange,
  strokesCount,
  redoCount,
  onUndo,
  onRedo,
  onClear,
}) {
  return (
    <div className="toolbar" aria-label="Drawing tools">
      <div className="tool-group">
        <span>Tool</span>
        <div className="segmented-control" role="group" aria-label="Tool picker">
          <button
            type="button"
            className={tool === 'brush' ? 'segment active' : 'segment'}
            onClick={() => onToolChange('brush')}
            aria-pressed={tool === 'brush'}
          >
            Brush
          </button>
          <button
            type="button"
            className={tool === 'eraser' ? 'segment active' : 'segment'}
            onClick={() => onToolChange('eraser')}
            aria-pressed={tool === 'eraser'}
          >
            Eraser
          </button>
        </div>
      </div>

      <label className="tool-group">
        <span>{tool === 'brush' ? 'Brush size' : 'Eraser size'}</span>
        <input
          type="range"
          min="2"
          max="24"
          value={brushSize}
          onChange={(event) => onBrushSizeChange(Number(event.target.value))}
        />
        <strong>{brushSize}px</strong>
      </label>

      <div className="tool-group">
        <span>Color</span>
        <div className="palette">
          {initialPalette.map((color) => (
            <button
              key={color}
              type="button"
              className={color === brushColor ? 'swatch active' : 'swatch'}
              style={{ '--swatch-color': color }}
              onClick={() => onBrushColorChange(color)}
              aria-label={`Choose ${color} brush`}
              aria-pressed={color === brushColor}
              disabled={tool === 'eraser'}
            />
          ))}
        </div>
        <p className="tool-hint">
          {tool === 'brush'
            ? 'Choose a brush color.'
            : 'Eraser ignores color and removes pixels from the current sketch.'}
        </p>
      </div>

      <label className="toggle-row">
        <input
          type="checkbox"
          checked={showGrid}
          onChange={(event) => onShowGridChange(event.target.checked)}
        />
        <span>Show gridlines</span>
      </label>

      <div className="action-row">
        <button type="button" onClick={onUndo} disabled={strokesCount === 0}>
          Undo
        </button>
        <button type="button" onClick={onRedo} disabled={redoCount === 0}>
          Redo
        </button>
        <button type="button" onClick={onClear} disabled={strokesCount === 0}>
          Clear
        </button>
      </div>
    </div>
  )
}
