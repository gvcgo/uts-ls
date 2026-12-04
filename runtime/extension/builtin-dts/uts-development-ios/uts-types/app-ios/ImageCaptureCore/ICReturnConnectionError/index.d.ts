export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * A connection error returned from ImageCaptureCore.
 */
export class ICReturnConnectionError{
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
     * Device driver exited without request.
     */
    static driverExited: ImageCaptureCore.ICReturnConnectionError.Code
    /**
     * Device closed session without request.
     */
    static closedSessionSuddenly: ImageCaptureCore.ICReturnConnectionError.Code
    /**
     * Device ejected without request.
     */
    static ejectedSuddenly: ImageCaptureCore.ICReturnConnectionError.Code
    /**
     * Device reports session is already open.
     */
    static sessionAlreadyOpen: ImageCaptureCore.ICReturnConnectionError.Code
    /**
     * Device reports eject has failed.
     */
    static ejectFailed: ImageCaptureCore.ICReturnConnectionError.Code
    /**
     * Failed to open a connection to the device.
     */
    static failedToOpen: ImageCaptureCore.ICReturnConnectionError.Code
    /**
     * Failed to open the device.
     */
    static failedToOpenDevice: ImageCaptureCore.ICReturnConnectionError.Code
    static notAuthorizedToOpenDevice: ImageCaptureCore.ICReturnConnectionError.Code
}