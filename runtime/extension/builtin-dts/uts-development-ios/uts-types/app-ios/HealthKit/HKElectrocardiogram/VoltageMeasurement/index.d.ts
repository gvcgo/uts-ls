import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

export namespace HKElectrocardiogram{
    /**
     * The voltage for all leads at a single point in time.
     */
    export class VoltageMeasurement extends ObjectiveC.NSObject{
        /**
         * The time of the measurement relative to the sample’s start time.
         */
        timeSinceSampleStart: Swift.Double
        /**
         * Returns the voltage for the specified lead.
         * @paramLabel for
         */
        quantity(_for: HealthKit.HKElectrocardiogram.Lead): HealthKit.HKQuantity;
        constructor();
    }
}