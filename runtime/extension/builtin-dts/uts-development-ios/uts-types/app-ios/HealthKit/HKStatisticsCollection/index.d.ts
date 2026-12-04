import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * An object that manages a collection of statistics, representing the results calculated over separate time intervals.
 */
export class HKStatisticsCollection extends ObjectiveC.NSObject{
    /**
     * Returns the statistics object for the time interval that contains the provided date.
     * @paramLabel for
     */
    statistics(_for: Foundation.Date): HealthKit.HKStatistics;
    /**
     * Enumerates the statistics objects for all the time intervals from the start date until the end date.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel with
     */
    enumerateStatistics(from: Foundation.Date, to: Foundation.Date, _with: (param0: [HealthKit.HKStatistics, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the statistics object for the time interval that contains the provided date.
     */
    statistics(): HealthKit.HKStatistics[];
    /**
     * Returns a set containing all the sources that had samples matched by the statistics collection query.
     */
    sources(): Swift.Set<HealthKit.HKSource>;
}