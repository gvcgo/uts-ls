import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Swift from 'Swift';

/**
 * An object that represents a file on a camera.
 */
export class ICCameraFile extends ImageCaptureCore.ICCameraItem{
    /**
     * The width of an image or movie frame.
     */
    width: Swift.Int
    /**
     * The height of an image or movie frame.
     */
    height: Swift.Int
    /**
     * The original name of the file on disk.
     */
    originalFilename: Swift.String
    /**
     * The created name of the file.
     */
    createdFilename: Swift.String
    /**
     * The size of the file, in bytes.
     */
    fileSize: Swift.Int64
    /**
     * The orientation to use when downloading the image.
     */
    orientation: ImageCaptureCore.ICEXIFOrientationType
    /**
     * The duration, in seconds, of an audio or video file.
     */
    duration: Swift.Double
    /**
     * A Boolean value that indicates whether the file is a slow motion or high-frame-rate video file.
     */
    highFramerate: Swift.Bool
    /**
     * A Boolean value that indicates whether the file is a time-lapse video file.
     */
    timeLapse: Swift.Bool
    /**
     * A Boolean value that indicates whether a file is autopicked by Photos to represent the burst.
     */
    firstPicked: Swift.Bool
    /**
     * The originating asset ID of an 
 or 
 file.
     */
    originatingAssetID: Swift.String
    /**
     * The group 
 of the file.
     */
    groupUUID: Swift.String
    /**
     * The GPS String of the file in standard format.
     */
    gpsString: Swift.String
    /**
     * A related UUID correlating several images from an Apple device.
     */
    relatedUUID: Swift.String
    /**
     * The burst UUID of the file if it is in a burst.
     */
    burstUUID: Swift.String
    /**
     * A Boolean value that indicates this file is the burst favorite in a burst.
     */
    burstFavorite: Swift.Bool
    /**
     * A Boolean value that indicates whether this file is user picked in a burst.
     */
    burstPicked: Swift.Bool
    /**
     * An array of two camera files associated with this file.
     */
    sidecarFiles: ImageCaptureCore.ICCameraItem[]
    /**
     * A sidecar file containing the logical 
 compliment of a 
 or other two-format image.
     */
    pairedRawImage: ImageCaptureCore.ICCameraFile
    /**
     * The creation date of the file.
     */
    fileCreationDate: Foundation.Date
    /**
     * The modification date of the file.
     */
    fileModificationDate: Foundation.Date
    /**
     * The 
 creation date of the file.
     */
    exifCreationDate: Foundation.Date
    /**
     * The 
 modification date of the file.
     */
    exifModificationDate: Foundation.Date
    /**
     * Requests a thumbnail and executes the completion block in place of the delegate.
     * @paramLabel options
     * @paramLabel completion
     */
    requestThumbnailData(options: , completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Requests a thumbnail and executes the completion block in place of the delegate.
     * @paramLabel options
     */
    requestThumbnailData(options: ): Foundation.Data;
    /**
     * Requests metadata and executes the completion block in place of the delegate.
     * @paramLabel options
     * @paramLabel completion
     */
    requestMetadataDictionary(options: , completion: (param0: [, Error])=> void): void;
    /**
     * Requests metadata and executes the completion block in place of the delegate.
     * @paramLabel options
     */
    requestMetadataDictionary(options: ): ;
    /**
     * Requests a download and executes the completion block in place of the delegate.
     * @paramLabel options
     * @paramLabel completion
     */
    requestDownload(options: , completion: (param0: [Swift.String, Error])=> void): Foundation.Progress;
    /**
     * Requests to asynchronously read data of a specified length from a specified offset, then executes the completion block.
     * @paramLabel atOffset
     * @paramLabel length
     * @paramLabel completion
     */
    requestReadData(atOffset: Swift.Int64, length: Swift.Int64, completion: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Requests to asynchronously read data of a specified length from a specified offset, then executes the completion block.
     * @paramLabel atOffset
     * @paramLabel length
     */
    requestReadData(atOffset: Swift.Int64, length: Swift.Int64): Foundation.Data;
    constructor();
}