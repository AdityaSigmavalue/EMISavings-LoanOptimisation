export function getRateDropByZone(zone) {
    switch (zone) {
        case "LOW_RISK":
            return 1.0;
        case "ELIGIBLE":
            return 0.5;
        case "BORDERLINE":
            return 0.25;
        default:
            return 0;
    }
}
