// import { useEmiOptimisation } from "../context/EmiOptimisationContext";

// export default function LtvInsightPanel() {
//   const { results } = useEmiOptimisation();

//   if (!results?.zone) return null;

//   const { zone, ltv, topUpRange, emiReduction } = results;

//   const zoneConfig = {
//     LOW_RISK: {
//       alert: "success",
//       title: "✔ You are in a low-risk LTV zone.",
//       eligibility: "You are likely eligible for balance transfer at best market rates."
//     },
//     ELIGIBLE: {
//       alert: "primary",
//       title: "✔ You are in an eligible LTV zone.",
//       eligibility: "You are likely eligible for balance transfer (rates depend on lender)."
//     },
//     BORDERLINE: {
//       alert: "warning",
//       title: "⚠ You are in a borderline LTV zone.",
//       eligibility: "Balance transfer possible, but rates/approval may be tighter."
//     },
//     HIGH_RISK: {
//       alert: "danger",
//       title: "✖ High LTV detected.",
//       eligibility: "Balance transfer or EMI reduction is unlikely at this property value."
//     }
//   };

//   const cfg = zoneConfig[zone];

//   return (
//     <div className={`alert alert-${cfg.alert} mt-3`}>
//       <p className="fw-semibold mb-2">{cfg.title}</p>

//       <p className="mb-2">{cfg.eligibility}</p>

//       <ul className="mb-0">
//         {topUpRange && zone !== "HIGH_RISK" && (
//           <li>
//             Top-up up to ₹{topUpRange.low / 100000}–
//             {topUpRange.high / 100000} lakh
//           </li>
//         )}

//         {emiReduction && zone !== "HIGH_RISK" && (
//           <li>
//             EMI reduction of approx ₹{emiReduction.toLocaleString()}/month
//           </li>
//         )}

//         <li className="text-muted">
//           LTV: {(ltv * 100).toFixed(1)}%
//         </li>
//       </ul>
//     </div>
//   );
// }


//  Avinash Code 
// import { useEmiOptimisation } from "../context/EmiOptimisationContext";

// export default function LtvInsightPanel() {
//     const { results } = useEmiOptimisation();

//     const {
//         ltv,
//         zone,
//         confidence,
//         emiNew,
//         finalSaving,
//         finalInterestSaved,
//         breakEven,
//         topUpRange,
//         systemMessage
//     } = results;

//     return (
//         <>
//             <h5 className="fw-semibold mb-3">Expert Loan Advice</h5>
//             <div className="alert alert-info mt-3">

//                 <div className="mt-4 p-3 rounded bg-white shadow-sm  "
//                     style={{ borderLeftWidth: "5px !important" }}>

//                     <div className="fw-bold mb-2">
//                         {systemMessage.zoneLine}
//                     </div>
//                 </div>

//                 {/* -------------------- ZONE MESSAGE --------------------
//                 <h6 className="fw-bold mb-2">{systemMessage.zoneLine}</h6> */}

//                 {/* -------------------- ELIGIBILITY --------------------
//                 <p className="mb-2">{systemMessage.eligibilityLine}</p> */}

//                 <div className="mt-4 p-3 rounded bg-white shadow-sm  "
//                     style={{ borderLeftWidth: "5px !important" }}>

//                     <div className="fw-bold mb-2">
//                         {systemMessage.eligibilityLine}
//                     </div>
//                 </div>


//                 <ul className="mb-0 small">
//                     {/* TOP-UP */}
//                     {systemMessage.topUpLine && <li>{systemMessage.topUpLine}</li>}

//                     {/* EMI REDUCTION */}
//                     {systemMessage.emiReductionLine && <li>{systemMessage.emiReductionLine}</li>}

//                     {/* FINAL SAVINGS (ONLY IF NOT HIGH RISK) */}
//                     {emiNew && <li>Final EMI: ₹{Math.round(emiNew).toLocaleString()}</li>}



//                     {finalSaving && (
//                         <li>
//                             EMI saving: ₹{Math.round(finalSaving).toLocaleString()}/month
//                         </li>
//                     )}

//                     {finalInterestSaved && (
//                         <li>
//                             Total interest saved: ₹{Math.round(finalInterestSaved).toLocaleString()}
//                         </li>
//                     )}

//                     {breakEven && <li>Break-even period: {breakEven} months</li>}

//                     {/* ALWAYS SHOW LTV + CONFIDENCE */}
//                     <li className="text-muted">
//                         LTV: {(ltv * 100).toFixed(1)}% | Confidence: {Math.round(confidence * 100)}%
//                     </li>
//                 </ul>




//                 {systemMessage.topUpLine &&
//                     <div className="mt-4 p-3 rounded bg-white shadow-sm  ">

//                         <div className="fw-bold mb-2">
//                             {systemMessage.topUpLine}
//                         </div>
//                     </div>
//                 }

//                 {systemMessage.emiReductionLine &&
//                     <div className="mt-4 p-3 rounded bg-white shadow-sm  "
//                     >

//                         <div className="fw-bold mb-2">
//                             {systemMessage.emiReductionLine}
//                         </div>
//                     </div>}


//                 < div className="row g-3">

//                     {emiNew && 
//                     <div className="col-md-6">
//                         <div className="p-3 rounded shadow-sm bg-white h-100">
//                             <div className="small text-muted mb-1"> Final EMI:</div>
//                             <div className="fs-4 fw-bold text-success">
//                                ₹{Math.round(emiNew).toLocaleString()}
//                             </div>
//                         </div>
//                     </div>
//                     }

//                      {finalSaving && (
//                          <div className="col-md-6">
//                         <div className="p-3 rounded shadow-sm bg-white h-100">
//                             <div className="small text-muted mb-1"> Final EMI:</div>
//                             <div className="fs-4 fw-bold text-success">
//                                ₹{Math.round(emiNew).toLocaleString()}
//                             </div>
//                         </div>
//                     </div>
//                     )}

//                 </div>

//             </div>
//         </>

//     );
// }


import { useEmiOptimisation } from "../context/EmiOptimisationContext";

export default function LtvInsightPanel() {
    const { results, inputs, propertyValue } = useEmiOptimisation();

    if (!results?.systemMessage) return null;

    const {
        ltv,
        confidence,
        emiNew,
        finalSaving,
        finalInterestSaved,
        breakEven,
        topUpRange,
        systemMessage
    } = results;

    return (
        // <>
        //     <h5 className="fw-semibold mb-3">Expert Loan Analysis</h5>

        //     {/* ================= MAIN SYSTEM MESSAGE CARD ================= */}
        //     <div
        //         className="p-4 rounded shadow-sm mb-4"
        //         style={{
        //             background: "var(--card-bg-light)",
        //             border: "1px solid var(--card-border)"
        //         }}
        //     >
        //         <div className="d-flex justify-content-between align-items-center mb-2">
        //             <h5 className="fw-bold m-0">{systemMessage.zoneLine}</h5>

        //             <span className="badge bg-success px-3 py-3">
        //                 LTV: {(ltv * 100).toFixed(1)}%
        //             </span>
        //         </div>

        //         <p className="text-muted mb-0">{systemMessage.eligibilityLine}</p>

        //         {/* Outstanding Loan + Property Value */}
        //         <div
        //             className="d-flex justify-content-between mt-4 pt-3 border-top"
        //             style={{ borderColor: "var(--card-border)" }}
        //         >
        //             <div>
        //                 <div className="text-muted small">Outstanding Loan</div>
        //                 <div className="fw-semibold">
        //                     ₹{(inputs.loan / 100000).toFixed(2)} L
        //                 </div>
        //             </div>

        //             <div>
        //                 <div className="text-muted small">Property Value</div>
        //                 <div className="fw-semibold">
        //                     ₹{(propertyValue / 100000).toFixed(2)} L
        //                 </div>
        //             </div>
        //         </div>
        //     </div>

        //     {/* ================= SECTION HEADER ================= */}
        //     <div className="text-uppercase small text-muted mb-2">
        //         You are likely eligible for:
        //     </div>

        //     {/* ================= BALANCE TRANSFER CARD ================= */}
        //     <div
        //         className="p-3 rounded shadow-sm mb-3"
        //         style={{
        //             background: "var(--card-bg-light)",
        //             border: "1px solid var(--card-border)"
        //         }}
        //     >
        //         <div className="d-flex align-items-center">
        //             <span className="fs-5 me-3">➡️</span>
        //             <div className="fw-semibold">{systemMessage.eligibilityLine}</div>
        //         </div>
        //     </div>

        //     {/* ================= TOP-UP CARD ================= */}
        //     {systemMessage.topUpLine && (
        //         <div
        //             className="p-3 rounded shadow-sm mb-3"
        //             style={{
        //                 background: "var(--card-bg-light)",
        //                 border: "1px solid var(--card-border)"
        //             }}
        //         >
        //             <div className="d-flex align-items-center">
        //                 <span className="fs-5 me-3">📦</span>
        //                 <div>
        //                     <div className="fw-semibold">{systemMessage.topUpLine}</div>
        //                     <div className="small text-muted">
        //                         Based on your current LTV headroom
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* ================= EMI REDUCTION CARD ================= */}
        //     {systemMessage.emiReductionLine && (
        //         <div
        //             className="p-3 rounded shadow-sm mb-3"
        //             style={{
        //                 background: "#e9fdf4",
        //                 border: "1px solid var(--card-border)"
        //             }}
        //         >
        //             <div className="d-flex align-items-center">
        //                 <span className="fs-5 me-3">💰</span>
        //                 <div>
        //                     <div className="fw-semibold text-success">
        //                         {systemMessage.emiReductionLine}
        //                     </div>
        //                     <div className="small text-muted">
        //                         Assuming rate improvement of ~
        //                         {results.rateDrop || 0}%
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* ================= FINAL NUMBER CARDS ================= */}
        //     <div className="row g-3 mt-3">

        //         {/* FINAL EMI */}
        //         {emiNew && (
        //             <div className="col-md-4">
        //                 <div
        //                     className="p-3 rounded shadow-sm bg-white h-100"
        //                     style={{ border: "1px solid var(--card-border)" }}
        //                 >
        //                     <div className="text-muted small">Final EMI</div>
        //                     <div className="fs-4 fw-bold text-success">
        //                         ₹{Math.round(emiNew).toLocaleString()}
        //                     </div>
        //                 </div>
        //             </div>
        //         )}

        //         {/* MONTHLY SAVING */}
        //         {finalSaving && (
        //             <div className="col-md-4">
        //                 <div
        //                     className="p-3 rounded shadow-sm bg-white h-100"
        //                     style={{ border: "1px solid var(--card-border)" }}
        //                 >
        //                     <div className="text-muted small">Monthly Saving</div>
        //                     <div className="fs-4 fw-bold text-success">
        //                         ₹{Math.round(finalSaving).toLocaleString()}
        //                     </div>
        //                 </div>
        //             </div>
        //         )}

        //         {/* INTEREST SAVED */}
        //         {finalInterestSaved && (
        //             <div className="col-md-4">
        //                 <div
        //                     className="p-3 rounded shadow-sm bg-white h-100"
        //                     style={{ border: "1px solid var(--card-border)" }}
        //                 >
        //                     <div className="text-muted small">Total Interest Saved</div>
        //                     <div className="fs-4 fw-bold text-success">
        //                         ₹{Math.round(finalInterestSaved).toLocaleString()}
        //                     </div>
        //                 </div>
        //             </div>
        //         )}

        //         {/* BREAK-EVEN */}
        //         {breakEven && (
        //             <div className="col-md-4">
        //                 <div
        //                     className="p-3 rounded shadow-sm bg-white h-100"
        //                     style={{ border: "1px solid var(--card-border)" }}
        //                 >
        //                     <div className="text-muted small">Break-even Period</div>
        //                     <div className="fs-4 fw-bold">
        //                         {breakEven} months
        //                     </div>
        //                 </div>
        //             </div>
        //         )}

        //         {/* CONFIDENCE */}
        //         <div className="col-md-4">
        //             <div
        //                 className="p-3 rounded shadow-sm bg-white h-100"
        //                 style={{ border: "1px solid var(--card-border)" }}
        //             >
        //                 <div className="text-muted small">Confidence Score</div>
        //                 <div className="fs-4 fw-bold">
        //                     {Math.round(confidence * 100)}%
        //                 </div>
        //             </div>
        //         </div>

        //     </div>
        // </>

        <>
            <h5 className="fw-semibold mb-3">Expert Loan Analysis</h5>

            {/* MAIN SYSTEM MESSAGE CARD */}
            <div
                className="p-4 rounded shadow-sm mb-4"
                style={{
                    background: "var(--card-bg-light)",
                    border: "1px solid var(--card-border)"
                }}
            >
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                    <h5 className="fw-bold m-0">{systemMessage.zoneLine}</h5>

                    <span className="badge bg-success px-4 py-3 mt-2 mt-md-0 fs-6">
                        LTV: {(ltv * 100).toFixed(1)}%
                    </span>
                </div>


                {/* OUTSTANDING LOAN + PROPERTY VALUE */}
                <div
                    className="d-flex justify-content-between mt-3 pt-3 border-top"
                    style={{ borderColor: "var(--card-border)" }}
                >
                    <div>
                        <div className="text-muted small">Outstanding Loan</div>
                        <div className="fw-semibold">
                            ₹{(inputs.loan / 100000).toFixed(2)} L
                        </div>
                    </div>

                    <div className="text-end">
                        <div className="text-muted small">Property Value</div>
                        <div className="fw-semibold">
                            ₹{(propertyValue / 100000).toFixed(2)} L
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION HEADER */}
            <div className="text-uppercase small text-muted mb-2">
                Based on your profile, you qualify for:
            </div>

            {/* BALANCE TRANSFER CARD */}
            <div
                className="p-3 rounded shadow-sm mb-3"
                style={{
                    background: "var(--card-bg-light)",
                    border: "1px solid var(--card-border)"
                }}
            >
                <div className="d-flex align-items-center">
                    <span className="fs-5 me-3">➡️</span>
                    <div className="fw-semibold">{systemMessage.eligibilityLine}</div>
                </div>
            </div>

            {/* TOP-UP CARD */}
            {systemMessage.topUpLine && (
                <div
                    className="p-3 rounded shadow-sm mb-3"
                    style={{
                        background: "var(--card-bg-light)",
                        border: "1px solid var(--card-border)"
                    }}
                >
                    <div className="d-flex align-items-center">
                        <span className="fs-5 me-3">📦</span>
                        <div>
                            <div className="fw-semibold">{systemMessage.topUpLine}</div>
                            <div className="small text-muted">
                                Based on your current LTV headroom
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* EMI REDUCTION CARD */}
            {systemMessage.emiReductionLine && (
                <div
                    className="p-3 rounded shadow-sm mb-3"
                    style={{
                        background: "#e9fdf4",
                        border: "1px solid var(--card-border)"
                    }}
                >
                    <div className="d-flex align-items-center">
                        <span className="fs-5 me-3">💰</span>
                        <div>
                            <div className="fw-semibold text-success">
                                {systemMessage.emiReductionLine}
                            </div>
                            <div className="small text-muted">
                                Assuming rate improvement of ~{results.rateDrop || 0}%
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* FINAL RESULT CARDS GRID */}
            <div className="row g-3 mt-3">

                {/* FINAL EMI */}
                {emiNew && (
                    <div className="col-12 col-md-4">
                        <div
                            className="p-3 rounded shadow-sm bg-white h-100"
                            style={{ border: "1px solid var(--card-border)" }}
                        >
                            <div className="text-muted small">Final EMI</div>
                            <div className="fs-4 fw-bold text-success">
                                ₹{Math.round(emiNew).toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}

                {/* MONTHLY SAVING */}
                {finalSaving && (
                    <div className="col-12 col-md-4">
                        <div
                            className="p-3 rounded shadow-sm bg-white h-100"
                            style={{ border: "1px solid var(--card-border)" }}
                        >
                            <div className="text-muted small">Monthly Saving</div>
                            <div className="fs-4 fw-bold text-success">
                                ₹{Math.round(finalSaving).toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}

                {/* INTEREST SAVED */}
                {finalInterestSaved && (
                    <div className="col-12 col-md-4">
                        <div
                            className="p-3 rounded shadow-sm bg-white h-100"
                            style={{ border: "1px solid var(--card-border)" }}
                        >
                            <div className="text-muted small">Total Interest Saved</div>
                            <div className="fs-4 fw-bold text-success">
                                ₹{Math.round(finalInterestSaved).toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}

                {/* BREAK-EVEN */}
                {breakEven && (
                    <div className="col-12 col-md-4">
                        <div
                            className="p-3 rounded shadow-sm bg-white h-100"
                            style={{ border: "1px solid var(--card-border)" }}
                        >
                            <div className="text-muted small">Break-even Period</div>
                            <div className="fs-4 fw-bold">{breakEven} months</div>
                        </div>
                    </div>
                )}

                {/* CONFIDENCE SCORE */}
                <div className="col-12 col-md-4">
                    <div
                        className="p-3 rounded shadow-sm bg-white h-100"
                        style={{ border: "1px solid var(--card-border)" }}
                    >
                        <div className="text-muted small">Confidence Score</div>
                        <div className="fs-4 fw-bold">
                            {Math.round(confidence * 100)}%
                        </div>
                    </div>
                </div>
            </div>
        </>

    );
}
