import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A type that identifies samples that store numerical values. 
 */
export class HKQuantityType extends HealthKit.HKSampleType{
    /**
     * The aggregation style for the given quantity type.
     */
    aggregationStyle: HealthKit.HKQuantityAggregationStyle
    /**
     * @paramLabel compatibleWith
     */
    is(compatibleWith: HealthKit.HKUnit): Swift.Bool;
    /**
     * Creates a quantity type using the provided identifier.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKQuantityTypeIdentifier);
}