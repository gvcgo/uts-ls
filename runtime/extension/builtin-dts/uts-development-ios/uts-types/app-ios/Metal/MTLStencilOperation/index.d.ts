/**
 * The operation performed on a currently stored stencil value when a comparison test passes or fails.
 */
export enum MTLStencilOperation{
    keep,
    zero,
    replace,
    incrementClamp,
    decrementClamp,
    invert,
    incrementWrap,
    decrementWrap,
}