export namespace JSONEncoder{
    /**
     * The strategies for encoding raw data.
     */
    export enum DataEncodingStrategy{
        deferredToData,
        base64,
        custom,
    }
}