import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';

/**
 * An object representing metrics about the power used to display the app on the screen.
 */
export class MXDisplayMetric extends MetricKit.MXMetric{
    /**
     * The average amount of luminosity of the pixels on an OLED display.
     */
    averagePixelLuminance: MetricKit.MXAverage<MetricKit.MXUnitAveragePixelLuminance>
    constructor();
}