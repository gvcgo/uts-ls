import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about the use of location-tracking features of a device.
 */
export class MXLocationActivityMetric extends MetricKit.MXMetric{
    /**
     * The total time spent tracking the current location at the best accuracy.
     */
    cumulativeBestAccuracyTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time spent tracking the current location at the best accuracy for navigation.
     */
    cumulativeBestAccuracyForNavigationTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time spent tracking the current location to an accuracy of 10 meters.
     */
    cumulativeNearestTenMetersAccuracyTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time spent tracking the current location to an accuracy of 100 meters.
     */
    cumulativeHundredMetersAccuracyTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time spent tracking the current location to an accuracy of 1 kilometer.
     */
    cumulativeKilometerAccuracyTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time spent tracking the current location to an accuracy of 3 kilometers.
     */
    cumulativeThreeKilometersAccuracyTime: Foundation.Measurement<Foundation.UnitDuration>
    constructor();
}