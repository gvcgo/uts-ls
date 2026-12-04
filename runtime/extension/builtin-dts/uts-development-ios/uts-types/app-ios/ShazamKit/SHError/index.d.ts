export * from "./Code"

import * as Swift from 'Swift';
import * as ShazamKit from 'ShazamKit';
import * as Foundation from 'Foundation';

/**
 * An error type that you create, or the system creates, to indicate problems with a catalog, match attempt, or signature, or when saving to a user’s Shazam library.
 */
export class SHError{
    _nsError: Foundation.NSError
    /**
     * Creates a ShazamKit error of the specified type with the specified user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain for specific errors for ShazamKit.
     */
    static errorDomain: Swift.String
    /**
     * The error code to indicate an unsupported audio format.
     */
    static invalidAudioFormat: ShazamKit.SHError.Code
    /**
     * The error code to indicate the use of noncontiguous audio to request a match.
     */
    static audioDiscontinuity: ShazamKit.SHError.Code
    /**
     * The error code to indicate that the system is unable to generate a signature from the audio.
     */
    static signatureInvalid: ShazamKit.SHError.Code
    /**
     * The error code to indicate that the length of the generated signature is too long or too short to make a match in the catalog.
     */
    static signatureDurationInvalid: ShazamKit.SHError.Code
    /**
     * The error code to indicate when a Shazam Music catalog server issue prevents finding a match.
     */
    static matchAttemptFailed: ShazamKit.SHError.Code
    /**
     * The error code to indicate when the custom catalog fails to load due to an invalid format.
     */
    static customCatalogInvalid: ShazamKit.SHError.Code
    /**
     * The error code to indicate that the format for the custom catalog URL is invalid.
     */
    static customCatalogInvalidURL: ShazamKit.SHError.Code
    /**
     * The error code to indicate when the system fails to add one or more media items to the user’s Shazam library.
     */
    static mediaLibrarySyncFailed: ShazamKit.SHError.Code
    /**
     * The error code to indicate a generic framework error.
     */
    static internalError: ShazamKit.SHError.Code
}