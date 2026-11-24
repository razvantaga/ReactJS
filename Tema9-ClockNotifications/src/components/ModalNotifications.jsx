export default function ModalNotification({ task, setNotificationModal, handleDelete }) {

    if (!task) {
        return null;
    }

    return (
        <div className="modal" tabIndex="-1" role="dialog" id="notificationModal">
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={() => setNotificationModal(false)}>
                        <span aria-hidden="true">&times;</span>
                    </button>
                    <h2>{task.title} - {task.date.replace("T", " ")}</h2>
                    <p >{task.description}</p>
                    <a href="#" onClick={(event) => { event.preventDefault(); handleDelete(task.id); }}>Got it</a>
                </div>
            </div>
        </div>
    );
}