export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * A PTP device error returned from ImageCaptureCore.
 */
export class ICReturnPTPDeviceError{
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
     * Sending a PTP command failed.
     */
    static failedToSendCommand: ImageCaptureCore.ICReturnPTPDeviceError.Code
    static notAuthorizedToSendCommand: ImageCaptureCore.ICReturnPTPDeviceError.Code
}