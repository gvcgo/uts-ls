import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for planar angle and rotation.
 */
export class UnitAngle extends Foundation.Dimension{
    /**
     * The degrees unit of angle.
     */
    static degrees: Foundation.UnitAngle
    /**
     * The arc minutes unit of angle.
     */
    static arcMinutes: Foundation.UnitAngle
    /**
     * The arc seconds unit of angle.
     */
    static arcSeconds: Foundation.UnitAngle
    /**
     * The radians unit of angle.
     */
    static radians: Foundation.UnitAngle
    /**
     * The gradians unit of angle.
     */
    static gradians: Foundation.UnitAngle
    /**
     * The revolutions unit of angle.
     */
    static revolutions: Foundation.UnitAngle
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