import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * The status types that a device might deliver while in use.
 */
export class ICDeviceStatus{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static statusNotificationKey: ImageCaptureCore.ICDeviceStatus
}