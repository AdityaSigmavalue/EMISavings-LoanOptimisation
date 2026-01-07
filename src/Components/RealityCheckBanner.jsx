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
        <div className="alert alert-warning mt-3">
            <strong>Reality check:</strong> Actual savings depend on your current
            property value and Loan-to-Value (LTV).
            <PropertyValueModule />
        </div>
    );
}
