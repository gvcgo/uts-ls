import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about the use of the CPU.
 */
export class MXCPUMetric extends MetricKit.MXMetric{
    /**
     * The total amount of CPU the app used.
     */
    cumulativeCPUTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total number of CPU instructions the app executed during the reporting period.
     */
    cumulativeCPUInstructions: Foundation.Measurement<Foundation.Unit>
    constructor();
}