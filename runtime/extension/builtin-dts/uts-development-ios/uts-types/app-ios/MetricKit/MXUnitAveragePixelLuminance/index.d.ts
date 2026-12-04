import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetricKit from 'MetricKit';

/**
 * A unit of measure of pixel luminosity on an OLED display.
 */
export class MXUnitAveragePixelLuminance extends Foundation.Dimension{
    /**
     * The average number of powered pixels on a OLED display.
     */
    static apl: MetricKit.MXUnitAveragePixelLuminance
    /**
     * @paramLabel symbol
     * @paramLabel converter
     */
    constructor(symbol: Swift.String, converter: Foundation.UnitConverter);
    /**
     * @paramLabel symbol
     */
    constructor(symbol: Swift.String);
}