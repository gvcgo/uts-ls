import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about the use of the GPU.
 */
export class MXGPUMetric extends MetricKit.MXMetric{
    /**
     * The total amount of GPU time used by the app.
     */
    cumulativeGPUTime: Foundation.Measurement<Foundation.UnitDuration>
    constructor();
}