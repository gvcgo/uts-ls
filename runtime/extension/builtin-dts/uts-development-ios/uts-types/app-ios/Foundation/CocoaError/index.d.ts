export * from "./Code"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Describes errors within the Cocoa error domain.
 */
export class CocoaError{
    static errorDomain: Swift.String
    hashValue: Swift.Int
    /**
     * The file path associated with the error, if any.
     */
    filePath: Swift.String
    /**
     * The string encoding associated with this error, if any.
     */
    stringEncoding: Swift.String.Encoding
    /**
     * The underlying error behind this error, if any.
     */
    underlying: Error
    underlyingErrors: Error[]
    /**
     * The URL associated with this error, if any.
     */
    url: Foundation.URL
    /**
     * @paramLabel _
     * @paramLabel userInfo
     * @paramLabel url
     */
    static error(param1: Foundation.CocoaError.Code, userInfo: , url: Foundation.URL): Error;
    static fileNoSuchFile: Foundation.CocoaError.Code
    static fileLocking: Foundation.CocoaError.Code
    static fileReadUnknown: Foundation.CocoaError.Code
    static fileReadNoPermission: Foundation.CocoaError.Code
    static fileReadInvalidFileName: Foundation.CocoaError.Code
    static fileReadCorruptFile: Foundation.CocoaError.Code
    static fileReadNoSuchFile: Foundation.CocoaError.Code
    static fileReadInapplicableStringEncoding: Foundation.CocoaError.Code
    static fileReadUnsupportedScheme: Foundation.CocoaError.Code
    static fileReadTooLarge: Foundation.CocoaError.Code
    static fileReadUnknownStringEncoding: Foundation.CocoaError.Code
    static fileWriteUnknown: Foundation.CocoaError.Code
    static fileWriteNoPermission: Foundation.CocoaError.Code
    static fileWriteInvalidFileName: Foundation.CocoaError.Code
    static fileWriteFileExists: Foundation.CocoaError.Code
    static fileWriteInapplicableStringEncoding: Foundation.CocoaError.Code
    static fileWriteUnsupportedScheme: Foundation.CocoaError.Code
    static fileWriteOutOfSpace: Foundation.CocoaError.Code
    static fileWriteVolumeReadOnly: Foundation.CocoaError.Code
    static keyValueValidation: Foundation.CocoaError.Code
    static formatting: Foundation.CocoaError.Code
    static userCancelled: Foundation.CocoaError.Code
    static featureUnsupported: Foundation.CocoaError.Code
    static executableNotLoadable: Foundation.CocoaError.Code
    static executableArchitectureMismatch: Foundation.CocoaError.Code
    static executableRuntimeMismatch: Foundation.CocoaError.Code
    static executableLoad: Foundation.CocoaError.Code
    static executableLink: Foundation.CocoaError.Code
    static propertyListReadCorrupt: Foundation.CocoaError.Code
    static propertyListReadUnknownVersion: Foundation.CocoaError.Code
    static propertyListReadStream: Foundation.CocoaError.Code
    static propertyListWriteStream: Foundation.CocoaError.Code
    static propertyListWriteInvalid: Foundation.CocoaError.Code
    static xpcConnectionInterrupted: Foundation.CocoaError.Code
    static xpcConnectionInvalid: Foundation.CocoaError.Code
    static xpcConnectionReplyInvalid: Foundation.CocoaError.Code
    static ubiquitousFileUnavailable: Foundation.CocoaError.Code
    static ubiquitousFileNotUploadedDueToQuota: Foundation.CocoaError.Code
    static ubiquitousFileUbiquityServerNotAvailable: Foundation.CocoaError.Code
    static userActivityHandoffFailed: Foundation.CocoaError.Code
    static userActivityConnectionUnavailable: Foundation.CocoaError.Code
    static userActivityRemoteApplicationTimedOut: Foundation.CocoaError.Code
    static userActivityHandoffUserInfoTooLarge: Foundation.CocoaError.Code
    static coderReadCorrupt: Foundation.CocoaError.Code
    static coderValueNotFound: Foundation.CocoaError.Code
    static coderInvalidValue: Foundation.CocoaError.Code
    static fileNoSuchFileError: Foundation.CocoaError.Code
    static fileLockingError: Foundation.CocoaError.Code
    static fileReadUnknownError: Foundation.CocoaError.Code
    static fileReadNoPermissionError: Foundation.CocoaError.Code
    static fileReadInvalidFileNameError: Foundation.CocoaError.Code
    static fileReadCorruptFileError: Foundation.CocoaError.Code
    static fileReadNoSuchFileError: Foundation.CocoaError.Code
    static fileReadInapplicableStringEncodingError: Foundation.CocoaError.Code
    static fileReadUnsupportedSchemeError: Foundation.CocoaError.Code
    static fileReadTooLargeError: Foundation.CocoaError.Code
    static fileReadUnknownStringEncodingError: Foundation.CocoaError.Code
    static fileWriteUnknownError: Foundation.CocoaError.Code
    static fileWriteNoPermissionError: Foundation.CocoaError.Code
    static fileWriteInvalidFileNameError: Foundation.CocoaError.Code
    static fileWriteFileExistsError: Foundation.CocoaError.Code
    static fileWriteInapplicableStringEncodingError: Foundation.CocoaError.Code
    static fileWriteUnsupportedSchemeError: Foundation.CocoaError.Code
    static fileWriteOutOfSpaceError: Foundation.CocoaError.Code
    static fileWriteVolumeReadOnlyError: Foundation.CocoaError.Code
    static keyValueValidationError: Foundation.CocoaError.Code
    static formattingError: Foundation.CocoaError.Code
    static userCancelledError: Foundation.CocoaError.Code
    static featureUnsupportedError: Foundation.CocoaError.Code
    static executableNotLoadableError: Foundation.CocoaError.Code
    static executableArchitectureMismatchError: Foundation.CocoaError.Code
    static executableRuntimeMismatchError: Foundation.CocoaError.Code
    static executableLoadError: Foundation.CocoaError.Code
    static executableLinkError: Foundation.CocoaError.Code
    static propertyListReadCorruptError: Foundation.CocoaError.Code
    static propertyListReadUnknownVersionError: Foundation.CocoaError.Code
    static propertyListReadStreamError: Foundation.CocoaError.Code
    static propertyListWriteStreamError: Foundation.CocoaError.Code
    static propertyListWriteInvalidError: Foundation.CocoaError.Code
    static ubiquitousFileUnavailableError: Foundation.CocoaError.Code
    static ubiquitousFileNotUploadedDueToQuotaError: Foundation.CocoaError.Code
    static userActivityHandoffFailedError: Foundation.CocoaError.Code
    static userActivityConnectionUnavailableError: Foundation.CocoaError.Code
    static userActivityRemoteApplicationTimedOutError: Foundation.CocoaError.Code
    static userActivityHandoffUserInfoTooLargeError: Foundation.CocoaError.Code
    static coderReadCorruptError: Foundation.CocoaError.Code
    static coderValueNotFoundError: Foundation.CocoaError.Code
    isCoderError: Swift.Bool
    isExecutableError: Swift.Bool
    isFileError: Swift.Bool
    isFormattingError: Swift.Bool
    isPropertyListError: Swift.Bool
    isUbiquitousFileError: Swift.Bool
    isUserActivityError: Swift.Bool
    isValidationError: Swift.Bool
    isXPCConnectionError: Swift.Bool
}