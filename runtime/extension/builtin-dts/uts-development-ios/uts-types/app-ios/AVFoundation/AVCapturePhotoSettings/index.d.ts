import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A specification of the features and settings to use for a single photo capture request.
 */
export class AVCapturePhotoSettings extends ObjectiveC.NSObject{
    /**
     * Creates a unique photo settings object, copying all settings values from the specified photo settings object.
     * @paramLabel format
     */
    constructor(format: );
    /**
     * Creates a unique photo settings object, copying all settings values from the specified photo settings object.
     * @paramLabel rawPixelFormatType
     */
    constructor(rawPixelFormatType: Swift.UInt32);
    /**
     * Creates a unique photo settings object, copying all settings values from the specified photo settings object.
     * @paramLabel rawPixelFormatType
     * @paramLabel processedFormat
     */
    constructor(rawPixelFormatType: Swift.UInt32, processedFormat: );
    /**
     * Creates a unique photo settings object, copying all settings values from the specified photo settings object.
     * @paramLabel rawPixelFormatType
     * @paramLabel rawFileType
     * @paramLabel processedFormat
     * @paramLabel processedFileType
     */
    constructor(rawPixelFormatType: Swift.UInt32, rawFileType: AVFoundation.AVFileType, processedFormat: , processedFileType: AVFoundation.AVFileType);
    /**
     * Creates a unique photo settings object, copying all settings values from the specified photo settings object.
     * @paramLabel from
     */
    constructor(from: AVFoundation.AVCapturePhotoSettings);
    /**
     * A unique identifier for this photo settings instance.
     */
    uniqueID: Swift.Int64
    /**
     * A dictionary describing the processed format (for example, JPEG) to deliver captured photos in.
     */
    format: 
    /**
     * The container file format for eventual output of the processed image.
     */
    processedFileType: AVFoundation.AVFileType
    /**
     * An identifier for the Bayer RAW pixel format to deliver captured RAW photos in.
     */
    rawPhotoPixelFormatType: Swift.UInt32
    /**
     * The container file format for eventual output of the RAW image.
     */
    rawFileType: AVFoundation.AVFileType
    /**
     * A setting for whether to fire the flash when capturing photos.
     */
    flashMode: AVFoundation.AVCaptureDevice.FlashMode
    /**
     * A Boolean value that determines whether to use auto red-eye reduction on flash captures.
     */
    isAutoRedEyeReductionEnabled: Swift.Bool
    /**
     * A setting that indicates how to prioritize photo quality against speed of photo delivery.
     */
    photoQualityPrioritization: AVFoundation.AVCapturePhotoOutput.QualityPrioritization
    /**
     * A Boolean value that specifies whether captures use automatic image stabilization.
     */
    isAutoStillImageStabilizationEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether to use automatic virtual-device image fusion.
     */
    isAutoVirtualDeviceFusionEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether captures automatically combine data from a dual camera device.
     */
    isAutoDualCameraFusionEnabled: Swift.Bool
    /**
     * The constituent devices for which the virtual device should deliver photos.
     */
    virtualDeviceConstituentPhotoDeliveryEnabledDevices: AVFoundation.AVCaptureDevice[]
    /**
     * A Boolean value that determines whether a dual camera device delivers images from both cameras.
     */
    isDualCameraDualPhotoDeliveryEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether to capture still images at the highest resolution supported by the active device and format.
     */
    isHighResolutionPhotoEnabled: Swift.Bool
    /**
     * The maximum resolution of the photo to capture.
     */
    maxPhotoDimensions: CoreMedia.CMVideoDimensions
    /**
     * A Boolean value that determines whether the photo output captures depth data along with the photo.
     */
    isDepthDataDeliveryEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether any depth data captured with the photo is included when generating output file data.
     */
    embedsDepthDataInPhoto: Swift.Bool
    /**
     * A Boolean value that determines whether to smooth noise and fill in missing values in depth data output.
     */
    isDepthDataFiltered: Swift.Bool
    /**
     * A Boolean value that determines whether a dual photo capture also delivers camera calibration data.
     */
    isCameraCalibrationDataDeliveryEnabled: Swift.Bool
    /**
     * Specifies whether a portrait effects matte should be captured along with the photo.
     */
    isPortraitEffectsMatteDeliveryEnabled: Swift.Bool
    /**
     * Specifies whether the portrait effects matte captured with ths photo should be written to the photo's file structure.
     */
    embedsPortraitEffectsMatteInPhoto: Swift.Bool
    /**
     * An array of semantic segmentation matte types that the photo render pipeline can deliver.
     */
    enabledSemanticSegmentationMatteTypes: AVFoundation.AVSemanticSegmentationMatte.MatteType[]
    /**
     * A Boolean value that specifies whether to write the enabled semantic segmentation matte types captured with this photo to the photo’s file structure.
     */
    embedsSemanticSegmentationMattesInPhoto: Swift.Bool
    /**
     * A dictionary of metadata keys and values to embed in photo file output.
     */
    metadata: 
    /**
     * A URL at which to write Live Photo movie output.
     */
    livePhotoMovieFileURL: Foundation.URL
    /**
     * The video codec to use for encoding the movie portion of Live Photo output.
     */
    livePhotoVideoCodecType: AVFoundation.AVVideoCodecType
    /**
     * A dictionary containing metadata to be included in the Live Photo movie file.
     */
    livePhotoMovieMetadata: 
    /**
     * A dictionary describing the format for delivery of preview-sized images alongside the main photo.
     */
    previewPhotoFormat: 
    /**
     * An array of video codec types compatible with the photo settings for embedding thumbnail images in photo file output.
     */
    availableEmbeddedThumbnailPhotoCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * A dictionary describing the format for delivery of thumbnail images embedded in photo file output.
     */
    embeddedThumbnailPhotoFormat: 
    /**
     * An array of video codec types compatible with the photo settings for embedding raw thumbnail images in photo file output.
     */
    availableRawEmbeddedThumbnailPhotoCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * A dictionary describing the format for delivery of raw thumbnail images embedded in photo file output.
     */
    rawEmbeddedThumbnailPhotoFormat: 
    /**
     * A Boolean value that specifies whether the photo output, at its discretion, uses content-aware distortion correction on this photo request.
     */
    isAutoContentAwareDistortionCorrectionEnabled: Swift.Bool
    /**
     * Creates a unique photo settings object, copying all settings values from the specified photo settings object.
     */
    constructor();
    /**
     * An array of available 
s available to specify a preview photo format.
     */
    availablePreviewPhotoPixelFormatTypes: Swift.UInt32[]
}