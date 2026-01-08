export default function RequiredFieldsModal({ show, onClose }) {
    if (!show) return null;

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{ background: "rgba(0,0,0,0.3)", zIndex: 1050 }}
        >
            <div className="card p-4 shadow-lg border-success"
                style={{ background: "#d4edda", minWidth: "350px" }}>

                <h5 className="fw-bold text-success mb-2">All Fields Required</h5>
                <p className="text-success-emphasis mb-3">
                    Please fill in all the fields before proceeding.
                </p>

                <button className="btn btn-success px-4" onClick={onClose}>
                    Okay, Got it
                </button>
            </div>
        </div>
    );
}
