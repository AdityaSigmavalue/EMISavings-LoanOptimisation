// import { createContext, useContext, useState, useEffect } from "react";
// import { calculateEMI } from "../calculations/emiCalculator";
// import { getLtvZone } from "../calculations/ltvCalculator";
// import { getRateDropByZone } from "../calculations/rateScenarios";
// import { calculateBreakEven } from "../calculations/breakEvenCalculator";
// import { calculateTopUpRange } from "../calculations/topUpCalculator";

// const EmiContext = createContext();

// export function EmiOptimisationProvider({ children }) {
//     /* -------------------- STATE -------------------- */

//     const [inputs, setInputs] = useState({
//         emi: null,
//         loan: null,
//         tenure: null,
//         rate: null
//     });

//     const [propertyValue, setPropertyValue] = useState(null);
//     const [results, setResults] = useState({});

//     /* -------------------- RESET HELPERS -------------------- */

//     const resetResults = () => {
//         setResults({});
//     };

//     /* -------------------- AUTO RESET ON INPUT CHANGE -------------------- */
//     useEffect(() => {
//         resetResults();
//     }, [inputs.emi, inputs.loan, inputs.tenure, inputs.rate]);

//     /* -------------------- STEP 1 -------------------- */
//     const calculateBaseInterest = () => {
//         const { emi, loan, tenure } = inputs;
//         if (!emi || !loan || !tenure) return;

//         // Fresh calculation cycle
//         resetResults();

//         const totalInterestPayable = emi * tenure * 12 - loan;

//         setResults({
//             totalInterestPayable
//         });
//     };

//     /* -------------------- STEP 2 -------------------- */
//     const calculateSavingsWithProperty = (propertyVal) => {
//         const { emi, loan, tenure, rate } = inputs;

//         const currentPropertyValue = propertyVal ?? propertyValue;

//         // Preserve Step-1 output, reset rest
//         setResults(prev => ({
//             totalInterestPayable: prev.totalInterestPayable
//         }));

//         if (!currentPropertyValue) {
//             setResults(prev => ({
//                 ...prev,
//                 systemMessage: {
//                     type: "warning",
//                     title: "Property value required",
//                     lines: ["Please enter your current property value to continue."]
//                 }
//             }));
//             return;
//         }

//         const ltv = loan / currentPropertyValue;
//         const zone = getLtvZone(ltv);
//         const rateDrop = getRateDropByZone(zone);

//         // HIGH LTV case
//         if (zone === "HIGH_RISK") {
//             setResults(prev => ({
//                 ...prev,
//                 ltv,
//                 zone,
//                 systemMessage: {
//                     type: "error",
//                     title: "High loan risk detected",
//                     lines: [
//                         "Your loan-to-value ratio is very high.",
//                         "Balance transfer or EMI reduction is unlikely at this property value.",
//                         "Consider increasing property value or reducing loan balance."
//                     ]
//                 }
//             }));
//             return;
//         }

//         const newRate = rate - rateDrop;
//         const emiNew = calculateEMI(loan, newRate, tenure);
//         const monthlySaving = emi - emiNew;

//         const interestOld = emi * tenure * 12 - loan;
//         const interestNew = emiNew * tenure * 12 - loan;

//         const emiReduction = Math.round(monthlySaving / 100) * 100;

//         const topUpRange = calculateTopUpRange({
//             outstandingLoan: loan,
//             propertyValue: currentPropertyValue
//         });

//         setResults(prev => ({
//             ...prev,
//             ltv,
//             zone,
//             emiNew,
//             monthlySaving,
//             emiReduction,
//             interestSaved: interestOld - interestNew,
//             breakEven: calculateBreakEven(25000, monthlySaving),
//             topUpRange,
//             systemMessage: {
//                 type: zone === "LOW_RISK" ? "success" : "primary",
//                 title: `You are in a ${zone.replace("_", " ").toLowerCase()} LTV zone`,
//                 lines: [
//                     zone === "LOW_RISK"
//                         ? "You are likely eligible for balance transfer at best market rates."
//                         : "You are likely eligible for balance transfer (rates depend on lender).",
//                     topUpRange
//                         ? `Top-up up to ₹${topUpRange.low / 100000}–${topUpRange.high / 100000} lakh`
//                         : null,
//                     emiReduction
//                         ? `EMI reduction of approx ₹${emiReduction}/month`
//                         : null
//                 ].filter(Boolean)
//             }
//         }));
//     };

//     /* -------------------- CONTEXT EXPORT -------------------- */

//     return (
//         <EmiContext.Provider
//             value={{
//                 inputs,
//                 setInputs,
//                 propertyValue,
//                 setPropertyValue,
//                 results,
//                 calculateBaseInterest,
//                 calculateSavingsWithProperty
//             }}
//         >
//             {children}
//         </EmiContext.Provider>
//     );
// }

// /* -------------------- HOOK -------------------- */

// export function useEmiOptimisation() {
//     return useContext(EmiContext);
// }

import { createContext, useContext, useState, useEffect } from "react";
import { calculateEMI } from "../calculations/emiCalculator";
import { getLtvZone } from "../calculations/ltvCalculator";
import { getRateDropByZone } from "../calculations/rateScenarios";
import { calculateBreakEven } from "../calculations/breakEvenCalculator";
import { calculateTopUpRange } from "../calculations/topUpCalculator";

const EmiContext = createContext();

export function EmiOptimisationProvider({ children }) {

    /* -------------------- INPUT STATE -------------------- */
    const [inputs, setInputs] = useState({
        emi: null,
        loan: null,
        tenure: null,
        rate: null
    });

    const [propertyValue, setPropertyValue] = useState(null);
    const [results, setResults] = useState({});

    const resetResults = () => setResults({});

    useEffect(() => {
        resetResults();
    }, [inputs.emi, inputs.loan, inputs.tenure, inputs.rate]);

    /* ---------------------------------------------------------
       ⭐ STAGE 1 — POTENTIAL MARKET SAVINGS (NO PROPERTY VALUE)
       --------------------------------------------------------- */
    const calculateBaseInterest = () => {
        const { emi, loan, tenure, rate } = inputs;
        if (!emi || !loan || !tenure) return;

        resetResults();

        const totalInterest = emi * tenure * 12 - loan;

        // Market assumption (default potential rate drop)
        const marketDrop = 0.75;
        const assumedRate = rate ? rate - marketDrop : null;

        const marketEmi = assumedRate
            ? calculateEMI(loan, assumedRate, tenure)
            : null;

        const potentialSaving = marketEmi ? emi - marketEmi : null;
        const potentialInterestSaved = marketEmi
            ? (emi * tenure * 12 - loan) - (marketEmi * tenure * 12 - loan)
            : null;

        const potentialBreakEven = potentialSaving
            ? calculateBreakEven(25000, potentialSaving)
            : null;

        setResults({
            stage: 1,
            totalInterestPayable: totalInterest,
            potentialEmiNew: marketEmi,
            potentialSaving,
            potentialInterestSaved,
            potentialBreakEven
        });
    };

    /* ---------------------------------------------------------
       ⭐ STAGE 2 — FINAL LTV BASED SAVINGS (WITH PROPERTY VALUE)
       --------------------------------------------------------- */
    const calculateSavingsWithProperty = (pv) => {
        const { emi, loan, tenure, rate } = inputs;
        const value = pv ?? propertyValue;

        if (!value) return;
        

        const ltv = loan / value;
        const zone = getLtvZone(ltv);

        /* ----- CONFIDENCE SCORE ----- */
        let confidence = 0.5;
        if (ltv <= 0.60) confidence = 0.9;
        else if (ltv <= 0.75) confidence = 0.7;
        else if (ltv <= 0.80) confidence = 0.5;
        else confidence = 0.2;

        /* ----- HIGH RISK CASE ----- */
        if (zone === "HIGH_RISK") {
            setResults({
                stage: 2,
                ltv,
                zone,
                confidence,
                finalSaving: null,
                emiNew: null,
                topUpRange: null,
                systemMessage: {
                    zoneLine: "✖ High LTV detected.",
                    eligibilityLine:
                        "Balance transfer or EMI reduction is unlikely at this property value.",
                    topUpLine: null,
                    emiReductionLine: null
                }
            });
            return;
        }

        /* ----- ZONE-BASED RATE DROP ----- */
        const rateDrop = getRateDropByZone(zone);
        const newRate = rate - rateDrop;

        const emiNew = calculateEMI(loan, newRate, tenure);
        const finalSaving = emi - emiNew;

        const oldInterest = emi * tenure * 12 - loan;
        const newInterest = emiNew * tenure * 12 - loan;
        const finalInterestSaved = oldInterest - newInterest;

        const breakEven = calculateBreakEven(25000, finalSaving);

        const topUpRange = calculateTopUpRange({
            outstandingLoan: loan,
            propertyValue: value
        });
        console.log("Top up range :- ", topUpRange)

        /* -------------------------------------------------
           ⭐ BUILD FINAL SYSTEM MESSAGE (ASSIGNMENT REPLICA)
           ------------------------------------------------- */

        let zoneLine = "";
        let eligibilityLine = "";

        if (zone === "LOW_RISK") {
            zoneLine = "✔ You are in a low-risk LTV zone.";
            eligibilityLine =
                confidence >= 0.7
                    ? "You are likely eligible for balance transfer at best market rates."
                    : "You are likely eligible for balance transfer (rates depend on lender).";
        } else if (zone === "ELIGIBLE") {
            zoneLine = "✔ You are in an eligible LTV zone.";
            eligibilityLine = "You are likely eligible for balance transfer (rates depend on lender).";
        } else if (zone === "BORDERLINE") {
            zoneLine = "⚠ You are in a borderline LTV zone.";
            eligibilityLine = "Balance transfer possible, but rates/approval may be tighter.";
        }

        const topUpLine =
            topUpRange
                ? `Top-up up to ₹${topUpRange.low / 100000}–${topUpRange.high / 100000} lakh`
                : null;

        const emiReductionLine =
            finalSaving > 0
                ? `EMI reduction of approx ₹${Math.round(finalSaving / 100) * 100}/month`
                : null;

        setResults({
            stage: 2,
            ltv,
            zone,
            confidence,
            emiNew,
            finalSaving,
            finalInterestSaved,
            breakEven,
            topUpRange,
            systemMessage: {
                zoneLine,
                eligibilityLine,
                topUpLine,
                emiReductionLine
            }
        });
    };

    return (
        <EmiContext.Provider
            value={{
                inputs,
                setInputs,
                propertyValue,
                setPropertyValue,
                results,
                calculateBaseInterest,
                calculateSavingsWithProperty
            }}
        >
            {children}
        </EmiContext.Provider>
    );
}

export function useEmiOptimisation() {
    return useContext(EmiContext);
}
