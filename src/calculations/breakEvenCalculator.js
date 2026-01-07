export function calculateBreakEven(processingCost, monthlySaving) {
    if (!monthlySaving || monthlySaving <= 0) return null;
    return Math.ceil(processingCost / monthlySaving);
}
