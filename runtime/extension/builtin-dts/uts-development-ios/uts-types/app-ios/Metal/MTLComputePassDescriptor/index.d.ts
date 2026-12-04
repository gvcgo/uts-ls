import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A configuration for a compute pass for creating a compute command encoder.
 */
export class MTLComputePassDescriptor extends ObjectiveC.NSObject{
    /**
     * The strategy to use for dispatching any compute commands encoded in the compute pass.
     */
    dispatchType: Metal.MTLDispatchType
    /**
     * The array of sample buffers that the compute pass can access.
     */
    sampleBufferAttachments: Metal.MTLComputePassSampleBufferAttachmentDescriptorArray
    constructor();
}