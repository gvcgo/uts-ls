import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';

/**
 * An object representing metrics about the responsiveness of the app to user interaction.
 */
export class MXAppResponsivenessMetric extends MetricKit.MXMetric{
    /**
     * A histogram of the different durations of time in which the app is too busy to handle user interaction responsively.
     */
    histogrammedApplicationHangTime: MetricKit.MXHistogram<Foundation.UnitDuration>
    constructor();
}