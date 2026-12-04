import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A HealthKit sample represents a piece of data associated with a start and end time.
 */
export class HKSample extends HealthKit.HKObject{
    /**
     * The sample type.
     */
    sampleType: HealthKit.HKSampleType
    /**
     * The sample’s start date.
     */
    startDate: Foundation.Date
    /**
     * The sample’s end date.
     */
    endDate: Foundation.Date
    /**
     * Indicates whether the sample has an unknown duration.
     */
    hasUndeterminedDuration: Swift.Bool
}