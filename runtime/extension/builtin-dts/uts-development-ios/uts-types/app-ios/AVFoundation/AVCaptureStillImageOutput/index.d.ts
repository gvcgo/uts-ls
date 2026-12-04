import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output for capturing still photos.
 */
export class AVCaptureStillImageOutput extends AVFoundation.AVCaptureOutput{
    /**
     * Creates new still image output.
     */
    constructor();
    /**
     * The compression settings for the output.
     */
    outputSettings: 
    /**
     * The supported image pixel formats that can be specified as output settings.
     */
    availableImageDataCVPixelFormatTypes: Foundation.NSNumber[]
    /**
     * The supported image codec formats that can be specified as output settings.
     */
    availableImageDataCodecTypes: AVFoundation.AVVideoCodecType[]
    /**
     * A Boolean value that indicates whether the  still image currently being captured supports still image stabilization.
     */
    isStillImageStabilizationSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether still image stabilization should be automatically enabled.
     */
    automaticallyEnablesStillImageStabilizationWhenAvailable: Swift.Bool
    /**
     * Indicates whether still image stabilization is in use for the current capture.
     */
    isStillImageStabilizationActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver should emit still images at the highest resolution supported by its source 
 objects 
 property.
     */
    isHighResolutionStillImageOutputEnabled: Swift.Bool
    /**
     * Indicates whether a still image is being captured.
     */
    isCapturingStillImage: Swift.Bool
    /**
     * Initiates a still image capture and returns immediately.
     * @paramLabel from
     * @paramLabel completionHandler
     */
    captureStillImageAsynchronously(from: AVFoundation.AVCaptureConnection, completionHandler: (param0: [CoreMedia.CMSampleBuffer, Error])=> void): void;
    /**
     * Returns an 
 representation of a still image data and metadata attachments in a JPEG sample buffer.
     * @paramLabel _
     */
    static jpegStillImageNSDataRepresentation(param1: CoreMedia.CMSampleBuffer): Foundation.Data;
    /**
     * Specifies the maximum number of still images that may be taken in a single bracket.
     */
    maxBracketedCaptureStillImageCount: Swift.Int
    /**
     * A Boolean value that indicates whether the capture output supports lens stabilization across the duration of a bracketed capture.
     */
    isLensStabilizationDuringBracketedCaptureSupported: Swift.Bool
    /**
     * A Boolean value that specifies whether to stabilize the lens across the duration of a bracketed capture.
     */
    isLensStabilizationDuringBracketedCaptureEnabled: Swift.Bool
    /**
     * Allows the receiver to prepare resources in advance of capturing a still image bracket.
     * @paramLabel from
     * @paramLabel withSettingsArray
     * @paramLabel completionHandler
     */
    prepareToCaptureStillImageBracket(from: AVFoundation.AVCaptureConnection, withSettingsArray: AVFoundation.AVCaptureBracketedStillImageSettings[], completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Captures a still image bracket.
     * @paramLabel from
     * @paramLabel withSettingsArray
     * @paramLabel completionHandler
     */
    captureStillImageBracketAsynchronously(from: AVFoundation.AVCaptureConnection, withSettingsArray: AVFoundation.AVCaptureBracketedStillImageSettings[], completionHandler: (param0: [CoreMedia.CMSampleBuffer, AVFoundation.AVCaptureBracketedStillImageSettings, Error])=> void): void;
}