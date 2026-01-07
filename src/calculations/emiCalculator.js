export function calculateEMI(P, R, Y) {
  const n = Y * 12;
  const i = R / (12 * 100);

  if (!P || !R || !Y) return 0;

  return (
    P * i * Math.pow(1 + i, n)
  ) / (Math.pow(1 + i, n) - 1);
}

export function totalInterest(emi, P, Y) {
  const n = Y * 12;
  return emi * n - P;
}
