import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about the app’s memory use.
 */
export class MXMemoryMetric extends MetricKit.MXMetric{
    /**
     * The largest amount of memory used by the app.
     */
    peakMemoryUsage: Foundation.Measurement<Foundation.UnitInformationStorage>
    /**
     * The average amount of memory in use by the app when it's suspended.
     */
    averageSuspendedMemory: MetricKit.MXAverage<Foundation.UnitInformationStorage>
    constructor();
}