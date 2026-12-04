export namespace NFCReaderError{
    /**
     * Reader session and tag error codes.
     */
    export enum Code{
        readerErrorUnsupportedFeature,
        readerErrorSecurityViolation,
        readerErrorInvalidParameter,
        readerErrorInvalidParameterLength,
        readerErrorParameterOutOfBound,
        readerErrorRadioDisabled,
        readerTransceiveErrorTagConnectionLost,
        readerTransceiveErrorRetryExceeded,
        readerTransceiveErrorTagResponseError,
        readerTransceiveErrorSessionInvalidated,
        readerTransceiveErrorTagNotConnected,
        readerTransceiveErrorPacketTooLong,
        readerSessionInvalidationErrorUserCanceled,
        readerSessionInvalidationErrorSessionTimeout,
        readerSessionInvalidationErrorSessionTerminatedUnexpectedly,
        readerSessionInvalidationErrorSystemIsBusy,
        readerSessionInvalidationErrorFirstNDEFTagRead,
        tagCommandConfigurationErrorInvalidParameters,
        ndefReaderSessionErrorTagNotWritable,
        ndefReaderSessionErrorTagUpdateFailure,
        ndefReaderSessionErrorTagSizeTooSmall,
        ndefReaderSessionErrorZeroLengthMessage,
    }
}