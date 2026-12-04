export namespace CXErrorCodeCallDirectoryManagerError{
    /**
     * Error codes for the 
 error domain.
     */
    export enum Code{
        unknown,
        noExtensionFound,
        loadingInterrupted,
        entriesOutOfOrder,
        duplicateEntries,
        maximumEntriesExceeded,
        extensionDisabled,
        currentlyLoading,
        unexpectedIncrementalRemoval,
    }
}