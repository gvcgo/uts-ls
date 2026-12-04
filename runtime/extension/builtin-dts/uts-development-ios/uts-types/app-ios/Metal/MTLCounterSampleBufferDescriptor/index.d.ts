import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A configuration used to create a counter sample buffer.
 */
export class MTLCounterSampleBufferDescriptor extends ObjectiveC.NSObject{
    /**
     * The counter set to sample.
     */
    counterSet: Metal.MTLCounterSet
    /**
     * A label for the counter sample buffer.
     */
    label: Swift.String
    /**
     * The storage mode to use for the sample buffer.
     */
    storageMode: Metal.MTLStorageMode
    /**
     * The number of samples that can be stored in the buffer.
     */
    sampleCount: Swift.Int
    constructor();
}