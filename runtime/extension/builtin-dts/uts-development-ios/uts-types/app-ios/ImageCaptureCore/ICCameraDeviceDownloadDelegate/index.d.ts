import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Methods for managing camera file downloads.
 */
export interface ICCameraDeviceDownloadDelegate<ICCameraDeviceDownloadDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the requested download has completed.
     * @paramLabel _
     * @paramLabel error
     * @paramLabel options
     * @paramLabel contextInfo
     */
    didDownloadFile<ICCameraDeviceDownloadDelegate>(param1: ImageCaptureCore.ICCameraFile, error: Error, options: , contextInfo: Swift.UnsafeMutableRawPointer): void;
    /**
     * Updates the delegate about the status of the download.
     * @paramLabel for
     * @paramLabel downloadedBytes
     * @paramLabel maxBytes
     */
    didReceiveDownloadProgress<ICCameraDeviceDownloadDelegate>(_for: ImageCaptureCore.ICCameraFile, downloadedBytes: Swift.Int64, maxBytes: Swift.Int64): void;
}