export namespace PHASESoundEvent{
    /**
     * Indicates the status after a sound event changes its playback position.
     */
    export enum SeekHandlerReason{
        failure,
        failureSeekAlreadyInProgress,
        seekSuccessful,
    }
}