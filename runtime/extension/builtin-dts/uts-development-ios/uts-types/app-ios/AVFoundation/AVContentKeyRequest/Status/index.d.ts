export namespace AVContentKeyRequest{
    /**
     * The status for a content key request.
     */
    export enum Status{
        requestingResponse,
        receivedResponse,
        renewed,
        retried,
        cancelled,
        failed,
    }
}