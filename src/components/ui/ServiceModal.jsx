import Modal from './Modal'
import './ServiceModal.css'

/**
 * ServiceModal — centered dialog for service detail
 *
 * Delegates all modal infrastructure (backdrop, scroll lock, focus
 * management, escape key, focus trap, animation) to the shared
 * Modal base component in Modal.jsx.
 *
 * @param {object|null} props.service   — active service entry, or null
 * @param {Function}    props.onClose   — called to close the modal
 * @param {React.ref}   props.triggerRef — tile button that opened modal;
 *                                         focus returns here on close
 */
function ServiceModal({ service, onClose, triggerRef }) {
  const isOpen = service !== null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      labelledBy="svc-modal-title"
      className="svc-modal-backdrop"
    >
      {/* Panel contents — only rendered when isOpen (Modal handles this) */}
      <div className="svc-modal__panel">

        {/* ── Close button ── */}
        <button
          className="svc-modal__close"
          onClick={onClose}
          aria-label="Close service detail"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* ── Service image ── */}
        {service && (
          <>
            <div className="svc-modal__image-wrap">
              <img
                src={service.image}
                alt={`${service.title} — Studio 2020 Architects`}
                className="svc-modal__image"
                loading="eager"
                draggable="false"
              />
            </div>

            {/* ── Service content ── */}
            <div className="svc-modal__content">
              <span className="svc-modal__number" aria-hidden="true">
                {String(service.id).padStart(2, '0')}
              </span>
              <h2 id="svc-modal-title" className="svc-modal__title">
                {service.title}
              </h2>
              <div className="svc-modal__rule" aria-hidden="true" />
              <p className="svc-modal__desc">{service.description}</p>
              <p className="svc-modal__expanded">{service.expandedText}</p>
            </div>
          </>
        )}

      </div>
    </Modal>
  )
}

export default ServiceModal

