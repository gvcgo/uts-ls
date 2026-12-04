import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An object for finding digital cameras and scanners.
 */
export class ICDeviceBrowser extends ObjectiveC.NSObject{
    /**
     * The object that acts as the delegate of the device browser.
     */
    delegate: ImageCaptureCore.ICDeviceBrowserDelegate
    /**
     * A Boolean value indicating whether the device browser is browsing for devices.
     */
    isBrowsing: Swift.Bool
    isSuspended: Swift.Bool
    /**
     * A mask whose set bits indicate the type of devices being browsed after the delegate receives the start message.
     */
    browsedDeviceTypeMask: ImageCaptureCore.ICDeviceTypeMask
    /**
     * All devices found by the browser. 
     */
    devices: ImageCaptureCore.ICDevice[]
    /**
     * Creates an ImageCaptureCore device browser.
     */
    constructor();
    /**
     * Tells the delegate to start looking for devices.
     */
    start(): void;
    /**
     * Tells the delegate to stop looking for devices.
     */
    stop(): void;
    contentsAuthorizationStatus(): ImageCaptureCore.ICAuthorizationStatus;
    /**
     * @paramLabel completion
     */
    requestContentsAuthorization(completion: (param0: (ImageCaptureCore.ICAuthorizationStatus))=> void): void;
    requestContentsAuthorization(): ImageCaptureCore.ICAuthorizationStatus;
    controlAuthorizationStatus(): ImageCaptureCore.ICAuthorizationStatus;
    /**
     * @paramLabel completion
     */
    requestControlAuthorization(completion: (param0: (ImageCaptureCore.ICAuthorizationStatus))=> void): void;
    requestControlAuthorization(): ImageCaptureCore.ICAuthorizationStatus;
    /**
     * @paramLabel completion
     */
    resetContentsAuthorization(completion: (param0: (ImageCaptureCore.ICAuthorizationStatus))=> void): void;
    resetContentsAuthorization(): ImageCaptureCore.ICAuthorizationStatus;
    /**
     * @paramLabel completion
     */
    resetControlAuthorization(completion: (param0: (ImageCaptureCore.ICAuthorizationStatus))=> void): void;
    resetControlAuthorization(): ImageCaptureCore.ICAuthorizationStatus;
}