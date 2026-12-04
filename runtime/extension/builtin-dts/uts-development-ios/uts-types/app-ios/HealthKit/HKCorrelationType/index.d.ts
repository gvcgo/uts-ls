import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A type that identifies samples that group multiple subsamples.
 */
export class HKCorrelationType extends HealthKit.HKSampleType{
    /**
     * Creates a correlation type using the provided identifier.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKCorrelationTypeIdentifier);
}