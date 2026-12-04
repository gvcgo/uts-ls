import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export class MTLAccelerationStructurePassSampleBufferAttachmentDescriptor extends ObjectiveC.NSObject{
    sampleBuffer: Metal.MTLCounterSampleBuffer
    startOfEncoderSampleIndex: Swift.Int
    endOfEncoderSampleIndex: Swift.Int
    constructor();
}