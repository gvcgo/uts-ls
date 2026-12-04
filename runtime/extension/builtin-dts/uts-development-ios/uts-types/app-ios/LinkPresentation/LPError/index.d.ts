export * from "./Code"

import * as Swift from 'Swift';
import * as LinkPresentation from 'LinkPresentation';
import * as Foundation from 'Foundation';

/**
 * An error returned by the LinkPresentation framework.
 */
export class LPError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for the error.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error.
     */
    static unknown: LinkPresentation.LPError.Code
    /**
     * An error indicating that a metadata fetch failed.
     */
    static metadataFetchFailed: LinkPresentation.LPError.Code
    /**
     * An error indicating that the metadata fetch was canceled by the client.
     */
    static metadataFetchCancelled: LinkPresentation.LPError.Code
    /**
     * An error indicating that the metadata fetch took longer than allowed.
     */
    static metadataFetchTimedOut: LinkPresentation.LPError.Code
}