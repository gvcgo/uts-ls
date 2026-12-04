export namespace CHHapticError{
    /**
     * Error codes for framework operations.
     */
    export enum Code{
        engineNotRunning,
        operationNotPermitted,
        engineStartTimeout,
        notSupported,
        serverInitFailed,
        serverInterrupted,
        invalidPatternPlayer,
        invalidPatternData,
        invalidPatternDictionary,
        invalidAudioSession,
        invalidEngineParameter,
        invalidParameterType,
        invalidEventType,
        invalidEventTime,
        invalidEventDuration,
        invalidAudioResource,
        resourceNotAvailable,
        badEventEntry,
        badParameterEntry,
        invalidTime,
        fileNotFound,
        insufficientPower,
        unknownError,
        memoryError,
    }
}