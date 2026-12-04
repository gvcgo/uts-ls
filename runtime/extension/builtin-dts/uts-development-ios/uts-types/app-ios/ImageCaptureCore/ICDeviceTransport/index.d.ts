import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * The hardware connection types a device can use.
 */
export class ICDeviceTransport{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static transportTypeUSB: ImageCaptureCore.ICDeviceTransport
    static transportTypeMassStorage: ImageCaptureCore.ICDeviceTransport
    static transportTypeExFAT: ImageCaptureCore.ICDeviceTransport
    static transportTypeTCPIP: ImageCaptureCore.ICDeviceTransport
}