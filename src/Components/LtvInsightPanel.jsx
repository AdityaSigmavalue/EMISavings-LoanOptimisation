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

        // <>
        //     <h5 className="fw-semibold mb-3">Expert Loan Analysis</h5>

        //     {/* MAIN SYSTEM MESSAGE CARD */}
        //     <div
        //         className="p-4 rounded shadow-sm mb-4"
        //         style={{
        //             background: "var(--card-bg-light)",
        //             border: "1px solid var(--card-border)"
        //         }}
        //     >
        //         <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
        //             <h5 className="fw-bold m-0">{systemMessage.zoneLine}</h5>

        //             <span className="badge bg-success px-4 py-3 mt-2 mt-md-0 fs-6">
        //                 LTV: {(ltv * 100).toFixed(1)}%
        //             </span>
        //         </div>


        //         {/* OUTSTANDING LOAN + PROPERTY VALUE */}
        //         <div
        //             className="d-flex justify-content-between mt-3 pt-3 border-top"
        //             style={{ borderColor: "var(--card-border)" }}
        //         >
        //             <div>
        //                 <div className="text-muted small">Outstanding Loan</div>
        //                 <div className="fw-semibold">
        //                     ₹{(inputs.loan / 100000).toFixed(2)} L
        //                 </div>
        //             </div>

        //             <div className="text-end">
        //                 <div className="text-muted small">Property Value</div>
        //                 <div className="fw-semibold">
        //                     ₹{(propertyValue / 100000).toFixed(2)} L
        //                 </div>
        //             </div>
        //         </div>
        //     </div>

        //     {/* SECTION HEADER */}
        //     <div className="text-uppercase small text-muted mb-2">
        //         Based on your profile, you qualify for:
        //     </div>

        //     {/* BALANCE TRANSFER CARD */}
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

        //     {/* TOP-UP CARD */}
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

        //     {/* EMI REDUCTION CARD */}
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
        //                         Assuming rate improvement of ~{results.rateDrop || 0}%
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* FINAL RESULT CARDS GRID */}
        //     <div className="row g-3 mt-3">

        //         {/* FINAL EMI */}
        //         {emiNew && (
        //             <div className="col-12 col-md-4">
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
        //             <div className="col-12 col-md-4">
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
        //             <div className="col-12 col-md-4">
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
        //             <div className="col-12 col-md-4">
        //                 <div
        //                     className="p-3 rounded shadow-sm bg-white h-100"
        //                     style={{ border: "1px solid var(--card-border)" }}
        //                 >
        //                     <div className="text-muted small">Break-even Period</div>
        //                     <div className="fs-4 fw-bold">{breakEven} months</div>
        //                 </div>
        //             </div>
        //         )}

        //         {/* CONFIDENCE SCORE */}
        //         <div className="col-12 col-md-4">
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
            <div className="mb-4">
                <h4 className="fw-bold mb-1" style={{ color: '#1a1a1a', fontSize: 'clamp(1.25rem, 4vw, 1.75rem)' }}>
                    Expert Loan Analysis
                </h4>
                <p className="text-muted mb-0" style={{ fontSize: 'clamp(0.875rem, 2vw, 0.95rem)' }}>
                    Comprehensive financial assessment
                </p>
            </div>

            {/* Main Status Card */}
            <div
                className="rounded-3 shadow-sm mb-4 overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #059669 0%, #b5d6ccff 100%)',
                    border: 'none'
                }}
            >
                <div className="p-4">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-3">
                        <div>
                            <div className="badge bg-white bg-opacity-25 text-white px-3 py-2 mb-2" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                                LOAN STATUS
                            </div>
                            <h5 className="fw-bold text-white m-0" style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)' }}>
                                {systemMessage.zoneLine}
                            </h5>
                        </div>
                        <div
                            className="badge px-4 py-3 d-flex align-items-center gap-2"
                            style={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                color: '#059669',
                                fontSize: 'clamp(1rem, 3vw, 1.125rem)',
                                fontWeight: '700',
                                borderRadius: '12px'
                            }}
                        >
                            <i className="bi bi-graph-up-arrow"></i>
                            LTV: {(ltv * 100).toFixed(1)}%
                        </div>
                    </div>

                    {/* Property Details */}
                    <div className="row g-3 mt-2">
                        <div className="col-6">
                            <div
                                className="p-3 rounded-3"
                                style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}
                            >
                                <div className="text-white text-opacity-75 mb-1" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                                    OUTSTANDING LOAN
                                </div>
                                <div className="text-white fw-bold" style={{ fontSize: 'clamp(1rem, 3vw, 1.375rem)' }}>
                                    ₹{(inputs.loan / 100000).toFixed(2)} L
                                </div>
                            </div>
                        </div>
                        <div className="col-6">
                            <div
                                className="p-3 rounded-3"
                                style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}
                            >
                                <div className="text-white text-opacity-75 mb-1" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                                    PROPERTY VALUE
                                </div>
                                <div className="text-white fw-bold" style={{ fontSize: 'clamp(1rem, 3vw, 1.375rem)' }}>
                                    ₹{(propertyValue / 100000).toFixed(2)} L
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Eligibility Section */}
            <div className="mb-3">
                <h6 className="text-uppercase fw-semibold mb-3" style={{ fontSize: '0.75rem', color: '#6b7280', letterSpacing: '0.5px' }}>
                    Your Eligibility Benefits
                </h6>
            </div>

            {/* Benefits Cards */}
            <div className="row g-3 mb-4">
                {/* Balance Transfer */}
                <div className="col-12 col-lg-4">
                    <div
                        className="p-4 rounded-3 shadow-sm h-100 border-0"
                        style={{
                            background: '#ffffff',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            cursor: 'default'
                        }}
                    >
                        <div className="d-flex align-items-start gap-3">
                            <div
                                className="rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{
                                    width: '48px',
                                    height: '48px',
                                    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)'
                                }}
                            >
                                <i className="bi bi-arrow-left-right text-white" style={{ fontSize: '1.25rem' }}></i>
                            </div>
                            <div className="flex-grow-1">
                                <div className="text-muted mb-1" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                                    BALANCE TRANSFER
                                </div>
                                <div className="fw-semibold" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)', color: '#1a1a1a', lineHeight: '1.4' }}>
                                    {systemMessage.eligibilityLine}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top-up Loan */}
                {systemMessage.topUpLine && (
                    <div className="col-12 col-lg-4">
                        <div
                            className="p-4 rounded-3 shadow-sm h-100 border-0"
                            style={{
                                background: '#ffffff',
                                transition: 'transform 0.2s, box-shadow 0.2s'
                            }}
                        >
                            <div className="d-flex align-items-start gap-3">
                                <div
                                    className="rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                    }}
                                >
                                    <i className="bi bi-plus-circle text-white" style={{ fontSize: '1.25rem' }}></i>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="text-muted mb-1" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                                        TOP-UP AVAILABLE
                                    </div>
                                    <div className="fw-semibold mb-1" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)', color: '#1a1a1a', lineHeight: '1.4' }}>
                                        {systemMessage.topUpLine}
                                    </div>
                                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                                        Based on your current LTV headroom
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* EMI Reduction */}
                {systemMessage.emiReductionLine && (
                    <div className="col-12 col-lg-4">
                        <div
                            className="p-4 rounded-3 shadow-sm h-100 border-0"
                            style={{
                                background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                                transition: 'transform 0.2s, box-shadow 0.2s'
                            }}
                        >
                            <div className="d-flex align-items-start gap-3">
                                <div
                                    className="rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        background: '#059669'
                                    }}
                                >
                                    <i className="bi bi-piggy-bank text-white" style={{ fontSize: '1.25rem' }}></i>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="text-muted mb-1" style={{ fontSize: '0.75rem', fontWeight: '600' }}>
                                        MONTHLY SAVINGS
                                    </div>
                                    <div className="fw-bold mb-1" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)', color: '#065f46', lineHeight: '1.4' }}>
                                        {systemMessage.emiReductionLine}
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: '#047857' }}>
                                        Rate improvement of ~{results.rateDrop || 0}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Financial Metrics Section */}
            <div className="mb-3">
                <h6 className="text-uppercase fw-semibold mb-3" style={{ fontSize: '0.75rem', color: '#6b7280', letterSpacing: '0.5px' }}>
                    Financial Impact Summary
                </h6>
            </div>

            {/* Metrics Grid */}
            <div className="row g-3">
                {/* Final EMI */}
                {emiNew && (
                    <div className="col-6 col-md-4 col-lg-3">
                        <div
                            className="p-3 rounded-3 shadow-sm h-100 border-0"
                            style={{ background: '#ffffff' }}
                        >
                            <div className="text-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: '500', textTransform: 'uppercase' }}>
                                Final EMI
                            </div>
                            <div className="fw-bold" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', color: '#059669' }}>
                                ₹{Math.round(emiNew).toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}

                {/* Monthly Saving */}
                {finalSaving && (
                    <div className="col-6 col-md-4 col-lg-3">
                        <div
                            className="p-3 rounded-3 shadow-sm h-100 border-0"
                            style={{ background: '#ffffff' }}
                        >
                            <div className="text-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: '500', textTransform: 'uppercase' }}>
                                Monthly Saving
                            </div>
                            <div className="fw-bold" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', color: '#059669' }}>
                                ₹{Math.round(finalSaving).toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}

                {/* Interest Saved */}
                {finalInterestSaved && (
                    <div className="col-6 col-md-4 col-lg-3">
                        <div
                            className="p-3 rounded-3 shadow-sm h-100 border-0"
                            style={{ background: '#ffffff' }}
                        >
                            <div className="text-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: '500', textTransform: 'uppercase' }}>
                                Total Interest Saved
                            </div>
                            <div className="fw-bold" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', color: '#059669' }}>
                                ₹{Math.round(finalInterestSaved).toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}

                {/* Break-even */}
                {breakEven && (
                    <div className="col-6 col-md-4 col-lg-3">
                        <div
                            className="p-3 rounded-3 shadow-sm h-100 border-0"
                            style={{ background: '#ffffff' }}
                        >
                            <div className="text-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: '500', textTransform: 'uppercase' }}>
                                Break-even Period
                            </div>
                            <div className="fw-bold" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', color: '#1a1a1a' }}>
                                {breakEven} <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>months</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Confidence Score */}
                <div className="col-12 col-md-8 col-lg-12">
                    <div
                        className="p-4 rounded-3 shadow-sm border-0"
                        style={{ background: 'linear-gradient(135deg, #059669 0%, #20e3abff 100%)' }}
                    >
                        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3">
                            <div>
                                <div className="text-white text-opacity-75 mb-1" style={{ fontSize: '0.75rem', fontWeight: '500', textTransform: 'uppercase' }}>
                                    Confidence Score
                                </div>
                                <div className="fw-bold text-white" style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>
                                    {Math.round(confidence * 100)}%
                                </div>
                            </div>
                            <div
                                className="px-4 py-2 rounded-2"
                                style={{ background: 'rgba(255, 255, 255, 0.2)' }}
                            >
                                <div className="text-white" style={{ fontSize: '0.875rem' }}>
                                    <strong>High Approval</strong> Probability
                                </div>
                            </div>
                        </div>
                        <div className="mt-3">
                            <div
                                className="rounded-pill overflow-hidden"
                                style={{ height: '8px', background: 'rgba(255, 255, 255, 0.2)' }}
                            >
                                <div
                                    className="h-100 rounded-pill"
                                    style={{
                                        width: `${confidence * 100}%`,
                                        background: 'linear-gradient(90deg, #d1fae5 0%, #a7f3d0 100%)',
                                        transition: 'width 1s ease-out'
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    );
}
