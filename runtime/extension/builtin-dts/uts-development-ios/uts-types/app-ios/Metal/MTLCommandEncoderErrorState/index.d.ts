/**
 * Possible error conditions for the command encoder’s commands.
 */
export enum MTLCommandEncoderErrorState{
    unknown,
    completed,
    affected,
    pending,
    faulted,
}