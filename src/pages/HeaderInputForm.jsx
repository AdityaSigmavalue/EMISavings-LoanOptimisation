import React from "react";
import ContextHeader from "../components/ContextHeader";
import LoanInputForm from "../components/LoanInputForm";

const HeaderInputForm = () => {
    return (
        <section
            id="loan-input-form"
            className=""
            style={{
                minHeight: "100vh",
                marginBottom: "2rem",
            }}
        >
            <div className="">
                {/* Top context / title */}
                <div className="">
                    <ContextHeader />
                </div>

                {/* Form wrapper */}
                <div className="card shadow-sm border-0  p-md-4 p-lg-5 ">
                        <LoanInputForm />
                </div>
            </div>
        </section>
    );
};

export default HeaderInputForm;
