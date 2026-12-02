export const DAILY_CAP = 2500;


export function canSpend(used: number, cap = DAILY_CAP): boolean {
    return used < cap;
}