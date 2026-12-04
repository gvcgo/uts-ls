/**
 * Options for different times when you can sample GPU counters.
 */
export enum MTLCounterSamplingPoint{
    atStageBoundary,
    atDrawBoundary,
    atDispatchBoundary,
    atTileDispatchBoundary,
    atBlitBoundary,
}