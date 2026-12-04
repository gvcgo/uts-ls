export namespace VASReadResult{
    export namespace ReadEntry{
        export enum Status{
            success,
            vasDataNotFound,
            vasDataNotActivated,
            wrongP1P2,
            wrongCommandLength,
            userInterventionRequired,
            incorrectData,
            unsupportedApplicationVersion,
        }
    }
}