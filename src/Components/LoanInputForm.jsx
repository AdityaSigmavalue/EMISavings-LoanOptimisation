import { useNavigate } from "react-router-dom";
import { useEmiOptimisation } from "../context/EmiOptimisationContext";
import RequiredFieldsModal from "./RequiredFieldsModal"; // ✅ Import modal
import { useState } from "react";
export default function LoanInputForm() {
    const { setInputs, calculateBaseInterest, inputs } = useEmiOptimisation();
    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(false);

    // ✅ Validation + Navigation
    const validateAndNavigate = () => {
        const { emi, loan, tenure, rate } = inputs;

        if (!emi || !loan || !tenure || !rate) {
            setShowModal(true); // ❗ Show success-green modal
            return;
        }

        calculateBaseInterest();
        navigate("/analysis");
    };

    return (
        <>
            {/* Modal */}
            <RequiredFieldsModal
                show={showModal}
                onClose={() => setShowModal(false)}
            />

            {/* Original card */}
            <div className="card shadow-sm border-0 p-4 mb-4">
                <h5 className="fw-bold mb-4 fs-3">EMI Calculator</h5>
                <div className="p-2"></div>

                {/* Current EMI */}
                <div className="row align-items-center mb-4">
                    <div className="col-12 col-md-4 fw-medium">Current EMI</div>
                    <div className="col-12 col-md-8">
                        <div className="input-group">
                            <span className="input-group-text">₹</span>
                            <input
                                required
                                type="number"
                                className="form-control"
                                placeholder="Current EMI"
                                onChange={(e) =>
                                    setInputs((p) => ({ ...p, emi: Number(e.target.value) }))
                                }
                            />
                        </div>
                    </div>
                </div>

                {/* Loan Amount */}
                <div className="row align-items-center mb-3">
                    <div className="col-12 col-md-4 fw-medium">Loan Amount</div>
                    <div className="col-12 col-md-8">
                        <div className="input-group">
                            <span className="input-group-text">₹</span>
                            <input
                                required
                                type="number"
                                className="form-control"
                                placeholder="Outstanding Loan Amount"
                                onChange={(e) =>
                                    setInputs((p) => ({ ...p, loan: Number(e.target.value) }))
                                }
                            />
                        </div>
                    </div>
                </div>

                {/* Tenure */}
                <div className="row align-items-center mb-3">
                    <div className="col-12 col-md-4 fw-medium">Years to Pay</div>
                    <div className="col-12 col-md-8">
                        <input
                            required
                            type="number"
                            className="form-control"
                            placeholder="Remaining Tenure (Years)"
                            onChange={(e) =>
                                setInputs((p) => ({ ...p, tenure: Number(e.target.value) }))
                            }
                        />
                    </div>
                </div>

                {/* Rate */}
                <div className="row align-items-center mb-3">
                    <div className="col-12 col-md-4 fw-medium">Interest Rate</div>
                    <div className="col-12 col-md-8">
                        <div className="input-group">
                            <input
                                type="number"
                                className="form-control"
                                placeholder="Interest Rate"
                                onChange={(e) =>
                                    setInputs((p) => ({ ...p, rate: Number(e.target.value) }))
                                }
                            />
                            <span className="input-group-text">%</span>
                        </div>
                    </div>
                </div>

                {/* Button */}
                <div className="d-flex justify-content-end mt-3">
                    <button
                        className="btn btn-success px-4 py-2"
                        onClick={validateAndNavigate}
                        type="button"
                    >
                        Calculate Current Interest
                    </button>
                </div>
            </div>
        </>
    );
}
