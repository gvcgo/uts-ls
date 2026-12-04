import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';

/**
 * An object representing metrics about the types of foreground and background app exits.
 */
export class MXAppExitMetric extends MetricKit.MXMetric{
    /**
     * The metrics for the foreground app exits.
     */
    foregroundExitData: MetricKit.MXForegroundExitData
    /**
     * The metrics for the background app exits.
     */
    backgroundExitData: MetricKit.MXBackgroundExitData
    constructor();
}