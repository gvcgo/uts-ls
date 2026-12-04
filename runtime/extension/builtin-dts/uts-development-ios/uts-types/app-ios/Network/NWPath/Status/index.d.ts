export namespace NWPath{
    /**
     * Status values indicating whether a path can be used by connections.
     */
    export enum Status{
        satisfied,
        unsatisfied,
        requiresConnection,
    }
}