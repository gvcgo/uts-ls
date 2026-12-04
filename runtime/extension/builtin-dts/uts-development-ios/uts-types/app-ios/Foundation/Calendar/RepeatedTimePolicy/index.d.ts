export namespace Calendar{
    /**
     * Determines which result to use when a time is repeated on a day in a calendar (for example, during a daylight saving transition when the times between 2:00am and 3:00am may happen twice).
     */
    export enum RepeatedTimePolicy{
        first,
        last,
    }
}