// Transpiled from vendored TypeScript (types stripped only) for Node without type-stripping. Source: outline-formatters.ts
export function formatImageDescription(img) {
    let dimInfo = '';
    if (img.width && img.height) {
        const ratio = (img.width / img.height).toFixed(2);
        dimInfo = ` | size: ${img.width}×${img.height} (aspect ratio ${ratio})`;
    }
    const sourceInfo = img.sourceDocumentName ? ` from ${img.sourceDocumentName}` : ' from PDF';
    const desc = img.description ? ` | ${img.description}` : '';
    return `- **${img.id}**:${sourceInfo} page ${img.pageNumber}${dimInfo}${desc}`;
}
export function formatImagePlaceholder(img) {
    let dimInfo = '';
    if (img.width && img.height) {
        const ratio = (img.width / img.height).toFixed(2);
        dimInfo = ` | size: ${img.width}×${img.height} (aspect ratio ${ratio})`;
    }
    const sourceInfo = img.sourceDocumentName ? ` from ${img.sourceDocumentName}` : ' from PDF';
    return `- **${img.id}**: image${sourceInfo} page ${img.pageNumber}${dimInfo} [see attached]`;
}
export function sortDocumentImagesForVision(images) {
    return [
        ...images
    ].sort((a, b)=>{
        const priorityDiff = (b.visionPriority ?? 0) - (a.visionPriority ?? 0);
        if (priorityDiff !== 0) return priorityDiff;
        if (a.pageNumber !== b.pageNumber) return a.pageNumber - b.pageNumber;
        const aNumericId = Number(a.id.match(/^img_(\d+)$/)?.[1] ?? Number.NaN);
        const bNumericId = Number(b.id.match(/^img_(\d+)$/)?.[1] ?? Number.NaN);
        if (Number.isFinite(aNumericId) && Number.isFinite(bNumericId)) {
            return aNumericId - bNumericId;
        }
        return a.id.localeCompare(b.id);
    });
}
export function partitionImagesForVision(images, imageMapping, maxVisionImages) {
    const sorted = sortDocumentImagesForVision(images);
    const withSrc = imageMapping ? sorted.filter((img)=>imageMapping[img.id]) : [];
    return {
        sorted,
        withSrc,
        visionSlice: withSrc.slice(0, maxVisionImages),
        textOnlySlice: withSrc.slice(maxVisionImages),
        noSrcImages: imageMapping ? sorted.filter((img)=>!imageMapping[img.id]) : sorted
    };
}
