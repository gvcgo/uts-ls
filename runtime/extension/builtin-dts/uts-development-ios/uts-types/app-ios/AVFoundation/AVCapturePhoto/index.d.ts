import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';
import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A container for image data from a photo capture output.
 */
export class AVCapturePhoto extends ObjectiveC.NSObject{
    /**
     * The time at which the image was captured.
     */
    timestamp: CoreMedia.CMTime
    /**
     * A Boolean value indicating whether this photo object contains RAW format data.
     */
    isRawPhoto: Swift.Bool
    /**
     * The uncompressed or RAW image sample buffer for the photo, if requested.
     */
    pixelBuffer: CoreVideo.CVBuffer
    /**
     * The pixel data for a preview-sized version of the photo, if requested.
     */
    previewPixelBuffer: CoreVideo.CVBuffer
    /**
     * A dictionary describing the data format for a preview-sized image accompanying the captured photo.
     */
    embeddedThumbnailPhotoFormat: 
    /**
     * Depth or disparity map data captured with the photo.
     */
    depthData: AVFoundation.AVDepthData
    /**
     * The portrait effects matte captured with the photo.
     */
    portraitEffectsMatte: AVFoundation.AVPortraitEffectsMatte
    /**
     * Retrieves the semantic segmentation matte associated with this photo.
     * @paramLabel for
     */
    semanticSegmentationMatte(_for: AVFoundation.AVSemanticSegmentationMatte.MatteType): AVFoundation.AVSemanticSegmentationMatte;
    /**
     * A dictionary of metadata describing the captured image.
     */
    metadata: 
    /**
     * Calibration information for the camera device that captured the photo.
     */
    cameraCalibrationData: AVFoundation.AVCameraCalibrationData
    /**
     * The settings object that was used to request this photo capture. 
     */
    resolvedSettings: AVFoundation.AVCaptureResolvedPhotoSettings
    /**
     * The 1-based index of this photo capture relative to other results from the same capture request. 
     */
    photoCount: Swift.Int
    /**
     * The type of device that captured the photo.
     */
    sourceDeviceType: AVFoundation.AVCaptureDevice.DeviceType
    /**
     * Generates and returns a flat data representation of the photo using the specified replacements for some or all of its attachments.
     */
    fileDataRepresentation(): Foundation.Data;
    /**
     * Generates and returns a flat data representation of the photo using the specified replacements for some or all of its attachments.
     * @paramLabel with
     */
    fileDataRepresentation(_with: AVFoundation.AVCapturePhotoFileDataRepresentationCustomizer): Foundation.Data;
    /**
     * Generates and returns a flat data representation of the photo using the specified replacements for some or all of its attachments.
     * @paramLabel withReplacementMetadata
     * @paramLabel replacementEmbeddedThumbnailPhotoFormat
     * @paramLabel replacementEmbeddedThumbnailPixelBuffer
     * @paramLabel replacementDepthData
     */
    fileDataRepresentation(withReplacementMetadata: , replacementEmbeddedThumbnailPhotoFormat: , replacementEmbeddedThumbnailPixelBuffer: CoreVideo.CVBuffer, replacementDepthData: AVFoundation.AVDepthData): Foundation.Data;
    /**
     * Extracts and returns the captured photo's primary image as a Core Graphics image object.
     */
    cgImageRepresentation(): CoreGraphics.CGImage;
    /**
     * Extracts and returns the captured photo's preview image as a Core Graphics image object.
     */
    previewCGImageRepresentation(): CoreGraphics.CGImage;
    /**
     * The variations available for bracketed capture settings for this photo. 
     */
    bracketSettings: AVFoundation.AVCaptureBracketedStillImageSettings
    /**
     * The 1-based index of this photo in a bracketed capture sequence.
     */
    sequenceCount: Swift.Int
    /**
     * Information about the use of lens stabilization during bracketed photo capture.
     */
    lensStabilizationStatus: AVFoundation.AVCaptureDevice.LensStabilizationStatus
}