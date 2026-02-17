// The Modal component is responsible for rendering a modal dialog using the HTML <dialog> element.
// It uses the useRef hook to create a reference to the dialog element, and the useEffect hook to 
// show or close the modal based on the open prop. The createPortal function is used to render the
// modal in a specific DOM node outside of the main React component tree.

import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

function Modal({ open, children, onClose }) {
  // Ref to the dialog element, initially is undefined, but will be assigned to the dialog
  // element once it's rendered
  const dialog = useRef();

  // show Modal and close Modal when open changes
  useEffect(() => {
    if (open) {
      console.log('[MODAL]: OPENED');
      dialog.current.showModal();
    } else {
      console.log('[MODAL]: CLOSED');
      dialog.current.close();
    }
  }, [open]);

  return createPortal(
    <dialog className="modal" ref={dialog} onClose={onClose}>
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}

export default Modal;
