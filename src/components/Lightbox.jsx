import { useEffect, useRef } from "react";

// Full-size image viewer. The native dialog handles Escape and focus.
function Lightbox({ image, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (image) dialog.current.showModal();
  }, [image]);

  const close = () => dialog.current.close();

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={image?.alt}
      onClose={onClose}
      onClick={(event) => event.target.tagName !== "IMG" && close()}
    >
      {image && (
        <>
          <button type="button" className="button" onClick={close}>Close</button>
          <div className="lightbox-scroll">
            <img src={image.src} alt={image.alt} />
          </div>
        </>
      )}
    </dialog>
  );
}

export default Lightbox;
