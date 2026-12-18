import type { Rectangle } from "electron"

export function getWindowMinimum(workArea: Rectangle) {
  return { minWidth: Math.min(750, workArea.width), minHeight: Math.min(550, workArea.height) }
}

export function fitWindowToWorkArea(requested: Rectangle, workArea: Rectangle): Rectangle {
  const { minWidth, minHeight } = getWindowMinimum(workArea)
  const width = Math.min(workArea.width, Math.max(minWidth, Math.ceil(requested.width)))
  const height = Math.min(workArea.height, Math.max(minHeight, Math.ceil(requested.height)))
  return {
    x: Math.max(workArea.x, Math.min(requested.x, workArea.x + workArea.width - width)),
    y: Math.max(workArea.y, Math.min(requested.y, workArea.y + workArea.height - height)),
    width,
    height
  }
}
