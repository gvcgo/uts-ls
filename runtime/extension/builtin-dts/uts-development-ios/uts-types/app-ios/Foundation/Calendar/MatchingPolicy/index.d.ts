export namespace Calendar{
    /**
     * A hint to the search algorithm to control the method used for searching for dates.
     */
    export enum MatchingPolicy{
        nextTime,
        nextTimePreservingSmallerComponents,
        previousTimePreservingSmallerComponents,
        strict,
    }
}