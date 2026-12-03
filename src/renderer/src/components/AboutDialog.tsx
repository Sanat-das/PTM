import { Info, X } from 'lucide-react'
import { APP_MAKER, APP_NAME, APP_TAGLINE, PTM_VERSION } from '../../../shared/version.ts'
import { Overlay } from './SettingsPanel.tsx'

export function AboutDialog({ onClose }: { onClose: () => void }) {
  return (
    <Overlay onClose={onClose} label="About">
      <header className="flex items-center gap-3 border-b border-ink-700 px-5 py-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-600/50 bg-accent-600/15 text-accent-400">
          <Info size={18} />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-mist-100">{APP_NAME}</h2>
          <p className="text-[11px] text-mist-400">Version {PTM_VERSION}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close about"
          className="ml-auto rounded p-1 text-mist-400 transition-colors hover:bg-ink-700 hover:text-mist-100"
        >
          <X size={16} />
        </button>
      </header>

      <div className="flex flex-col gap-4 p-5 text-xs leading-relaxed text-mist-200">
        <p className="text-sm font-medium text-mist-100">{APP_TAGLINE}</p>
        <p>
          PTM searches public torrent indexes in parallel, filters results by theme and quality,
          and lets you preview a release with trailers and reviews before playing it. Torrents and
          local files stream through a local server so the player can seek, subtitle and decode
          hardware-accelerated video.
        </p>

        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 rounded-lg border border-ink-700 bg-ink-800 p-4">
          <dt className="text-mist-400">Version</dt>
          <dd className="font-mono text-mist-100">{PTM_VERSION}</dd>
          <dt className="text-mist-400">Made by</dt>
          <dd className="font-medium text-mist-100">{APP_MAKER}</dd>
          <dt className="text-mist-400">Built with</dt>
          <dd>Electron, React, TypeScript</dd>
          <dt className="text-mist-400">License</dt>
          <dd>MIT</dd>
        </dl>

        <p className="text-[11px] text-mist-400">
          Playback needs the bundled FFmpeg binary. Metadata and trailers are optional and come
          from public services.
        </p>
      </div>
    </Overlay>
  )
}
