import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object containing an allocation of memory for recording counter sample data.
 */
export interface MTLCounterSampleBuffer<MTLCounterSampleBuffer> extends NSObjectProtocol{
    /**
     * The device object that created the counter sample buffer.
     */
    device: Metal.MTLDevice
    /**
     * A string that identifies the counter sample buffer.
     */
    label: Swift.String
    /**
     * The number of samples in the buffer.
     */
    sampleCount: Swift.Int
    /**
     * Resolve the counters from a range of samples and copy them to memory.
     * @paramLabel _
     */
    resolveCounterRange<MTLCounterSampleBuffer>(param1: Swift.Range<Swift.Int>): Foundation.Data;
}