export function SketchLibrary({
  sketchName,
  onSketchNameChange,
  savedSketches,
  activeSketchId,
  onSaveSketch,
  onLoadSketch,
  onDeleteSketch,
  onCreateNewSketch,
}) {
  return (
    <section className="library-panel">
      <div className="library-header">
        <div>
          <h2>Sketchy's Library</h2>
          <p>Save your canvas now, and then load or update them later</p>
        </div>
        <button type="button" onClick={onCreateNewSketch}>
          New sketch
        </button>
      </div>

      <div className="library-save-row">
        <label className="library-field">
          <span>Sketch name</span>
          <input
            type="text"
            value={sketchName}
            onChange={(event) => onSketchNameChange(event.target.value)}
            placeholder="Morning idea"
          />
        </label>
        <button type="button" className="primary-button" onClick={onSaveSketch}>
          Save sketch
        </button>
      </div>

      <div className="library-list">
        {savedSketches.length === 0 ? (
          <p className="empty-library">
            No saved sketches yet. Name the current canvas and save it.
          </p>
        ) : (
          savedSketches.map((sketch) => (
            <article
              key={sketch.id}
              className={
                sketch.id === activeSketchId
                  ? 'saved-sketch active'
                  : 'saved-sketch'
              }
            >
              <div className="saved-sketch-copy">
                <h3>{sketch.name}</h3>
                <p>
                  {sketch.strokes.length} stroke(s) saved on{' '}
                  {new Date(sketch.updatedAt).toLocaleString()}
                </p>
              </div>
              <div className="saved-sketch-actions">
                <button type="button" onClick={() => onLoadSketch(sketch.id)}>
                  Load
                </button>
                <button type="button" onClick={() => onDeleteSketch(sketch.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}
