export namespace NWConnection{
    /**
     * A completion handler that indicates when the connection has finished processing sent content.
     */
    export enum SendCompletion{
        contentProcessed,
        idempotent,
    }
}