import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Methods for detecting cameras, getting metadata and thumbnails, handling access and capability changes, and performing other actions on connected cameras.
 */
export interface ICCameraDeviceDelegate<ICCameraDeviceDelegate> extends ICDeviceDelegate, NSObjectProtocol{
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didAdd
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didAdd: ImageCaptureCore.ICCameraItem[]): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didRemove
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didRemove: ImageCaptureCore.ICCameraItem[]): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didReceiveThumbnail
     * @paramLabel for
     * @paramLabel error
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didReceiveThumbnail: CoreGraphics.CGImage, _for: ImageCaptureCore.ICCameraItem, error: Error): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didReceiveMetadata
     * @paramLabel for
     * @paramLabel error
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didReceiveMetadata: , _for: ImageCaptureCore.ICCameraItem, error: Error): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didRenameItems
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didRenameItems: ImageCaptureCore.ICCameraItem[]): void;
    /**
     * Tells the client when a capability of a camera changes.
     * @paramLabel _
     */
    cameraDeviceDidChangeCapability<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didReceivePTPEvent
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didReceivePTPEvent: Foundation.Data): void;
    /**
     * Tells the client that the camera device is done enumerating its content and is ready to receive requests.
     * @paramLabel withCompleteContentCatalog
     */
    deviceDidBecomeReady<ICCameraDeviceDelegate>(withCompleteContentCatalog: ImageCaptureCore.ICCameraDevice): void;
    /**
     * Tells the client when an Apple device has been unlocked, paired to the host, and media is available.
     * @paramLabel _
     */
    cameraDeviceDidRemoveAccessRestriction<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICDevice): void;
    /**
     * Tells the client when an Apple device has been locked, and media is unavailable until the restriction has been removed.
     * @paramLabel _
     */
    cameraDeviceDidEnableAccessRestriction<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICDevice): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel shouldGetThumbnailOf
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, shouldGetThumbnailOf: ImageCaptureCore.ICCameraItem): Swift.Bool;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel shouldGetMetadataOf
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, shouldGetMetadataOf: ImageCaptureCore.ICCameraItem): Swift.Bool;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didCompleteDeleteFilesWithError
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didCompleteDeleteFilesWithError: Error): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didAdd
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didAdd: ImageCaptureCore.ICCameraItem): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didRemove
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didRemove: ImageCaptureCore.ICCameraItem): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didReceiveThumbnailFor
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didReceiveThumbnailFor: ImageCaptureCore.ICCameraItem): void;
    /**
     * Tells the client about a PTP event.
     * @paramLabel _
     * @paramLabel didReceiveMetadataFor
     */
    cameraDevice<ICCameraDeviceDelegate>(param1: ImageCaptureCore.ICCameraDevice, didReceiveMetadataFor: ImageCaptureCore.ICCameraItem): void;
}