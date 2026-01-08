// import { useEmiOptimisation } from "../context/EmiOptimisationContext";
// import PropertyValueModule from "./PropertyValueModule";
// import LtvInsightPanel from "./LtvInsightPanel";

// export default function EmiResults() {
//     const { results } = useEmiOptimisation();

//     if (!results?.totalInterestPayable) return null;

//     return (
//         <div className="card shadow-sm border-0 p-4 mt-4">

//             {/* Section title */}
//             <h6 className="fw-semibold mb-3">
//                 Your Loan Analysis
//             </h6>

//             {/* Key metric */}
//             <div className="mb-4">
//                 <div className="text-muted small mb-1">
//                     Current total interest payable
//                 </div>
//                 <div className="fs-5 fw-semibold">
//                     ₹{results.totalInterestPayable.toLocaleString()}
//                 </div>
//             </div>

//             {/* Reality check (before property value) */}
//             {!results.ltv && (
//                 <div className="bg-light rounded p-3 mb-3">
//                     <div className="fw-medium mb-2">
//                         Reality check
//                     </div>
//                     <div className="text-muted small mb-3">
//                         Your EMI savings potential depends on your current property value
//                         and loan-to-value (LTV) ratio.
//                     </div>

//                     <PropertyValueModule />
//                 </div>
//             )}

//             {/* Final decision output */}
//             {results.ltv && <LtvInsightPanel />}
//         </div>
//     );
// }


import { useEmiOptimisation } from "../context/EmiOptimisationContext";
import RealityCheckBanner from "./RealityCheckBanner";
import LtvInsightPanel from "./LtvInsightPanel";

export default function EmiResults() {
    const { results } = useEmiOptimisation();

    if (!results.stage) return null;

    return (
        <div className="card shadow-sm border-0 p-4 mt-4">

            

            {/* -------------------- Stage 1 -------------------- */}
            {results.stage === 1 && (
                <>
                    <h5 className="fw-semibold mb-3">Your Potential Loan Analysis</h5>
                    
                    {/* ---------------- ⚡️ Stage 1 Card Grid ---------------- */}
                    < div className="row g-3">

                        {/* Current Total Interest */}
                        <div className="col-md-6">
                            <div className="p-3 rounded shadow-sm bg-white h-100">
                                <div className="small text-muted mb-1">Current Total Interest</div>
                                <div className="fs-4 fw-bold text-success">
                                    ₹{(results.totalInterestPayable / 100000).toFixed(2)} L
                                </div>
                                <div className="text-muted small">Over remaining tenure</div>
                            </div>
                        </div>

                        {/* Potential New EMI */}
                        <div className="col-md-6">
                            <div className="p-3 rounded shadow-sm bg-white h-100">
                                <div className="small text-muted mb-1">Potential New EMI</div>
                                <div className="fs-4 fw-bold text-success">
                                    ₹{Math.round(results.potentialEmiNew).toLocaleString()}
                                </div>
                                <div className="text-muted small">At market rates</div>
                            </div>
                        </div>

                        {/* Monthly EMI Saving */}
                        <div className="col-md-6">
                            <div className="p-3 rounded shadow-sm bg-white h-100 border border-success-subtle">
                                <div className="small text-muted mb-1">Monthly EMI Saving</div>
                                <div className="fs-4 fw-bold text-success">
                                    ₹{Math.round(results.potentialSaving).toLocaleString()}
                                </div>
                                <div className="text-muted small">Every month</div>
                            </div>
                        </div>

                        {/* Total Interest Saved */}
                        <div className="col-md-6">
                            <div className="p-3 rounded shadow-sm bg-white h-100 border border-success-subtle">
                                <div className="small text-muted mb-1">Total Interest Saved</div>
                                <div className="fs-4 fw-bold text-success">
                                    ₹{(results.potentialInterestSaved / 100000).toFixed(2)} L
                                </div>
                                <div className="text-muted small">Over loan tenure</div>
                            </div>
                        </div>

                    </div>

                    {/* Break-even Period */}
                    <div className="mt-4 p-3 rounded bg-white shadow-sm  "
                        style={{ borderLeftWidth: "5px !important" }}>
                        <div className="fw-semibold">Break-even Period</div>
                        <div className="text-muted small">
                            Switching costs recovered in{" "}
                            <b className="text-success">{results.potentialBreakEven} months</b>
                        </div>
                    </div>
                    <RealityCheckBanner />
                </>
            )
            }


            {/* -------------------- Stage 2 -------------------- */}
            {results.stage === 2 && <LtvInsightPanel />}
        </div >
    );
}
