import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';

/**
 * An object representing metrics about app launch time.
 */
export class MXAppLaunchMetric extends MetricKit.MXMetric{
    /**
     * A histogram of the different amounts of time taken to launch the app.
     */
    histogrammedTimeToFirstDraw: MetricKit.MXHistogram<Foundation.UnitDuration>
    /**
     * A histogram of the different amounts of time taken to resume the app from the background.
     */
    histogrammedApplicationResumeTime: MetricKit.MXHistogram<Foundation.UnitDuration>
    /**
     * A histogram of the different amounts of time associated with prewarmed app launches.
     */
    histogrammedOptimizedTimeToFirstDraw: MetricKit.MXHistogram<Foundation.UnitDuration>
    /**
     * A histogram of the different amounts of time taken to launch the app, including the extended launch tasks.
     */
    histogrammedExtendedLaunch: MetricKit.MXHistogram<Foundation.UnitDuration>
    constructor();
}