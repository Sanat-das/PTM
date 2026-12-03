import { useEffect, useRef } from 'react'
import { useUiStore } from '../lib/store.ts'

export function Overlay({
  title,
  onClose,
  children,
  label
}: {
  title?: string
  onClose: () => void
  children: React.ReactNode
  /** Accessible name for the dialog; falls back to `title`. */
  label?: string
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  // Focus management: land focus inside on open, trap Tab/Shift+Tab within
  // the dialog, and restore focus to whatever opened it on close.
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null
    panelRef.current?.focus()
    return () => previousFocus.current?.focus?.()
  }, [])

  // Escape closes the overlay; Tab cycles within it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // The player sits above every panel and owns the keyboard while open.
      // Without this, Escape would close both the player and the panel below.
      if (useUiStore.getState().player) return
      if (event.key === 'Escape') {
        event.stopPropagation()
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement as HTMLElement | null
      if (event.shiftKey) {
        if (!active || active === first || !panel.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (!active || active === last || !panel.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-40 flex items-start justify-center bg-black/60 p-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label ?? title ?? 'Dialog'}
        tabIndex={-1}
        className="flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-ink-600 bg-ink-850 shadow-2xl outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}
