import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about the amount of time the app is active.
 */
export class MXAppRunTimeMetric extends MetricKit.MXMetric{
    /**
     * The total time the app is in the foreground.
     */
    cumulativeForegroundTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time the app is active in the background.
     */
    cumulativeBackgroundTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time the app is in the background and playing audio.
     */
    cumulativeBackgroundAudioTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time the app is in the background and using location services.
     */
    cumulativeBackgroundLocationTime: Foundation.Measurement<Foundation.UnitDuration>
    constructor();
}