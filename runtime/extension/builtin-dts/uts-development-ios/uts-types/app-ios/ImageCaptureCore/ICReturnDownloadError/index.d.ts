export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * A download error returned from ImageCaptureCore.
 */
export class ICReturnDownloadError{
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
     * The destination path is invalid.
     */
    static pathInvalid: ImageCaptureCore.ICReturnDownloadError.Code
    /**
     * The destination file is not writable.
     */
    static fileWritable: ImageCaptureCore.ICReturnDownloadError.Code
}