export namespace AVAssetExportSession{
    /**
     * Values that indicate the state of an export session.
     */
    export enum Status{
        unknown,
        waiting,
        exporting,
        completed,
        failed,
        cancelled,
    }
}