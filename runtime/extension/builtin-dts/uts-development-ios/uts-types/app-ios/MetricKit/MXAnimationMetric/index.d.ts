import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about the responsiveness of animation in the app.
 */
export class MXAnimationMetric extends MetricKit.MXMetric{
    /**
     * The ratio of the time spent hitching while scrolling.
     */
    scrollHitchTimeRatio: Foundation.Measurement<Foundation.Unit>
    constructor();
}