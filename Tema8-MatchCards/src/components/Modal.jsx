import { createPortal } from 'react-dom';

export function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return createPortal(

        <div className="modal" tabIndex="-1" role="dialog" id="formModal" >
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={onClose}><i
                        className="fa-solid fa-xmark"></i></button>
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
}
