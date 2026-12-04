import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An abstract object that represents a device.
 */
export class ICDevice extends ObjectiveC.NSObject{
    /**
     * The delegate to receive messages once a session is opened on the device.
     */
    delegate: ImageCaptureCore.ICDeviceDelegate
    /**
     * A combination of the device’s type and its location type.
     */
    type: ImageCaptureCore.ICDeviceType
    /**
     * The capabilities of the device as reported by the device module.
     */
    capabilities: Swift.String[]
    /**
     * The device’s name as reported by the device module, or if no device module is in control of this device, by the device transport.
     */
    name: Swift.String
    /**
     * The device’s type.
     */
    productKind: Swift.String
    /**
     * The device’s icon image.
     */
    icon: CoreGraphics.CGImage
    systemSymbolName: Swift.String
    /**
     * The hardware connection type the device is using.
     */
    transportType: Swift.String
    /**
     * A string representation of the device’s universally unique identifier (UUID).
     */
    uuidString: Swift.String
    /**
     * A Boolean value that indicates whether the device has an open session.
     */
    hasOpenSession: Swift.Bool
    /**
     * A bookkeeping object for client convenience.
     */
    userData: Foundation.NSMutableDictionary
    /**
     * The USB location that the device is occupying.
     */
    usbLocationID: Swift.Int32
    /**
     * The USB Product ID (PID) associated with the device.
     */
    usbProductID: Swift.Int32
    /**
     * The USB Vendor ID (VID) associated with the device.
     */
    usbVendorID: Swift.Int32
    /**
     * Requests to open a session on the device, then executes the completion handler.
     */
    requestOpenSession(): void;
    /**
     * Requests to close an open session on the device, then executes the completion handler.
     */
    requestCloseSession(): void;
    /**
     * Requests to eject the media if permitted by the device, or to disconnect from a remote device, then executes the completion handler.
     */
    requestEject(): void;
    /**
     * Requests to open a session on the device, then executes the completion handler.
     * @paramLabel options
     * @paramLabel completion
     */
    requestOpenSession(options: , completion: (param0: (Error))=> void): void;
    /**
     * Requests to open a session on the device, then executes the completion handler.
     * @paramLabel options
     */
    requestOpenSession(options: ): void;
    /**
     * Requests to close an open session on the device, then executes the completion handler.
     * @paramLabel options
     * @paramLabel completion
     */
    requestCloseSession(options: , completion: (param0: (Error))=> void): void;
    /**
     * Requests to close an open session on the device, then executes the completion handler.
     * @paramLabel options
     */
    requestCloseSession(options: ): void;
    /**
     * Requests to eject the media if permitted by the device, or to disconnect from a remote device, then executes the completion handler.
     * @paramLabel completion
     */
    requestEject(completion: (param0: (Error))=> void): void;
    /**
     * Requests to eject the media if permitted by the device, or to disconnect from a remote device, then executes the completion handler.
     */
    requestEject(): void;
    constructor();
}