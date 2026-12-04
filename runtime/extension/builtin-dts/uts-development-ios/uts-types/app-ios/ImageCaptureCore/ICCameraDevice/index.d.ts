import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Swift from 'Swift';

/**
 * An object that represents a camera.
 */
export class ICCameraDevice extends ImageCaptureCore.ICDevice{
    /**
     * The percentage of the camera’s content that has been catalogued.
     */
    contentCatalogPercentCompleted: Swift.Int
    /**
     * All image, movie, and audio files stored on the camera, in an order that reflects the camera’s storage folder structure.
     */
    contents: ImageCaptureCore.ICCameraItem[]
    /**
     * All image, movie and audio files stored on the camera, without regard to the camera’s storage folder structure.
     */
    mediaFiles: ImageCaptureCore.ICCameraItem[]
    /**
     * A Boolean value indicating whether the device can be ‘soft’ removed or disconnected.
     */
    isEjectable: Swift.Bool
    /**
     * A Boolean value indicating whether the device is locked, preventing deletion of any asset.
     */
    isLocked: Swift.Bool
    /**
     * A Boolean value indicating whether the device is an Apple device, passcode-locked, and connected to an untrusted host.
     */
    isAccessRestrictedAppleDevice: Swift.Bool
    /**
     * A Boolean value indicating whether the iCloud Photo Library is enabled on the device.
     */
    iCloudPhotosEnabled: Swift.Bool
    mediaPresentation: ImageCaptureCore.ICMediaPresentation
    /**
     * Returns an array of files of the selected type on the camera.
     * @paramLabel ofType
     */
    files(ofType: Swift.String): Swift.String[];
    /**
     * Asynchronously reads data of a specified length from a specified offset.
     * @paramLabel from
     * @paramLabel atOffset
     * @paramLabel length
     * @paramLabel readDelegate
     * @paramLabel didReadDataSelector
     * @paramLabel contextInfo
     */
    requestReadData(from: ImageCaptureCore.ICCameraFile, atOffset: Swift.Int64, length: Swift.Int64, readDelegate: any, didReadDataSelector: ObjectiveC.Selector, contextInfo: Swift.UnsafeMutableRawPointer): void;
    /**
     * Downloads a file from the camera.
     * @paramLabel _
     * @paramLabel options
     * @paramLabel downloadDelegate
     * @paramLabel didDownloadSelector
     * @paramLabel contextInfo
     */
    requestDownloadFile(param1: ImageCaptureCore.ICCameraFile, options: , downloadDelegate: ImageCaptureCore.ICCameraDeviceDownloadDelegate, didDownloadSelector: ObjectiveC.Selector, contextInfo: Swift.UnsafeMutableRawPointer): void;
    /**
     * Deletes files from the camera, with the ability to catch failures and execute a completion block.
     * @paramLabel _
     */
    requestDeleteFiles(param1: ImageCaptureCore.ICCameraItem[]): void;
    /**
     * Deletes files from the camera, with the ability to catch failures and execute a completion block.
     * @paramLabel _
     * @paramLabel deleteFailed
     * @paramLabel completion
     */
    requestDeleteFiles(param1: ImageCaptureCore.ICCameraItem[], deleteFailed: (param0: ())=> void, completion: (param0: [, Error])=> void): Foundation.Progress;
    /**
     * The time offset, in seconds, between the camera’s clock and the computer’s clock.
     */
    timeOffset: Swift.Double
    /**
     * A Boolean value that indicates whether the battery charge level is available.
     */
    batteryLevelAvailable: Swift.Bool
    /**
     * The battery charge level.
     */
    batteryLevel: Swift.Int
    /**
     * A Boolean value indicating whether tethered capture is enabled on the camera.
     */
    tetheredCaptureEnabled: Swift.Bool
    /**
     * A closure for handling PTP event packets.
     */
    ptpEventHandler: (param0: (Foundation.Data))=> void
    /**
     * Sends a Picture Transfer Protocol (PTP) command to a camera asynchronously.
     * @paramLabel _
     * @paramLabel outData
     * @paramLabel sendCommandDelegate
     * @paramLabel didSendCommand
     * @paramLabel contextInfo
     */
    requestSendPTPCommand(param1: Foundation.Data, outData: Foundation.Data, sendCommandDelegate: any, didSendCommand: ObjectiveC.Selector, contextInfo: Swift.UnsafeMutableRawPointer): void;
    /**
     * Sends a Picture Transfer Protocol (PTP) command to a camera asynchronously.
     * @paramLabel _
     * @paramLabel outData
     * @paramLabel completion
     */
    requestSendPTPCommand(param1: Foundation.Data, outData: Foundation.Data, completion: (param0: [Foundation.Data, Foundation.Data, Error])=> void): void;
    /**
     * Sends a Picture Transfer Protocol (PTP) command to a camera asynchronously.
     * @paramLabel _
     * @paramLabel outData
     */
    requestSendPTPCommand(param1: Foundation.Data, outData: Foundation.Data): [Foundation.Data, Foundation.Data];
    constructor();
}