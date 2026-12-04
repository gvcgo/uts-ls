export namespace PaymentCardReaderSession{
    /**
     * Errors that can occur during a card read.
     */
    export enum ReadError{
        readNotAllowed,
        readFromBackgroundError,
        readerServiceConnectionError,
        readerServiceError,
        noReaderSession,
        readerSessionExpired,
        readerTokenExpired,
        readerSessionNetworkError,
        readerSessionAuthenticationError,
        readerSessionBusy,
        readCancelled,
        invalidAmount,
        invalidCurrencyCode,
        nfcDisabled,
        readNotAllowedDuringCall,
        passcodeDisabled,
        cardReadFailed,
        vasReadFail,
        paymentReadFailed,
        paymentCardDeclined,
        invalidVASMerchants,
        invalidVASRequestParameters,
        pinEntryFailed,
        pinTokenInvalid,
        pinEntryTimeout,
        pinCancelled,
        pinNotAllowed,
    }
}