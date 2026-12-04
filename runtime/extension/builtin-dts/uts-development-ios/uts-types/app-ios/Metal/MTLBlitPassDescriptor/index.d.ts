import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A configuration for a blit pass, used to create a blit command encoder.
 */
export class MTLBlitPassDescriptor extends ObjectiveC.NSObject{
    /**
     * The array of sample buffers that the blit pass can access.
     */
    sampleBufferAttachments: Metal.MTLBlitPassSampleBufferAttachmentDescriptorArray
    constructor();
}