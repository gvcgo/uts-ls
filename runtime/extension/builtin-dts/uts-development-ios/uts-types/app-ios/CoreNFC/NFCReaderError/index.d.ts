export * from "./Code"

import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';
import * as Foundation from 'Foundation';

/**
 * An error type that indicates problems with reader sessions or tags.
 */
export class NFCReaderError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain for this error.
     */
    static errorDomain: Swift.String
    /**
     * The reader session does not support this feature.
     */
    static readerErrorUnsupportedFeature: CoreNFC.NFCReaderError.Code
    /**
     * A security violation associated with the reader session has occurred.
     */
    static readerErrorSecurityViolation: CoreNFC.NFCReaderError.Code
    /**
     * An input parameter is invalid.
     */
    static readerErrorInvalidParameter: CoreNFC.NFCReaderError.Code
    /**
     * The length of an input parameter is invalid.
     */
    static readerErrorInvalidParameterLength: CoreNFC.NFCReaderError.Code
    /**
     * A parameter value is outside of the acceptable boundary.
     */
    static readerErrorParameterOutOfBound: CoreNFC.NFCReaderError.Code
    /**
     * The NFC wireless radio on the device is disabled.
     */
    static readerErrorRadioDisabled: CoreNFC.NFCReaderError.Code
    /**
     * The reader lost the connection to the tag.
     */
    static readerTransceiveErrorTagConnectionLost: CoreNFC.NFCReaderError.Code
    /**
     * Too many retries have occurred.
     */
    static readerTransceiveErrorRetryExceeded: CoreNFC.NFCReaderError.Code
    /**
     * The tag has responded with an error.
     */
    static readerTransceiveErrorTagResponseError: CoreNFC.NFCReaderError.Code
    /**
     * The reader session is invalid.
     */
    static readerTransceiveErrorSessionInvalidated: CoreNFC.NFCReaderError.Code
    /**
     * The tag isn’t in the connected state.
     */
    static readerTransceiveErrorTagNotConnected: CoreNFC.NFCReaderError.Code
    /**
     * The packet length exceeds the limit supported by the tag.
     */
    static readerTransceiveErrorPacketTooLong: CoreNFC.NFCReaderError.Code
    /**
     * The user canceled the reader session.
     */
    static readerSessionInvalidationErrorUserCanceled: CoreNFC.NFCReaderError.Code
    /**
     * The reader session timed out.
     */
    static readerSessionInvalidationErrorSessionTimeout: CoreNFC.NFCReaderError.Code
    /**
     * The reader session terminated unexpectedly.
     */
    static readerSessionInvalidationErrorSessionTerminatedUnexpectedly: CoreNFC.NFCReaderError.Code
    /**
     * The reader session failed because the system is busy.
     */
    static readerSessionInvalidationErrorSystemIsBusy: CoreNFC.NFCReaderError.Code
    /**
     * The first NDEF tag read by this session is invalid.
     */
    static readerSessionInvalidationErrorFirstNDEFTagRead: CoreNFC.NFCReaderError.Code
    /**
     * The tag has been configured with invalid parameters.
     */
    static tagCommandConfigurationErrorInvalidParameters: CoreNFC.NFCReaderError.Code
    /**
     * The NDEF tag isn’t writable.
     */
    static ndefReaderSessionErrorTagNotWritable: CoreNFC.NFCReaderError.Code
    /**
     * The reader session failed to update the NDEF tag.
     */
    static ndefReaderSessionErrorTagUpdateFailure: CoreNFC.NFCReaderError.Code
    /**
     * The NDEF tag memory size is too small to store the data.
     */
    static ndefReaderSessionErrorTagSizeTooSmall: CoreNFC.NFCReaderError.Code
    /**
     * The NDEF tag doesn’t contain an NDEF message.
     */
    static ndefReaderSessionErrorZeroLengthMessage: CoreNFC.NFCReaderError.Code
}