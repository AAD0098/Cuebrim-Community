import { contextBridge, ipcRenderer } from 'electron'
import type { Notes } from './journal'

const notebook = {
  load: (): Promise<Notes> => ipcRenderer.invoke('notes:load'),
  save: (value: Notes): Promise<void> => ipcRenderer.invoke('notes:save', value)
}
contextBridge.exposeInMainWorld('notebook', notebook)
declare global {
  interface Window { notebook: typeof notebook }
}
