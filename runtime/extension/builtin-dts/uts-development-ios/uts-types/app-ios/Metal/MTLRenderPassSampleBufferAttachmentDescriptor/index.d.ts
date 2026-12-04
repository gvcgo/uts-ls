import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of where to store GPU counter information at the start and end of a render pass.
 */
export class MTLRenderPassSampleBufferAttachmentDescriptor extends ObjectiveC.NSObject{
    /**
     * The sample buffer to write new GPU counter samples to.
     */
    sampleBuffer: Metal.MTLCounterSampleBuffer
    /**
     * The index the Metal device object should use to store GPU counters when starting the render pass’s vertex stage.
     */
    startOfVertexSampleIndex: Swift.Int
    /**
     * The index the Metal device object should use to store GPU counters when ending the render pass’s vertex stage.
     */
    endOfVertexSampleIndex: Swift.Int
    /**
     * The index the Metal device object should use to store GPU counters when starting the render pass’s fragment stage.
     */
    startOfFragmentSampleIndex: Swift.Int
    /**
     * The index the Metal device object should use to store GPU counters when ending the render pass’s fragment stage. 
     */
    endOfFragmentSampleIndex: Swift.Int
    constructor();
}