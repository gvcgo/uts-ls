import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options for specifying which GPU counter set you want to sample.
 */
export class MTLCommonCounterSet{
    /**
     * Creates a common counter set from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A counter set that measures GPU timestamps at different points in the pipeline.
     */
    static timestamp: Metal.MTLCommonCounterSet
    /**
     * A counter set that measures hardware utilization as a measure of cycles spent in different stages.
     */
    static stageUtilization: Metal.MTLCommonCounterSet
    /**
     * A counter set that measures workload processing statistics throughout pipeline stages.
     */
    static statistic: Metal.MTLCommonCounterSet
}