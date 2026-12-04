/**
 * Options for specifying the step function that determines the tessellation factors for a patch from the tessellation factor buffer.
 */
export enum MTLTessellationFactorStepFunction{
    constant,
    perPatch,
    perInstance,
    perPatchAndPerInstance,
}