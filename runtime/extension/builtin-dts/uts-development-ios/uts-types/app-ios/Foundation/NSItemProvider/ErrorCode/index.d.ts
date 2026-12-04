export namespace NSItemProvider{
    /**
     * The error codes that describe problems with consuming data from an item provider.
     */
    export enum ErrorCode{
        unknownError,
        itemUnavailableError,
        unexpectedValueClassError,
        unavailableCoercionError,
    }
}