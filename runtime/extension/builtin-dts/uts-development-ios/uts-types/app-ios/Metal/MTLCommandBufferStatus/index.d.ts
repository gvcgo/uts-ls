/**
 * The stages in the lifetime of the command buffer.
 */
export enum MTLCommandBufferStatus{
    notEnqueued,
    enqueued,
    committed,
    scheduled,
    completed,
    error,
}