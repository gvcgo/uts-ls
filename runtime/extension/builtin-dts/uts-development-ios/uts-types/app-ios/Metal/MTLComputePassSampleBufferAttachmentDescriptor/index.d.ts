import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of where to store GPU counter information at the start and end of a compute pass.
 */
export class MTLComputePassSampleBufferAttachmentDescriptor extends ObjectiveC.NSObject{
    /**
     * The sample buffer to write new GPU counter samples to.
     */
    sampleBuffer: Metal.MTLCounterSampleBuffer
    /**
     * The index the Metal device object uses to store GPU counters when starting the compute pass.
     */
    startOfEncoderSampleIndex: Swift.Int
    /**
     * The index the Metal device object uses to store GPU counters when ending the compute pass.
     */
    endOfEncoderSampleIndex: Swift.Int
    constructor();
}