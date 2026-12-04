/**
 * A semantic description of the view’s contents, used to determine whether the view should be flipped when switching between left-to-right and right-to-left layouts.
 */
export enum UISemanticContentAttribute{
    unspecified,
    playback,
    spatial,
    forceLeftToRight,
    forceRightToLeft,
}