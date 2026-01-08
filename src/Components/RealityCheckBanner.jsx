// import PropertyValueModule from "./PropertyValueModule";

// export default function RealityCheckBanner() {
//     return (
//         <div className="alert alert-warning mt-3">
//             <strong>Reality check:</strong> Actual savings depend on your current
//             property value and Loan-to-Value (LTV).
//             <PropertyValueModule />
//         </div>
//     );
// }


import PropertyValueModule from "./PropertyValueModule";

export default function RealityCheckBanner() {
    return (
        <div className="container-fluid px-2 px-sm-3 px-md-4 mt-3">
            <div className="row justify-content-center">
                <div className="col-12 col-md-10 col-lg-8">
                    <div className="alert alert-warning d-flex flex-column flex-md-row align-items-start gap-2 mb-0">
                        <div>
                            <strong>Reality check:</strong>{" "}
                            <span>
                                Actual savings depend on your current property value and
                                Loan-to-Value (LTV).
                            </span>
                        </div>

                        {/* On small screens this stacks below the text, on md+ it sits on the right */}
                        <div className="ms-md-auto w-100 w-md-auto">
                            <PropertyValueModule />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
