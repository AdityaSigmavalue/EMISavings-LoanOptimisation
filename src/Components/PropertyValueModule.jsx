// import { useState } from "react";
// import { useEmiOptimisation } from "../context/EmiOptimisationContext";

// export default function PropertyValueModule() {
//     const {
//         setPropertyValue,
//         calculateSavingsWithProperty
//     } = useEmiOptimisation();

//     const [value, setValue] = useState("");

//     return (
//         <div className="alert-info">
//             {/* <p className="mb-2">
//                 🔍 <strong>Reality check:</strong> Your EMI savings depend on your
//                 current property value.
//             </p> */}

//             <input
//                 type="number"
//                 className="form-control mb-2"
//                 placeholder="Enter current property value (₹)"
//                 value={value}
//                 onChange={(e) => setValue(Number(e.target.value))}
//             />

//             <div className="d-flex justify-content-center mt-4">
//                 <button
//                     className="btn btn-success px-4 py-2 w-50"
//                     onClick={() => {
//                         setPropertyValue(value);
//                         calculateSavingsWithProperty(value);
//                     }}
//                 >
//                     Check EMI Savings
//                 </button>
//             </div>

//         </div>
//     );
// }


import { useState } from "react";
import { useEmiOptimisation } from "../context/EmiOptimisationContext";

export default function PropertyValueModule() {
    const { setPropertyValue, calculateSavingsWithProperty } = useEmiOptimisation();
    const [value, setValue] = useState("");

    return (
        <div className="mt-3">
            <input
                type="number"
                className="form-control mb-2"
                placeholder="Enter current property value (₹)"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
            />

            <button
                className="btn btn-success w-100"
                onClick={() => {
                    setPropertyValue(value);
                    calculateSavingsWithProperty(value);
                }}
            >
                Check Final Savings
            </button>
        </div>
    );
}
