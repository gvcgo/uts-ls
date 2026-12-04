/**
 * The frequency with which a function fetches attribute data.
 */
export enum MTLStepFunction{
    constant,
    perVertex,
    perInstance,
    perPatch,
    perPatchControlPoint,
    threadPositionInGridX,
    threadPositionInGridY,
    threadPositionInGridXIndexed,
    threadPositionInGridYIndexed,
}