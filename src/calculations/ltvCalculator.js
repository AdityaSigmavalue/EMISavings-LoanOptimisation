export function calculateLTV(outstandingLoan, propertyValue) {
  if (!outstandingLoan || !propertyValue) return null;
  return outstandingLoan / propertyValue;
}

export function getLtvZone(ltv) {
  if (ltv <= 0.6) return "LOW_RISK";
  if (ltv <= 0.75) return "ELIGIBLE";
  if (ltv <= 0.8) return "BORDERLINE";
  return "HIGH_RISK";
}
