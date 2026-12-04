export namespace JSONDecoder{
    /**
     * The strategies for decoding raw data.
     */
    export enum DataDecodingStrategy{
        deferredToData,
        base64,
        custom,
    }
}