/**
 * The mode that determines what, if anything, the GPU writes to the results buffer, after the GPU executes the render pass.
 */
export enum MTLVisibilityResultMode{
    disabled,
    boolean,
    counting,
}