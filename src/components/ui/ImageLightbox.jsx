import Modal from './Modal'
import './ImageLightbox.css'

/**
 * ImageLightbox — full-screen image viewer
 *
 * @param {object|null} image      — active image object (with src, caption, etc) or null
 * @param {Function}    onClose    — called to close the lightbox
 * @param {React.ref}   triggerRef — the button that triggered it, for focus return
 */
function ImageLightbox({ image, onClose, triggerRef }) {
  const isOpen = image !== null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      labelledBy="lightbox-caption"
      className="lightbox-backdrop"
    >
      {/* ── Close Button ── */}
      <button
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close image viewer"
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

      {/* ── Image & Content ── */}
      {image && (
        <div
          className="lightbox__content"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <div className="lightbox__image-wrap">
            <img
              src={image.image}
              alt={image.caption}
              className="lightbox__image"
              loading="eager"
              draggable="false"
            />
          </div>
          
          <div className="lightbox__footer">
            <h3 id="lightbox-caption" className="lightbox__caption">
              {image.caption}
            </h3>
            {image.location && (
              <span className="lightbox__location">{image.location}</span>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}

export default ImageLightbox
