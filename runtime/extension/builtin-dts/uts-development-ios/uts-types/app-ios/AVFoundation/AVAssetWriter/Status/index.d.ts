export namespace AVAssetWriter{
    /**
     * Values that indicate the state of an asset writer.
     */
    export enum Status{
        unknown,
        writing,
        completed,
        failed,
        cancelled,
    }
}