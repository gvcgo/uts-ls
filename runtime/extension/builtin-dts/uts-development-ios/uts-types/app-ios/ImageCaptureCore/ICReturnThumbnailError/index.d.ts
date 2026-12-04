export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * A thumbnail error returned from ImageCaptureCore.
 */
export class ICReturnThumbnailError{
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
     * Item does not have thumbnail available.
     */
    static notAvailable: ImageCaptureCore.ICReturnThumbnailError.Code
    /**
     * Item thumbnail request is being serviced.
     */
    static alreadyFetching: ImageCaptureCore.ICReturnThumbnailError.Code
    /**
     * Item thumbnail request has been canceled.
     */
    static canceled: ImageCaptureCore.ICReturnThumbnailError.Code
    /**
     * Item thumbnail request completed with invalid result.
     */
    static invalid: ImageCaptureCore.ICReturnThumbnailError.Code
}