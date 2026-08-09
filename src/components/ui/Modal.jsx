import { useEffect, useRef, useCallback } from 'react'
import './Modal.css'

/**
 * Modal — shared base dialog component
 *
 * Props:
 *   isOpen      {boolean}           — controls visibility
 *   onClose     {Function}          — called to close
 *   triggerRef  {React.ref|null}    — element that triggered open; focus returns here
 *   labelledBy  {string}            — id of the element that labels this dialog
 *   className   {string}            — extra class on the backdrop (for variant styling)
 *   children    {ReactNode}         — panel contents
 *
 * Features:
 *   - role="dialog" + aria-modal + aria-labelledby
 *   - Focus moves to first focusable child on open
 *   - Focus returns to triggerRef on close
 *   - Tab focus trap within panel
 *   - Escape key closes
 *   - Backdrop click closes
 *   - document.body scroll locked while open
 *   - CSS fade + scale entrance / exit (opacity + transform on panel)
 */
function Modal({
  isOpen,
  onClose,
  triggerRef = null,
  labelledBy,
  className = '',
  children,
}) {
  const panelRef    = useRef(null)
  const closingRef  = useRef(false)  /* prevents double-fire during exit */

  /* ── Scroll lock ──────────────────────────────────────────── */
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = prev }
    }
  }, [isOpen])

  /* ── Focus: move in on open, return to trigger on close ───── */
  useEffect(() => {
    if (isOpen && panelRef.current) {
      requestAnimationFrame(() => {
        const focusable = panelRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        focusable?.[0]?.focus()
      })
      closingRef.current = false
    }

    if (!isOpen && !closingRef.current && triggerRef?.current) {
      closingRef.current = true
      triggerRef.current.focus()
    }
  }, [isOpen, triggerRef])

  /* ── Focus trap ───────────────────────────────────────────── */
  useEffect(() => {
    if (!isOpen || !panelRef.current) return
    const panel    = panelRef.current
    const getFocusable = () => panel.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )

    const handleTab = (e) => {
      if (e.key !== 'Tab') return
      const focusable = getFocusable()
      if (!focusable.length) { e.preventDefault(); return }
      const first = focusable[0]
      const last  = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }

    document.addEventListener('keydown', handleTab)
    return () => document.removeEventListener('keydown', handleTab)
  }, [isOpen])

  /* ── Escape key ───────────────────────────────────────────── */
  const handleClose = useCallback(() => onClose(), [onClose])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, handleClose])

  /* ── Backdrop click ───────────────────────────────────────── */
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) handleClose()
  }

  return (
    <div
      className={`modal-backdrop${isOpen ? ' is-open' : ''}${className ? ` ${className}` : ''}`}
      role={isOpen ? 'dialog' : undefined}
      aria-modal={isOpen ? 'true' : undefined}
      aria-labelledby={isOpen && labelledBy ? labelledBy : undefined}
      aria-hidden={!isOpen}
      onClick={handleBackdropClick}
    >
      {/* Panel only rendered while open — avoids stale content in
          the accessibility tree when modal is closed              */}
      {isOpen && (
        <div className="modal-panel" ref={panelRef}>
          {children}
        </div>
      )}
    </div>
  )
}

export default Modal
