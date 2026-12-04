import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Methods for responding to device events and changes.
 */
export interface ICDeviceDelegate<ICDeviceDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the ejection is complete.
     * @paramLabel _
     * @paramLabel didCloseSessionWithError
     */
    device<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice, didCloseSessionWithError: Error): void;
    /**
     * Tells the delegate that a device has been removed.
     * @paramLabel _
     */
    didRemove<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice): void;
    /**
     * Tells the delegate when the ejection is complete.
     * @paramLabel _
     * @paramLabel didOpenSessionWithError
     */
    device<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice, didOpenSessionWithError: Error): void;
    /**
     * Tells the delegate when the device is ready to receive requests.
     * @paramLabel _
     */
    deviceDidBecomeReady<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice): void;
    /**
     * Tells the delegate when the ejection is complete.
     * @paramLabel _
     * @paramLabel didReceiveStatusInformation
     */
    device<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice, didReceiveStatusInformation: ): void;
    /**
     * Tells the delegate when the ejection is complete.
     * @paramLabel _
     * @paramLabel didEncounterError
     */
    device<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice, didEncounterError: Error): void;
    /**
     * Tells the delegate when the ejection is complete.
     * @paramLabel _
     * @paramLabel didEjectWithError
     */
    device<ICDeviceDelegate>(param1: ImageCaptureCore.ICDevice, didEjectWithError: Error): void;
}