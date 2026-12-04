import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * Constants that describe how a sample’s time period overlaps with the target time period.
 */
export class HKQueryOptions{
    /**
     * Returns a newly initialized query option using the provided integer.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The sample’s start time must fall within the target time period.
     */
    static strictStartDate: HealthKit.HKQueryOptions
    /**
     * The sample’s end time must fall within the target time period.
     */
    static strictEndDate: HealthKit.HKQueryOptions
}