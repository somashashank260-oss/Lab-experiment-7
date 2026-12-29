
import { useEffect, useRef } from 'react'

function Modal({ isOpen, onClose, children }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    closeRef.current?.focus()

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close dialog"
        >
          X
        </button>

        <h2 id="modal-title">Student Information</h2>

        {children}
      </div>
    </div>
  )
}

export default Modal
