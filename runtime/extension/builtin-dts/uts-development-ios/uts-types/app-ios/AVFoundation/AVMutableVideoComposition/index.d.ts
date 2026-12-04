import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * A mutable video composition subclass.
 */
export class AVMutableVideoComposition extends AVFoundation.AVVideoComposition{
    /**
     * Creates a mutable video composition configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel propertiesOf
     */
    constructor(propertiesOf: AVFoundation.AVAsset);
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel withPropertiesOf
     * @paramLabel completionHandler
     */
    static videoComposition(withPropertiesOf: AVFoundation.AVAsset, completionHandler: (param0: [AVFoundation.AVMutableVideoComposition, Error])=> void): void;
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel withPropertiesOf
     */
    static videoComposition(withPropertiesOf: AVFoundation.AVAsset): AVFoundation.AVMutableVideoComposition;
    /**
     * Creates a mutable video composition configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel propertiesOf
     * @paramLabel prototypeInstruction
     */
    constructor(propertiesOf: AVFoundation.AVAsset, prototypeInstruction: AVFoundation.AVVideoCompositionInstruction);
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel withPropertiesOf
     * @paramLabel prototypeInstruction
     * @paramLabel completionHandler
     */
    static videoComposition(withPropertiesOf: AVFoundation.AVAsset, prototypeInstruction: AVFoundation.AVVideoCompositionInstruction, completionHandler: (param0: [AVFoundation.AVMutableVideoComposition, Error])=> void): void;
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel withPropertiesOf
     * @paramLabel prototypeInstruction
     */
    static videoComposition(withPropertiesOf: AVFoundation.AVAsset, prototypeInstruction: AVFoundation.AVVideoCompositionInstruction): AVFoundation.AVMutableVideoComposition;
    /**
     * The custom compositor class to use.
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
     * Creates a mutable video composition configured to apply Core Image filters to each video frame of the specified asset.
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
     * Creates a mutable video composition configured to apply Core Image filters to each video frame of the specified asset.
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
    static videoComposition(_with: AVFoundation.AVAsset, applyingCIFiltersWithHandler: (param0: (AVFoundation.AVAsynchronousCIImageFilteringRequest))=> void, completionHandler: (param0: [AVFoundation.AVMutableVideoComposition, Error])=> void): void;
    /**
     * Returns a new video composition that’s configured to apply Core Image filters to each video frame of the specified asset.
     * @paramLabel with
     * @paramLabel applyingCIFiltersWithHandler
     */
    static videoComposition(_with: AVFoundation.AVAsset, applyingCIFiltersWithHandler: (param0: (AVFoundation.AVAsynchronousCIImageFilteringRequest))=> void): AVFoundation.AVMutableVideoComposition;
    /**
     * The identifiers of source sample data tracks in the composition that the object requires to compose frames.
     */
    sourceSampleDataTrackIDs: Swift.Int32[]
}