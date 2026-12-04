import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An option for downloading a file from the camera.
 */
export class ICDownloadOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A writable directory where the downloaded files should be saved.
     */
    static downloadsDirectoryURL: ImageCaptureCore.ICDownloadOption
    /**
     * The name to be used for the downloaded file.
     */
    static saveAsFilename: ImageCaptureCore.ICDownloadOption
    /**
     * The actual name of the saved file. 
     */
    static savedFilename: ImageCaptureCore.ICDownloadOption
    /**
     * An array of files associated with the file being downloaded.
     */
    static savedAncillaryFiles: ImageCaptureCore.ICDownloadOption
    /**
     * A Boolean value indicating whether the downloaded file should overwrite an existing file with the same name and extension.
     */
    static overwrite: ImageCaptureCore.ICDownloadOption
    /**
     * A Boolean value indicating whether to delete the file from the device after a successful download.
     */
    static deleteAfterSuccessfulDownload: ImageCaptureCore.ICDownloadOption
    /**
     * A Boolean value indicating whether to download all sidecar files along with the media file.
     */
    static sidecarFiles: ImageCaptureCore.ICDownloadOption
    static truncateAfterSuccessfulDownload: ImageCaptureCore.ICDownloadOption
}