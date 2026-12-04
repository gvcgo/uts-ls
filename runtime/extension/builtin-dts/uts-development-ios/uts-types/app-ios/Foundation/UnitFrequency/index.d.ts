import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for frequency.
 */
export class UnitFrequency extends Foundation.Dimension{
    /**
     * The terahertz unit of frequency.
     */
    static terahertz: Foundation.UnitFrequency
    /**
     * The gigahertz unit of frequency.
     */
    static gigahertz: Foundation.UnitFrequency
    /**
     * The megahertz unit of frequency.
     */
    static megahertz: Foundation.UnitFrequency
    /**
     * The kilohertz unit of frequency.
     */
    static kilohertz: Foundation.UnitFrequency
    /**
     * The hertz unit of frequency.
     */
    static hertz: Foundation.UnitFrequency
    /**
     * The millihertz unit of frequency.
     */
    static millihertz: Foundation.UnitFrequency
    /**
     * The microhertz unit of frequency.
     */
    static microhertz: Foundation.UnitFrequency
    /**
     * The nanohertz unit of frequency.
     */
    static nanohertz: Foundation.UnitFrequency
    /**
     * The frames per second unit of frequency.
     */
    static framesPerSecond: Foundation.UnitFrequency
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