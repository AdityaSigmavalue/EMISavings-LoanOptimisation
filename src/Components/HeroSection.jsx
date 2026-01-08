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
                    <div className="col-12 col-md-6 mb-4 mb-md-0">
                        <h1
                            className="fw-bold mb-3 display-4 display-md-3"
                            style={{
                                lineHeight: "1.15",
                                letterSpacing: "-0.03em",
                            }}
                        >
                            Optimise Your EMI
                            <br />
                            Unlock Big Savings
                        </h1>

                        <p
                            className="text-muted mb-4"
                            style={{
                                fontSize: "1.1rem",
                                maxWidth: "34rem",
                            }}
                        >
                            Calculate your potential savings instantly with intelligent EMI
                            optimisation &amp; LTV-based eligibility.
                        </p>

                        <button
                            className="btn btn-success btn-lg px-4 py-2 shadow-sm"
                            style={{
                                fontSize: "1.05rem",
                                borderRadius: "10px",
                                letterSpacing: "0.03em",
                                textTransform: "uppercase",
                            }}
                            onClick={scrollToForm}
                        >
                            Try Now
                        </button>
                    </div>


                    {/* RIGHT IMAGE */}
                    <div className="col-12 col-md-6 d-flex justify-content-center mb-4 mb-md-0">
                        <div
                            className="position-relative overflow-hidden rounded-4 shadow-sm"
                            style={{
                                maxWidth: "620px",
                                borderRadius: "16px",
                                background:
                                    "linear-gradient(135deg, rgba(0,123,255,0.12), rgba(111,66,193,0.12))",
                                padding: "10px",
                                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                            }}
                        >
                            <div
                                className="overflow-hidden rounded-3"
                                style={{
                                    borderRadius: "12px",
                                }}
                            >
                                <img
                                    src="https://www.andromedaloans.com/wp-content/uploads/2024/01/EMI-Spent-scaled.webp"
                                    alt="Home Loan"
                                    className="img-fluid w-100"
                                    style={{
                                        maxHeight: "420px",
                                        objectFit: "cover",
                                        transform: "scale(1)",
                                        transition: "transform 0.4s ease",
                                        display: "block",
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
