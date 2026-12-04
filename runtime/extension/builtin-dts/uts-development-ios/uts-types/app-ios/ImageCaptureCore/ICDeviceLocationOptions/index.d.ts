import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Options for the location of the image capture device.
 */
export class ICDeviceLocationOptions{
    /**
     * Creates ImageCaptureCore location options.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A device that's directly attached to the Mac through its USB port.
     */
    static descriptionUSB: ImageCaptureCore.ICDeviceLocationOptions
    /**
     * A device that's directly attached to the Mac through its FireWire port.
     */
    static descriptionFireWire: ImageCaptureCore.ICDeviceLocationOptions
    /**
     * A paired Bluetooth device.
     */
    static descriptionBluetooth: ImageCaptureCore.ICDeviceLocationOptions
    /**
     * A mass storage device.
     */
    static descriptionMassStorage: ImageCaptureCore.ICDeviceLocationOptions
}