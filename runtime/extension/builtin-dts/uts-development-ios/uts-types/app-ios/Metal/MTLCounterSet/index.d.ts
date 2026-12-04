import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that describes a specific counter set that the GPU can sample.
 */
export interface MTLCounterSet<MTLCounterSet> extends NSObjectProtocol{
    /**
     * The name of the counter set.
     */
    name: Swift.String
    /**
     * An array containing the counters in the counter set that the Metal device object supports.
     */
    counters: Metal.MTLCounter[]
}