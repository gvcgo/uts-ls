export namespace URLSession{
    /**
     * The action to take on a delayed URL session task.
     */
    export enum DelayedRequestDisposition{
        continueLoading,
        useNewRequest,
        cancel,
    }
}