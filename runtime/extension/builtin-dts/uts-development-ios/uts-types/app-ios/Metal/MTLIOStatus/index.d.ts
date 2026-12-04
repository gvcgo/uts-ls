/**
 * Represents the state of an input/output command buffer.
 */
export enum MTLIOStatus{
    pending,
    cancelled,
    error,
    complete,
}