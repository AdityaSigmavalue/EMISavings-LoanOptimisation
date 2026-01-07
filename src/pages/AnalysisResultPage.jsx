import React from "react";
import EmiResults from "../components/EmiResults";
import { useQueryParams } from "../hooks/useQueryParams.js";
import { Link } from "react-router-dom";
const AnalysisResultPage = () => {
    // const { bankName, loanType } = useQueryParams(); // use when ready

    return (
        <section className="py-4 py-md-5 bg-light">
            <div className="container">
                {/* Page header */}
                <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-1">Loan Analysis Summary</h2>
                        <p className="text-muted small mb-0">
                            Detailed breakdown of your EMI, interest outgo and savings potential
                        </p>
                    </div>

                    <nav aria-label="breadcrumb" className="mt-3 mt-md-0">
                        <ol className="breadcrumb mb-0 small">

                            <li className="breadcrumb-item">
                                <Link to="/" className="text-decoration-none">
                                    Dashboard
                                </Link>
                            </li>

                            <li className="breadcrumb-item">
                                <Link to="/" className="text-decoration-none">
                                    EMI Calculator
                                </Link>
                            </li>

                            <li className="breadcrumb-item active" aria-current="page">
                                Analysis
                            </li>

                        </ol>
                    </nav>

                </div>

                {/* Results card */}
                <div className="card shadow-sm border-0">
                    <div className="card-body p-3 p-md-4 p-lg-5">
                        <EmiResults />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AnalysisResultPage;
