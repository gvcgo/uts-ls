import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Methods for managing the addition and removal of devices and responding to device changes.
 */
export interface ICDeviceBrowserDelegate<ICDeviceBrowserDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the name of a device changes.
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel moreComing
     */
    deviceBrowser<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser, didAdd: ImageCaptureCore.ICDevice, moreComing: Swift.Bool): void;
    /**
     * Tells the delegate when the name of a device changes.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel moreGoing
     */
    deviceBrowser<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser, didRemove: ImageCaptureCore.ICDevice, moreGoing: Swift.Bool): void;
    /**
     * Tells the delegate when the name of a device changes.
     * @paramLabel _
     * @paramLabel deviceDidChangeName
     */
    deviceBrowser<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser, deviceDidChangeName: ImageCaptureCore.ICDevice): void;
    /**
     * Tells the delegate when the name of a device changes.
     * @paramLabel _
     * @paramLabel deviceDidChangeSharingState
     */
    deviceBrowser<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser, deviceDidChangeSharingState: ImageCaptureCore.ICDevice): void;
    /**
     * @paramLabel _
     */
    deviceBrowserWillSuspendOperations<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser): void;
    /**
     * @paramLabel _
     */
    deviceBrowserDidSuspendOperations<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser): void;
    /**
     * @paramLabel _
     */
    deviceBrowserDidCancelSuspendOperations<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser): void;
    /**
     * @paramLabel _
     */
    deviceBrowserDidResumeOperations<ICDeviceBrowserDelegate>(param1: ImageCaptureCore.ICDeviceBrowser): void;
}