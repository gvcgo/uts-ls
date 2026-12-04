export * from "./Code"

import * as Swift from 'Swift';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';
import * as Foundation from 'Foundation';

/**
 * Error information that might return when you generate a thumbnail.
 */
export class QLThumbnailError{
    _nsError: Foundation.NSError
    /**
     * Creates a thumbnail error from the specified code.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string containing the error domain.
     */
    static errorDomain: Swift.String
    /**
     * The thumbnail couldn’t be created for the given file.
     */
    static generationFailed: QuickLookThumbnailing.QLThumbnailError.Code
    /**
     * The thumbnail couldn’t be saved at the given URL.
     */
    static savingToURLFailed: QuickLookThumbnailing.QLThumbnailError.Code
    /**
     * A low-quality thumbnail couldn’t be created.
     */
    static noCachedThumbnail: QuickLookThumbnailing.QLThumbnailError.Code
    /**
     * The thumbnail for a remote file couldn’t be created.
     */
    static noCloudThumbnail: QuickLookThumbnailing.QLThumbnailError.Code
    /**
     * The request to create a thumbnail was invalid, for example, there’s no file at a provided URL.
     */
    static requestInvalid: QuickLookThumbnailing.QLThumbnailError.Code
    /**
     * The request to create a thumbnail was canceled.
     */
    static requestCancelled: QuickLookThumbnailing.QLThumbnailError.Code
}