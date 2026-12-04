export * from "./AutoFocusSystem"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * A class that defines media formats and capture settings that capture devices support.
     */
    export class Format extends ObjectiveC.NSObject{
        /**
         * A constant describing the media type of an 
 active or supported format.
         */
        mediaType: AVFoundation.AVMediaType
        /**
         * An object describing the capture format.
         */
        formatDescription: CoreMedia.CMFormatDescription
        /**
         * A list of frame rate ranges that a format supports.
         */
        videoSupportedFrameRateRanges: AVFoundation.AVFrameRateRange[]
        /**
         * Indicates the format’s horizontal field of view in degrees.
         */
        videoFieldOfView: Swift.Float
        /**
         * A Boolean value that indicates whether the format produces video data in a binned format.
         */
        isVideoBinned: Swift.Bool
        /**
         * A Boolean value that indicates whether the format supports a given video stabilization mode.
         * @paramLabel _
         */
        isVideoStabilizationModeSupported(param1: AVFoundation.AVCaptureVideoStabilizationMode): Swift.Bool;
        /**
         * A Boolean value that indicates whether the format supports video stabilization.
         */
        isVideoStabilizationSupported: Swift.Bool
        /**
         * A maximum zoom factor the format allows.
         */
        videoMaxZoomFactor: CoreGraphics.CGFloat
        /**
         * A threshold at which the system upscales pixel data.
         */
        videoZoomFactorUpscaleThreshold: CoreGraphics.CGFloat
        /**
         * A time value that indicates the minimum supported exposure duration.
         */
        minExposureDuration: CoreMedia.CMTime
        /**
         * A time value that indicates the maximum supported exposure duration.
         */
        maxExposureDuration: CoreMedia.CMTime
        /**
         * A floating-point number that indicates the minimum supported exposure ISO value.
         */
        minISO: Swift.Float
        /**
         * A floating-point number that indicates the maximum supported exposure ISO value.
         */
        maxISO: Swift.Float
        /**
         * A Boolean value that indicates whether the format supports global tone mapping.
         */
        isGlobalToneMappingSupported: Swift.Bool
        /**
         * A Boolean value that indicates whether the format supports high dynamic range streaming.
         */
        isVideoHDRSupported: Swift.Bool
        /**
         * The highest resolution still image the system can produce for this format.
         */
        highResolutionStillImageDimensions: CoreMedia.CMVideoDimensions
        /**
         * A Boolean value that indicates whether this format supports high-quality capture with the current quality prioritization setting.
         */
        isHighPhotoQualitySupported: Swift.Bool
        /**
         * A Boolean value that indicates whether this format supports the highest photo quality that the platform delivers.
         */
        isHighestPhotoQualitySupported: Swift.Bool
        /**
         * The auto focus system the format uses.
         */
        autoFocusSystem: AVFoundation.AVCaptureDevice.Format.AutoFocusSystem
        /**
         * A minimum zoom factor the device supports when configured for depth data delivery.
         */
        videoMinZoomFactorForDepthDataDelivery: CoreGraphics.CGFloat
        /**
         * A maximum zoom factor the device supports when configured for depth data delivery.
         */
        videoMaxZoomFactorForDepthDataDelivery: CoreGraphics.CGFloat
        /**
         * The list of data formats compatible with this video format.
         */
        supportedDepthDataFormats: AVFoundation.AVCaptureDevice.Format[]
        /**
         * The list of capture output subclasses not allowed for capture with this format, if any.
         */
        unsupportedCaptureOutputClasses: Swift.AnyObject.Type[]
        /**
         * A Boolean indicating whether the device supports portrait matte effects in still-image capture.
         */
        isPortraitEffectsMatteStillImageDeliverySupported: Swift.Bool
        /**
         * A Boolean value that indicates whether a multi-camera capture session supports this format.
         */
        isMultiCamSupported: Swift.Bool
        /**
         * A horizontal field of view for the format after correction for geometric distortion.
         */
        geometricDistortionCorrectedVideoFieldOfView: Swift.Float
        /**
         * A Boolean value that indicates whether the format supports Center Stage.
         */
        isCenterStageSupported: Swift.Bool
        /**
         * The minimum zoom factor available when Center Stage is active.
         */
        videoMinZoomFactorForCenterStage: CoreGraphics.CGFloat
        /**
         * The maximum zoom factor available when Center Stage is active.
         */
        videoMaxZoomFactorForCenterStage: CoreGraphics.CGFloat
        /**
         * The range of frame rates available when Center Stage is active.
         */
        videoFrameRateRangeForCenterStage: AVFoundation.AVFrameRateRange
        /**
         * A Boolean value that indicates whether the format supports the Portrait Effect feature.
         */
        isPortraitEffectSupported: Swift.Bool
        /**
         * The range of frame rates available when Portrait Effect is active.
         */
        videoFrameRateRangeForPortraitEffect: AVFoundation.AVFrameRateRange
        /**
         * A Boolean value that indicates whether the format supports Studio Light.
         */
        isStudioLightSupported: Swift.Bool
        /**
         * A value that indicates the minimum and maximum frame rates available when a user enables Studio Light.
         */
        videoFrameRateRangeForStudioLight: AVFoundation.AVFrameRateRange
        /**
         * The list of the device’s supported color spaces.
         */
        supportedColorSpaces: AVFoundation.AVCaptureColorSpace[]
        /**
         * The maximum photo dimension this format supports.
         */
        supportedMaxPhotoDimensions: CoreMedia.CMVideoDimensions[]
        /**
         * The zoom factors at which this device transitions to secondary native resolution modes.
         */
        secondaryNativeResolutionZoomFactors: CoreGraphics.CGFloat[]
        /**
         * The zoom factors that a format supports for depth data delivery.
         */
        supportedVideoZoomFactorsForDepthDataDelivery: CoreGraphics.CGFloat[]
    }
}