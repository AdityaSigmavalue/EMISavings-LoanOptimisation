import { useQueryParams } from '../hooks/useQueryParams.js' // adjust path

export default function ContextHeader() {
    // const { bankName, loanType, purpose } = useQueryParams()
    useQueryParams()

    return (
        // <div className="card border-0 p-5   " style={{
        //     background: "linear-gradient(135deg, #b3e7d7ff, #e3fff7ff)"
        // }}>

        //     {/* Title (Centered with Icon) */}
        //     <div className="text-center mb-4">
        //         <i className="bi bi-bank2 fs-1 text-primary mb-3"></i>
        //         <h4 className="fw-bold text-dark mb-0">EMI Savings & Loan Optimisation</h4>
        //     </div>

        //     {/* Context Row */}
        //     <div className="d-flex justify-content-center align-items-center gap-4 text-muted small pb-0">
        //         <div className="d-flex align-items-center gap-2">
        //             <i className="bi bi-bank2 text-primary fs-5"></i>
        //             <span>
        //                 Bank: <strong className="text-dark fw-semibold fs-5">HDFC Bank</strong>
        //             </span>
        //         </div>

        //         <div className="vr bg-secondary"></div>

        //         <div className="d-flex align-items-center gap-2">
        //             <i className="bi bi-house-heart text-success fs-5"></i>
        //             <span>
        //                 Loan Type: <strong className="text-dark fw-semibold fs-5">Home Loan</strong>
        //             </span>
        //         </div>

        //         <div className="vr bg-secondary"></div>

        //         <div className="d-flex align-items-center gap-2">
        //             <i className="bi bi-arrow-repeat text-warning fs-5"></i>
        //             <span>
        //                 Purpose:{' '}
        //                 <strong className="text-dark fw-semibold fs-5 px-2">
        //                     EMI Optimisation / Balance Transfer
        //                 </strong>
        //             </span>
        //         </div>
        //     </div>
        // </div>

        <div
            className="card border-0 p-4 p-md-5"
            style={{
                background: "linear-gradient(135deg, #8ed4bfff, #e3fff7ff)",

            }}
        >
            {/* Title */}
            <div className="text-center mb-4">
                <i className="bi bi-bank2 fs-1 text-primary mb-3"></i>
                <h4 className="fw-bold text-dark mb-0">EMI Savings & Loan Optimisation</h4>
            </div>

            {/* Responsive Context Section */}
            <div className="container">

                <div className="row gy-2 gx-3 justify-content-center small text-muted">

                    {/* Bank + Loan Type (Same Line on Mobile) */}
                    <div className="col-12 d-flex justify-content-center gap-4 d-md-none">
                        {/* Bank */}
                        <div className="d-flex align-items-center gap-1">
                            <i className="bi bi-bank2 text-primary fs-6"></i>
                            <span>
                                Bank: <strong className="text-dark fw-semibold">HDFC</strong>
                            </span>
                        </div>

                        {/* Loan Type */}
                        <div className="d-flex align-items-center gap-1">
                            <i className="bi bi-house-heart text-success fs-6"></i>
                            <span>
                                Loan: <strong className="text-dark fw-semibold">Home</strong>
                            </span>
                        </div>
                    </div>

                    {/* Purpose (Full width on mobile) */}
                    <div className="col-12 d-md-none d-flex justify-content-center">
                        <div className="d-flex align-items-center gap-1">
                            <i className="bi bi-arrow-repeat text-warning fs-6"></i>
                            <span>
                                Purpose:{" "}
                                <strong className="text-dark fw-semibold">
                                    EMI Optimisation
                                </strong>
                            </span>
                        </div>
                    </div>

                    {/* Desktop / Tablet View (3 Columns) */}
                    <div className="col-md-4 d-none d-md-flex align-items-center gap-2">
                        <i className="bi bi-bank2 text-primary fs-4"></i>
                        <span>
                            Bank: <strong className="text-dark fw-semibold fs-5">HDFC Bank</strong>
                        </span>
                    </div>

                    <div className="col-md-4 d-none d-md-flex align-items-center gap-2">
                        <i className="bi bi-house-heart text-success fs-4"></i>
                        <span>
                            Loan Type:{" "}
                            <strong className="text-dark fw-semibold fs-5">Home Loan</strong>
                        </span>
                    </div>

                    <div className="col-md-4 d-none d-md-flex align-items-center gap-2">
                        <i className="bi bi-arrow-repeat text-warning fs-4"></i>
                        <span>
                            Purpose:{" "}
                            <strong className="text-dark fw-semibold fs-5">
                                EMI Optimisation / Balance Transfer
                            </strong>
                        </span>
                    </div>

                </div>
            </div>
        </div>


    )
}
