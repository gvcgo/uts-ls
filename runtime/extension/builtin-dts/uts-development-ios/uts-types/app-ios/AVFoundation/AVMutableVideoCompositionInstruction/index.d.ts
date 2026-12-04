import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreMedia from 'CoreMedia';

/**
 * An operation performed by a compositor.
 */
export class AVMutableVideoCompositionInstruction extends AVFoundation.AVVideoCompositionInstruction{
    /**
     * The time range to which the instruction applies.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * The background color of the composition.
     */
    backgroundColor: CoreGraphics.CGColor
    /**
     * Instructions that specify how to layer and compose video frames from source tracks.
     */
    layerInstructions: AVFoundation.AVVideoCompositionLayerInstruction[]
    /**
     * A Boolean value that indicates whether the instruction requires post processing.
     */
    enablePostProcessing: Swift.Bool
    /**
     * The track identifiers of source sample data that the compositor requires to compose frames for the instruction.
     */
    requiredSourceSampleDataTrackIDs: Foundation.NSNumber[]
    constructor();
}