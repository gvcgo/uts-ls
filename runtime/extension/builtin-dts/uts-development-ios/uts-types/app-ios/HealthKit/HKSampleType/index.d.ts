import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * An abstract superclass for all classes that identify a specific type of sample when working with the HealthKit store.
 */
export class HKSampleType extends HealthKit.HKObjectType{
    /**
     * A Boolean value that indicates whether samples of this type have a maximum time interval between the start and end dates.
     */
    isMaximumDurationRestricted: Swift.Bool
    /**
     * The maximum duration if the sample type has a restricted duration.
     */
    maximumAllowedDuration: Swift.Double
    /**
     * A Boolean value that indicates whether samples of this type have a minimum time interval between the start and end dates.
     */
    isMinimumDurationRestricted: Swift.Bool
    /**
     * The minimum duration if the sample type has a restricted duration.
     */
    minimumAllowedDuration: Swift.Double
    /**
     * A Boolean value that indicates whether HealthKit supports recalibrating the prediction algorithm used to produce estimates for this sample type.
     */
    allowsRecalibrationForEstimates: Swift.Bool
}