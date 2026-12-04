export namespace AVAssetReader{
    /**
     * Values that represent the possible states of an asset reader.
     */
    export enum Status{
        unknown,
        reading,
        completed,
        failed,
        cancelled,
    }
}