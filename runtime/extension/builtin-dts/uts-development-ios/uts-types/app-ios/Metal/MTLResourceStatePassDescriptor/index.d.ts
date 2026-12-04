import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A configuration for a resource state pass, used to create a resource state command encoder.
 */
export class MTLResourceStatePassDescriptor extends ObjectiveC.NSObject{
    /**
     * The array of sample buffers that the resource state pass can access.
     */
    sampleBufferAttachments: Metal.MTLResourceStatePassSampleBufferAttachmentDescriptorArray
    constructor();
}