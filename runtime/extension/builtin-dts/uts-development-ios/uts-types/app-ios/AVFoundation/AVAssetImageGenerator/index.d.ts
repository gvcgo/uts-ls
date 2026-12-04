export * from "./Images"
export * from "./Result"
export * from "./ApertureMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that generates images from a video asset.
 */
export class AVAssetImageGenerator extends ObjectiveC.NSObject{
    /**
     * The asset that initialized the image generator.
     */
    asset: AVFoundation.AVAsset
    /**
     * A Boolean value that specifies whether to apply the track matrix or matrices when generating an image from the asset.
     */
    appliesPreferredTrackTransform: Swift.Bool
    /**
     * The maximum size of images to generate.
     */
    maximumSize: CoreFoundation.CGSize
    /**
     * Specifies the aperture mode for the generated image.
     */
    apertureMode: AVFoundation.AVAssetImageGenerator.ApertureMode
    /**
     * A video composition to use when extracting images from assets with multiple video tracks.
     */
    videoComposition: AVFoundation.AVVideoComposition
    /**
     * A custom video compositor to use when extracting images from assets with multiple video tracks.
     */
    customVideoCompositor: AVFoundation.AVVideoCompositing
    /**
     * A maximum length of time before the requested time to allow image generation to occur.
     */
    requestedTimeToleranceBefore: CoreMedia.CMTime
    /**
     * A maximum length of time after the requested time to allow image generation to occur.
     */
    requestedTimeToleranceAfter: CoreMedia.CMTime
    /**
     * Creates an object that generates images for times within a video asset.
     * @paramLabel asset
     */
    constructor(asset: AVFoundation.AVAsset);
    /**
     * Returns an image for the asset at or near a specified time.
     * @paramLabel at
     * @paramLabel actualTime
     */
    copyCGImage(at: CoreMedia.CMTime, actualTime: Swift.UnsafeMutablePointer<CoreMedia.CMTime>): CoreGraphics.CGImage;
    /**
     * Generates images asynchronously for an array of requested times, and returns the results in a callback.
     * @paramLabel forTimes
     * @paramLabel completionHandler
     */
    generateCGImagesAsynchronously(forTimes: Foundation.NSValue[], completionHandler: (param0: [CoreMedia.CMTime, CoreGraphics.CGImage, CoreMedia.CMTime, AVFoundation.AVAssetImageGenerator.Result, Error])=> void): void;
    /**
     * Generates an image asynchronously for a requested time, and returns the result in a callback.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    generateCGImageAsynchronously(_for: CoreMedia.CMTime, completionHandler: (param0: [CoreGraphics.CGImage, CoreMedia.CMTime, Error])=> void): void;
    /**
     * @paramLabel for
     */
    __generateCGImage(_for: CoreMedia.CMTime): [CoreGraphics.CGImage, CoreMedia.CMTime];
    /**
     * Cancels all pending image generation requests.
     */
    cancelAllCGImageGeneration(): void;
    /**
     * Generates an image for a requested time.
     * @paramLabel at
     */
    image(at: CoreMedia.CMTime): [CoreGraphics.CGImage, CoreMedia.CMTime];
    /**
     * Generates images for times within the video timeline.
     * @paramLabel for
     */
    images(_for: CoreMedia.CMTime[]): AVFoundation.AVAssetImageGenerator.Images;
}