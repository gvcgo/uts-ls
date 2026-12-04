import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A protocol that defines the interface for a video composition instruction.
 */
export interface AVVideoCompositionInstructionProtocol<AVVideoCompositionInstructionProtocol> extends NSObjectProtocol{
    /**
     * The time range during which the instruction is effective.
     */
    timeRange: CoreMedia.CMTimeRange
    /**
     * A Boolean value that indicates whether the composition enables post-processing.
     */
    enablePostProcessing: Swift.Bool
    /**
     * A Boolean value that indicates whether the composition contains tweening.
     */
    containsTweening: Swift.Bool
    /**
     * The identifiers of the video tracks the instruction requires to compose frames.
     */
    requiredSourceTrackIDs: Foundation.NSValue[]
    /**
     * An identifier of a source track to pass through without compositing.
     */
    passthroughTrackID: Swift.Int32
    /**
     * The identifiers of the sample data tracks the instruction requires to compose frames.
     */
    requiredSourceSampleDataTrackIDs: Foundation.NSNumber[]
}