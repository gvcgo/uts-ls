/**
 * Constants that track the progress of font descriptor matching.
 */
export enum CTFontDescriptorMatchingState{
    didBegin,
    didFinish,
    willBeginQuerying,
    stalled,
    willBeginDownloading,
    downloading,
    didFinishDownloading,
    didMatch,
    didFailWithError,
}