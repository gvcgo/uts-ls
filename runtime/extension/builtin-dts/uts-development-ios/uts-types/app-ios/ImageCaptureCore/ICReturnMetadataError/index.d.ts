export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * A metadata error returned from ImageCaptureCore.
 */
export class ICReturnMetadataError{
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
     * Item does not have metadata available.
     */
    static notAvailable: ImageCaptureCore.ICReturnMetadataError.Code
    /**
     * Item metadata request is being serviced.
     */
    static alreadyFetching: ImageCaptureCore.ICReturnMetadataError.Code
    /**
     * Item metadata request has been canceled.
     */
    static canceled: ImageCaptureCore.ICReturnMetadataError.Code
    /**
     * Item metadata request completed with invalid result.
     */
    static invalid: ImageCaptureCore.ICReturnMetadataError.Code
}