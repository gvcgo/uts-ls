import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetricKit from 'MetricKit';

/**
 * A unit of measure for the number of bars of cellular network connectivity.
 */
export class MXUnitSignalBars extends Foundation.Dimension{
    /**
     * The number of bars of connectivity to the cellular network.
     */
    static bars: MetricKit.MXUnitSignalBars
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