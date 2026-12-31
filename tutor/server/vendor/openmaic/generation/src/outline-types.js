// Transpiled from vendored TypeScript (types stripped only) for Node without type-stripping. Source: outline-types.ts
export const OUTLINE_ASPECT_RATIOS = [
    '16:9',
    '4:3',
    '1:1',
    '9:16'
];
export function formatOutlineAspectRatios(ratios) {
    return (ratios ?? OUTLINE_ASPECT_RATIOS).map((ratio)=>`"${ratio}"`).join(', ');
}
