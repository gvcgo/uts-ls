/**
 * The frequency with which the vertex function or post-tessellation vertex function fetches attribute data.
 */
export enum MTLVertexStepFunction{
    constant,
    perVertex,
    perInstance,
    perPatch,
    perPatchControlPoint,
}