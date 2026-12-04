export namespace JSONDecoder{
    /**
     * The strategies available for formatting dates when decoding them from JSON.
     */
    export enum DateDecodingStrategy{
        deferredToDate,
        secondsSince1970,
        millisecondsSince1970,
        iso8601,
        formatted,
        custom,
    }
}