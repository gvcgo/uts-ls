export namespace CNError{
    /**
     * Error codes that may be returned when using the methods of the Contacts framework.
     */
    export enum Code{
        communicationError,
        dataAccessError,
        authorizationDenied,
        noAccessableWritableContainers,
        unauthorizedKeys,
        featureDisabledByUser,
        recordDoesNotExist,
        insertedRecordAlreadyExists,
        containmentCycle,
        containmentScope,
        parentRecordDoesNotExist,
        recordIdentifierInvalid,
        recordNotWritable,
        parentContainerNotWritable,
        validationMultipleErrors,
        validationTypeMismatch,
        validationConfigurationError,
        predicateInvalid,
        policyViolation,
        clientIdentifierInvalid,
        clientIdentifierDoesNotExist,
        clientIdentifierCollision,
        changeHistoryExpired,
        changeHistoryInvalidAnchor,
        changeHistoryInvalidFetchRequest,
        vCardMalformed,
        vCardSummarizationError,
    }
}