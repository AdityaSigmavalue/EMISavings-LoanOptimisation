export function calculateTopUpRange({
  outstandingLoan,
  propertyValue,
  ltvTopUpTarget = 0.7
}) {
  if (!outstandingLoan || !propertyValue) return null;

  const topUpMax =
    ltvTopUpTarget * propertyValue - outstandingLoan;
    console.log("Top up max :- ", topUpMax)

  // If less than ₹2L, don't show top-up
  if (topUpMax < 200000) return null;

  // Create ±10% range to avoid false precision
  const low = Math.floor((topUpMax * 0.9) / 100000) * 100000;
  const high = Math.ceil((topUpMax * 1.1) / 100000) * 100000;

  return {
    low,
    high
  };
}
