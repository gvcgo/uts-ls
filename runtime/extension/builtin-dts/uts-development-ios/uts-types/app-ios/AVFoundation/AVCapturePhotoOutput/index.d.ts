export * from "./QualityPrioritization"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output for still image, Live Photos, and other photography workflows.
 */
export class AVCapturePhotoOutput extends AVFoundation.AVCaptureOutput{
    /**
     * Initializes a new photo capture output object.
     */
    constructor();
    /**
     * Initiates a photo capture using the specified settings.
     * @paramLabel with
     * @paramLabel delegate
     */
    capturePhoto(_with: AVFoundation.AVCapturePhotoSettings, delegate: AVFoundation.AVCapturePhotoCaptureDelegate): void;
    /**
     * An array of photo settings for which the photo output has prepared capture resources.
     */
    preparedPhotoSettingsArray: AVFoundation.AVCapturePhotoSettings[]
    /**
     * Tells the photo capture output to prepare resources for future capture requests with the specified settings.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setPreparedPhotoSettingsArray(param1: AVFoundation.AVCapturePhotoSettings[], completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Tells the photo capture output to prepare resources for future capture requests with the specified settings.
     * @paramLabel _
     */
    setPreparedPhotoSettingsArray(param1: AVFoundation.AVCapturePhotoSettings[]): void;
    /**
     * The compression codecs this capture output currently supports for photo capture.
     */
    availablePhotoCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * A Boolean value that indicates whether the current device and configuration supports Apple ProRAW pixel formats.
     */
    isAppleProRAWSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether you’ve configured the photo output to deliver Apple ProRAW formats.
     */
    isAppleProRAWEnabled: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the pixel format is a Bayer RAW format.
     * @paramLabel _
     */
    static isBayerRAWPixelFormat(param1: Swift.UInt32): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the pixel format is an Apple ProRAW format.
     * @paramLabel _
     */
    static isAppleProRAWPixelFormat(param1: Swift.UInt32): Swift.Bool;
    /**
     * The list of file types currently supported for photo capture and output.
     */
    availablePhotoFileTypes: AVFoundation.AVFileType[]
    /**
     * The list of file types currently supported for RAW format capture and output.
     */
    availableRawPhotoFileTypes: AVFoundation.AVFileType[]
    /**
     * Returns the list of photo codecs (such as JPEG or HEVC) supported for photo data in the specified file type.
     * @paramLabel for
     */
    supportedPhotoCodecTypes(_for: AVFoundation.AVFileType): AVFoundation.AVVideoCodecType[];
    /**
     * The highest quality the photo output should prepare to deliver on a capture-by-capture basis.
     */
    maxPhotoQualityPrioritization: AVFoundation.AVCapturePhotoOutput.QualityPrioritization
    /**
     * A Boolean value indicating whether the capture output currently supports automatic stabilization for still image capture.
     */
    isStillImageStabilizationSupported: Swift.Bool
    /**
     * A Boolean value indicating whether the scene currently being previewed by the camera warrants image stabilization.
     */
    isStillImageStabilizationScene: Swift.Bool
    /**
     * A Boolean value that indicates whether the device supports virtual device image fusion.
     */
    isVirtualDeviceFusionSupported: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output currently supports automatically combining image data on a dual camera device.
     */
    isDualCameraFusionSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the photo output configuration supports delivery of photos from constituent cameras of a virtual device.
     */
    isVirtualDeviceConstituentPhotoDeliverySupported: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output currently supports simultaneous photo capture with both cameras on a dual-camera device.
     */
    isDualCameraDualPhotoDeliverySupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the photo output delivers photos from constituent cameras of a virtual device.
     */
    isVirtualDeviceConstituentPhotoDeliveryEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether to configure the capture pipeline for simultaneous photo capture with both cameras on a dual-camera device.
     */
    isDualCameraDualPhotoDeliveryEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output currently supports delivery of camera calibration data.
     */
    isCameraCalibrationDataDeliverySupported: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output supports automatic red-eye reduction.
     */
    isAutoRedEyeReductionSupported: Swift.Bool
    /**
     * A Boolean value indicating whether the scene currently being previewed by the camera warrants use of the flash.
     */
    isFlashScene: Swift.Bool
    /**
     * A photo settings object that controls how the photo output detects and handles automatic flash and stabilization modes.
     */
    photoSettingsForSceneMonitoring: AVFoundation.AVCapturePhotoSettings
    /**
     * A Boolean value that specifies whether to configure the capture pipeline for high resolution still image capture.
     */
    isHighResolutionCaptureEnabled: Swift.Bool
    /**
     * The maximum resolution of the requested photo.
     */
    maxPhotoDimensions: CoreMedia.CMVideoDimensions
    /**
     * The maximum number of images that the photo capture output can support in a single bracketed capture.
     */
    maxBracketedCapturePhotoCount: Swift.Int
    /**
     * A Boolean value indicating whether the capture output currently supports lens stabilization during bracketed image capture.
     */
    isLensStabilizationDuringBracketedCaptureSupported: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output currently supports Live Photo capture.
     */
    isLivePhotoCaptureSupported: Swift.Bool
    /**
     * A Boolean value that specifies whether to configure the capture pipeline for Live Photo capture.
     */
    isLivePhotoCaptureEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether to suspend, but not disable, Live Photo capture.
     */
    isLivePhotoCaptureSuspended: Swift.Bool
    preservesLivePhotoCaptureSuspendedOnSessionStop: Swift.Bool
    /**
     * A Boolean value that specifies whether to automatically trim Live Photo movie captures to avoid excessive movement.
     */
    isLivePhotoAutoTrimmingEnabled: Swift.Bool
    /**
     * The list of video codecs currently available for capturing Live Photos with the photo output.
     */
    availableLivePhotoVideoCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * Returns data in JPEG format corresponding to the captured photo in the specified sample buffer.
     * @paramLabel forJPEGSampleBuffer
     * @paramLabel previewPhotoSampleBuffer
     */
    static jpegPhotoDataRepresentation(forJPEGSampleBuffer: CoreMedia.CMSampleBuffer, previewPhotoSampleBuffer: CoreMedia.CMSampleBuffer): Foundation.Data;
    /**
     * Returns data in digital negative (DNG) format corresponding to the captured RAW photo in the specified sample buffer.
     * @paramLabel forRawSampleBuffer
     * @paramLabel previewPhotoSampleBuffer
     */
    static dngPhotoDataRepresentation(forRawSampleBuffer: CoreMedia.CMSampleBuffer, previewPhotoSampleBuffer: CoreMedia.CMSampleBuffer): Foundation.Data;
    /**
     * A Boolean value that indicates whether the session’s current configuration supports content-aware distortion correction.
     */
    isContentAwareDistortionCorrectionSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the photo render pipeline can perform content-aware distortion correction.
     */
    isContentAwareDistortionCorrectionEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output currently supports depth data capture.
     */
    isDepthDataDeliverySupported: Swift.Bool
    /**
     * A Boolean value that specifies whether to configure the capture pipeline for depth data capture.
     */
    isDepthDataDeliveryEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output currently supports delivery of a portrait effects matte.
     */
    isPortraitEffectsMatteDeliverySupported: Swift.Bool
    /**
     * A Boolean value indicating whether the capture output generates a portrait effects matte.
     */
    isPortraitEffectsMatteDeliveryEnabled: Swift.Bool
    /**
     * An array of semantic segmentation matte types that may be captured and delivered along with the primary photo.
     */
    availableSemanticSegmentationMatteTypes: AVFoundation.AVSemanticSegmentationMatte.MatteType[]
    /**
     * The semantic segmentation matte types that the photo render pipeline delivers.
     */
    enabledSemanticSegmentationMatteTypes: AVFoundation.AVSemanticSegmentationMatte.MatteType[]
    /**
     * A Swift array of flash settings this capture output currently supports.
     */
    supportedFlashModes: AVFoundation.AVCaptureDevice.FlashMode[]
    /**
     * The pixel formats the capture output supports for photo capture.
     */
    availablePhotoPixelFormatTypes: Swift.UInt32[]
    /**
     * The pixel formats the capture output supports for RAW photo capture.
     */
    availableRawPhotoPixelFormatTypes: Swift.UInt32[]
    /**
     * Returns the list of uncompressed pixel formats supported for photo data in the specified file type.
     * @paramLabel for
     */
    supportedPhotoPixelFormatTypes(_for: AVFoundation.AVFileType): Swift.UInt32[];
    /**
     * Returns the list of Bayer RAW pixel formats supported for photo data in the specified file type.
     * @paramLabel for
     */
    supportedRawPhotoPixelFormatTypes(_for: AVFoundation.AVFileType): Swift.UInt32[];
}