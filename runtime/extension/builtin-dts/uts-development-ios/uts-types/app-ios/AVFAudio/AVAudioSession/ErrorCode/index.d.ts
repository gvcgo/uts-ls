export namespace AVAudioSession{
    /**
     * Codes that describe error conditions that may occur when performing audio session operations.
     */
    export enum ErrorCode{
        none,
        mediaServicesFailed,
        isBusy,
        incompatibleCategory,
        cannotInterruptOthers,
        missingEntitlement,
        siriIsRecording,
        cannotStartPlaying,
        cannotStartRecording,
        badParam,
        insufficientPriority,
        resourceNotAvailable,
        unspecified,
        expiredSession,
        sessionNotActive,
    }
}