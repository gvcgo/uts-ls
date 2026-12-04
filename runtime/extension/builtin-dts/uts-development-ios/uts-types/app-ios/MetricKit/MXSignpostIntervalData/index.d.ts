import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetricKit from 'MetricKit';

/**
 * A data object representing the captured data for a custom metric.
 */
export class MXSignpostIntervalData extends ObjectiveC.NSObject{
    /**
     * A histogram of the different time intervals of a custom metric event.
     */
    histogrammedSignpostDuration: MetricKit.MXHistogram<Foundation.UnitDuration>
    /**
     * The total amount of CPU time used during the logged intervals.
     */
    cumulativeCPUTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The average memory used during the logged intervals.
     */
    averageMemory: MetricKit.MXAverage<Foundation.UnitInformationStorage>
    /**
     * The total amount of data written to disk or other long term storage during the logged intervals.
     */
    cumulativeLogicalWrites: Foundation.Measurement<Foundation.UnitInformationStorage>
    /**
     * The ratio of the total time spent hitching to the total time spent animating during the logged intervals.
     */
    cumulativeHitchTimeRatio: Foundation.Measurement<Foundation.Unit>
    constructor();
}