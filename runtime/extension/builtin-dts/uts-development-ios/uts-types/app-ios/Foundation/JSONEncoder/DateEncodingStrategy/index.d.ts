export namespace JSONEncoder{
    /**
     * The formatting strategies available for formatting dates when encoding a date as JSON.
     */
    export enum DateEncodingStrategy{
        deferredToDate,
        secondsSince1970,
        millisecondsSince1970,
        iso8601,
        formatted,
        custom,
    }
}