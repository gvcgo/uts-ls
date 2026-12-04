import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of where to store GPU counter information at the start and end of a resource state pass.
 */
export class MTLResourceStatePassSampleBufferAttachmentDescriptor extends ObjectiveC.NSObject{
    /**
     * The sample buffer to write new GPU counter samples to.
     */
    sampleBuffer: Metal.MTLCounterSampleBuffer
    /**
     * The index the Metal device object should use to store GPU counters when starting the resource state pass.
     */
    startOfEncoderSampleIndex: Swift.Int
    /**
     * The index the Metal device object should use to store GPU counters when ending the resource state pass.
     */
    endOfEncoderSampleIndex: Swift.Int
    constructor();
}