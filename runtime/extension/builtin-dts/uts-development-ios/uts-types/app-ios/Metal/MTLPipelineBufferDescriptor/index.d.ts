import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * An object that contains the mutability options for a buffer that you pass to a render or compute pipeline.
 */
export class MTLPipelineBufferDescriptor extends ObjectiveC.NSObject{
    /**
     * A mutability option that determines whether you can update a buffer’s contents before related commands use the buffer.
     */
    mutability: Metal.MTLMutability
    constructor();
}