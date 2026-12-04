import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that describes how to compose video frames at particular points in time.
 */
export class AVVideoComposition extends ObjectiveC.NSObject{
    /**
     * Creates a video composition configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel propertiesOf
     */
    constructor(propertiesOf: AVFoundation.AVAsset);
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel withPropertiesOf
     * @paramLabel completionHandler
     */
    static videoComposition(withPropertiesOf: AVFoundation.AVAsset, completionHandler: (param0: [AVFoundation.AVVideoComposition, Error])=> void): void;
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel withPropertiesOf
     */
    static videoComposition(withPropertiesOf: AVFoundation.AVAsset): AVFoundation.AVVideoComposition;
    /**
     * A custom compositor class to use.
     */
    customVideoCompositorClass: AVFoundation.AVVideoCompositing.Type
    /**
     * A time interval for which the video composition should render composed video frames.
     */
    frameDuration: CoreMedia.CMTime
    /**
     * An identifier of the source track from which the video composition derives frame timing.
     */
    sourceTrackIDForFrameTiming: Swift.Int32
    /**
     * The size at which the video composition should render.
     */
    renderSize: CoreFoundation.CGSize
    /**
     * The scale at which the video composition should render.
     */
    renderScale: Swift.Float
    /**
     * The video composition instructions.
     */
    instructions: AVFoundation.AVVideoCompositionInstructionProtocol[]
    /**
     * A video composition tool to use with Core Animation in offline rendering.
     */
    animationTool: AVFoundation.AVVideoCompositionCoreAnimationTool
    /**
     * Creates a video composition configured to apply Core Image filters to each video frame of the specified asset.
     */
    constructor();
    /**
     * The color primaries used for video composition.
     */
    colorPrimaries: Swift.String
    /**
     * The YCbCr matrix used for video composition.
     */
    colorYCbCrMatrix: Swift.String
    /**
     * The transfer function used for video composition.
     */
    colorTransferFunction: Swift.String
    /**
     * Creates a video composition configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel asset
     * @paramLabel applyingCIFiltersWithHandler
     */
    constructor(asset: AVFoundation.AVAsset, applyingCIFiltersWithHandler: (param0: (AVFoundation.AVAsynchronousCIImageFilteringRequest))=> void);
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel with
     * @paramLabel applyingCIFiltersWithHandler
     * @paramLabel completionHandler
     */
    static videoComposition(_with: AVFoundation.AVAsset, applyingCIFiltersWithHandler: (param0: (AVFoundation.AVAsynchronousCIImageFilteringRequest))=> void, completionHandler: (param0: [AVFoundation.AVVideoComposition, Error])=> void): void;
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel with
     * @paramLabel applyingCIFiltersWithHandler
     */
    static videoComposition(_with: AVFoundation.AVAsset, applyingCIFiltersWithHandler: (param0: (AVFoundation.AVAsynchronousCIImageFilteringRequest))=> void): AVFoundation.AVVideoComposition;
    /**
     * Indicates whether the time ranges of the composition’s instructions conform to validation requirements.
     * @paramLabel for
     * @paramLabel timeRange
     * @paramLabel validationDelegate
     */
    isValid(_for: AVFoundation.AVAsset, timeRange: CoreMedia.CMTimeRange, validationDelegate: AVFoundation.AVVideoCompositionValidationHandling): Swift.Bool;
    /**
     * Determines whether the time ranges of the composition’s instructions conform to validation requirements.
     * @paramLabel for
     * @paramLabel timeRange
     * @paramLabel validationDelegate
     * @paramLabel completionHandler
     */
    determineValidity(_for: AVFoundation.AVAsset, timeRange: CoreMedia.CMTimeRange, validationDelegate: AVFoundation.AVVideoCompositionValidationHandling, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Indicates whether the time ranges of the composition’s instructions conform to validation requirements.
     * @paramLabel for
     * @paramLabel timeRange
     * @paramLabel validationDelegate
     */
    isValid(_for: AVFoundation.AVAsset, timeRange: CoreMedia.CMTimeRange, validationDelegate: AVFoundation.AVVideoCompositionValidationHandling): Swift.Bool;
    /**
     * The identifiers of source sample data tracks in the composition that the object requires to compose frames.
     */
    sourceSampleDataTrackIDs: Swift.Int32[]
}