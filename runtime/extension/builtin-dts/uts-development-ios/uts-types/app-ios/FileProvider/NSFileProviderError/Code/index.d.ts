export namespace NSFileProviderError{
    /**
     * The error codes for the File Provider extension.
     */
    export enum Code{
        notAuthenticated,
        filenameCollision,
        syncAnchorExpired,
        insufficientQuota,
        serverUnreachable,
        noSuchItem,
        deletionRejected,
        directoryNotEmpty,
        providerNotFound,
        cannotSynchronize,
        nonEvictableChildren,
        unsyncedEdits,
        nonEvictable,
        excludedFromSync,
        domainDisabled,
    }
}