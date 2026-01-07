import React from "react";

export default function HeroSection() {

    const scrollToForm = () => {
        const formElement = document.getElementById("loan-input-form");
        if (formElement) {
            formElement.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div
            className="w-100 d-flex align-items-center"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #55a68eff, #e3fff7ff)",
                // borderRadius: "12px",
                // marginBottom: "2rem"
            }}
        >
            <div className="container">
                <div className="row align-items-center">

                    {/* LEFT TEXT */}
                    <div className="col-md-6 mb-4 mb-md-0">
                        <h1
                            className="fw-bold mb-3"
                            style={{ fontSize: "2.8rem", lineHeight: "1.2" }}
                        >
                            Optimise Your EMI
                            <br />Unlock Big Savings
                        </h1>

                        <p className="text-muted fs-5 mb-4">
                            Calculate your potential savings instantly with
                            intelligent EMI optimisation & LTV-based eligibility.
                        </p>

                        <button
                            className="btn btn-success px-5 py-2"
                            style={{ fontSize: "1.15rem", borderRadius: "8px" }}
                            onClick={scrollToForm}
                        >
                            Try Now
                        </button>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="col-md-6 text-center">
                        <img
                            src="https://www.andromedaloans.com/wp-content/uploads/2024/01/EMI-Spent-scaled.webp"
                            alt="Home Loan"
                            className="img-fluid"
                            style={{
                                maxHeight: "360px",
                                borderRadius: "10px",
                                objectFit: "cover"
                            }}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}
