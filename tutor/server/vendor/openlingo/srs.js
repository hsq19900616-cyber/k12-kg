// Transpiled from vendored TypeScript (types stripped only) for Node without type-stripping. Source: srs.ts
export const GRADUATION_THRESHOLD = 3;
export function calculateNextReview(state, quality) {
    let { easeFactor, interval, repetitions, status } = state;
    if (quality >= 3) {
        if (repetitions === 0) {
            interval = 1;
        } else if (repetitions === 1) {
            interval = 6;
        } else {
            interval = Math.round(interval * easeFactor);
        }
        repetitions += 1;
    } else {
        repetitions = 0;
        interval = 1;
    }
    easeFactor += 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
    easeFactor = Math.max(1.3, easeFactor);
    if (status === "new") {
        status = "learning";
    } else if (status === "learning" && repetitions >= GRADUATION_THRESHOLD) {
        status = "review";
    } else if (status === "review" && quality < 3) {
        status = "learning";
    }
    const nextReviewAt = new Date();
    nextReviewAt.setDate(nextReviewAt.getDate() + interval);
    return {
        easeFactor,
        interval,
        repetitions,
        status,
        nextReviewAt
    };
}
