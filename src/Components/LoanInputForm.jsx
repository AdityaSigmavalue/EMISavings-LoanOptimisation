import { useNavigate } from "react-router-dom";
import { useEmiOptimisation } from "../context/EmiOptimisationContext";

export default function LoanInputForm() {
    const { setInputs, calculateBaseInterest } = useEmiOptimisation();

    const navigate = useNavigate()

    return (
        <div className="card shadow-sm border-0 p-4 mb-4" >
            <h5 className="fw-bold mb-4 fs-3">EMI Calculator</h5>
            <div className="p-2"></div>
            <div className="p-2"></div>


            {/* Current EMI */}
            <div className="row align-items-center mb-4">
                <div className="col-12 col-md-4 fw-medium">
                    Current EMI
                </div>
                <div className="col-12 col-md-8">
                    <div className="input-group">
                        <span className="input-group-text">₹</span>
                        <input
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

            <div className="p-2"></div>

            {/* Loan Amount */}
            <div className="row align-items-center mb-3">
                <div className="col-12 col-md-4 fw-medium">
                    Loan Amount
                </div>
                <div className="col-12 col-md-8">
                    <div className="input-group">
                        <span className="input-group-text">₹</span>
                        <input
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

            <div className="p-2"></div>


            {/* Years to Pay */}
            <div className="row align-items-center mb-3">
                <div className="col-12 col-md-4 fw-medium">
                    Years to Pay
                </div>
                <div className="col-12 col-md-8">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Remaining Tenure (Years)"
                        onChange={(e) =>
                            setInputs((p) => ({ ...p, tenure: Number(e.target.value) }))
                        }
                    />
                </div>
            </div>

            <div className="p-2"></div>

            {/* Interest Rate */}
            <div className="row align-items-center mb-3">
                <div className="col-12 col-md-4 fw-medium">
                    Interest Rate
                </div>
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



            <div className="p-2"></div>


            {/* CTA */}
            <div className="d-flex justify-content-end">
                <button
                    className="btn btn-success px-4 py-2 "
                    onClick={() => {
                        calculateBaseInterest()
                        navigate('/analysis')
                    }}
                >
                    Calculate Current Interest
                </button>
            </div>

            {/* Disclaimer */}
            {/* <div className="mt-4 text-muted small">
                <strong>Disclaimer:</strong>
                <br />
                The above calculator is for illustration purposes only. Actual loan
                terms, interest rates, and savings may vary based on lender policies and
                eligibility.
            </div> */}
        </div>
    );
}
