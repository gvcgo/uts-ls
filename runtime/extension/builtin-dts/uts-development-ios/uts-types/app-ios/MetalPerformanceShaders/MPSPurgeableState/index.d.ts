/**
 * The purgeable state of an image’s underlying texture.
 */
export enum MPSPurgeableState{
    allocationDeferred,
    keepCurrent,
    nonVolatile,
    volatile,
    empty,
}