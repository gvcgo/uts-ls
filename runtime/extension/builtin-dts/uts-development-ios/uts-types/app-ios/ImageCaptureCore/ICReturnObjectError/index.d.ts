export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * An object error returned from ImageCaptureCore.
 */
export class ICReturnObjectError{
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
     * The object does not exist.
     */
    static codeObjectDoesNotExist: ImageCaptureCore.ICReturnObjectError.Code
    /**
     * The object data offset is invalid.
     */
    static codeObjectDataOffsetInvalid: ImageCaptureCore.ICReturnObjectError.Code
    /**
     * The object could not be read.
     */
    static codeObjectCouldNotBeRead: ImageCaptureCore.ICReturnObjectError.Code
    /**
     * The object data is empty.
     */
    static codeObjectDataEmpty: ImageCaptureCore.ICReturnObjectError.Code
    static codeObjectDataRequestTooLarge: ImageCaptureCore.ICReturnObjectError.Code
}