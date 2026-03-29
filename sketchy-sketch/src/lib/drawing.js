export const initialPalette = [
  '#0f172a',
  '#ef4444',
  '#22c55e',
  '#3b82f6',
  '#f59e0b',
]

export function drawStroke(context, stroke) {
  if (!stroke || stroke.points.length === 0) {
    return
  }

  context.save()
  context.lineWidth = stroke.size
  context.lineJoin = 'round'
  context.lineCap = 'round'
  context.globalCompositeOperation =
    stroke.tool === 'eraser' ? 'destination-out' : 'source-over'

  if (stroke.points.length === 1) {
    const [point] = stroke.points
    context.beginPath()
    context.arc(point.x, point.y, stroke.size / 2, 0, Math.PI * 2)

    if (stroke.tool === 'eraser') {
      context.fillStyle = 'rgba(0, 0, 0, 1)'
    } else {
      context.fillStyle = stroke.color
    }

    context.fill()
    context.restore()
    return
  }

  context.beginPath()
  context.moveTo(stroke.points[0].x, stroke.points[0].y)

  stroke.points.slice(1).forEach((point) => {
    context.lineTo(point.x, point.y)
  })

  if (stroke.tool === 'eraser') {
    context.strokeStyle = 'rgba(0, 0, 0, 1)'
  } else {
    context.strokeStyle = stroke.color
  }

  context.stroke()
  context.restore()
}
