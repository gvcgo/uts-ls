import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * A description of the features and settings in use for an in-progress or complete photo capture request.
 */
export class AVCaptureResolvedPhotoSettings extends ObjectiveC.NSObject{
    /**
     * The unique identifier for the photo capture this settings object corresponds to.
     */
    uniqueID: Swift.Int64
    /**
     * The size, in pixels, of the photo image (in a processed format, such as JPEG) that the capture delivers.
     */
    photoDimensions: CoreMedia.CMVideoDimensions
    /**
     * The size, in pixels, of the RAW-format photo image that the capture delivers.
     */
    rawPhotoDimensions: CoreMedia.CMVideoDimensions
    /**
     * The size, in pixels, of the preview image that the system delivers with the capture.
     */
    previewDimensions: CoreMedia.CMVideoDimensions
    /**
     * The size, in pixels, of the thumbnail image that the capture delivers.
     */
    embeddedThumbnailDimensions: CoreMedia.CMVideoDimensions
    /**
     * The size, in pixels, of the RAW-format embedded thumbnail image that the capture delivers.
     */
    rawEmbeddedThumbnailDimensions: CoreMedia.CMVideoDimensions
    /**
     * The size, in pixels, of the portrait effects matte that the capture delivers.
     */
    portraitEffectsMatteDimensions: CoreMedia.CMVideoDimensions
    /**
     * Retrieves the resolved dimensions of the semantic segmentation mattes that the photo output delivers.
     * @paramLabel ofType
     */
    dimensionsForSemanticSegmentationMatte(ofType: AVFoundation.AVSemanticSegmentationMatte.MatteType): CoreMedia.CMVideoDimensions;
    /**
     * The size, in pixels, of the Live Photo movie content that the capture delivers.
     */
    livePhotoMovieDimensions: CoreMedia.CMVideoDimensions
    /**
     * A Boolean value indicating whether the camera flash fires for this capture.
     */
    isFlashEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the camera automatically reduces red-eye when capturing photos.
     */
    isRedEyeReductionEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether this capture uses image stabilization.
     */
    isStillImageStabilizationEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether the system automatically uses virtual device image fusion.
     */
    isVirtualDeviceFusionEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether this capture combines image data from a dual camera.
     */
    isDualCameraFusionEnabled: Swift.Bool
    /**
     * The number of photo capture results in the capture request.
     */
    expectedPhotoCount: Swift.Int
    /**
     * The time range in which to expect the system to deliver the photo to the delegate.
     */
    photoProcessingTimeRange: CoreMedia.CMTimeRange
    /**
     * A Boolean value that indicates whether the system applies content-aware distortion correction when capturing the photo.
     */
    isContentAwareDistortionCorrectionEnabled: Swift.Bool
}