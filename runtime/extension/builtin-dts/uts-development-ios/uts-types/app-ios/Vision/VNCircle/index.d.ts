import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An immutable, two-dimensional circle represented by its center point and radius.
 */
export class VNCircle extends ObjectiveC.NSObject{
    /**
     * A circle object centered at the origin, with a radius of zero.
     */
    static zero: Vision.VNCircle
    /**
     * Creates a circle with the specified center and diameter.
     * @paramLabel center
     * @paramLabel radius
     */
    constructor(center: Vision.VNPoint, radius: Swift.Double);
    /**
     * Creates a circle with the specified center and diameter.
     * @paramLabel center
     * @paramLabel diameter
     */
    constructor(center: Vision.VNPoint, diameter: Swift.Double);
    /**
     * Determines if a ring around this circle’s circumference contains the specified point.
     * @paramLabel _
     */
    contains(param1: Vision.VNPoint): Swift.Bool;
    /**
     * Determines if a ring around this circle’s circumference contains the specified point.
     * @paramLabel _
     * @paramLabel inCircumferentialRingOfWidth
     */
    contains(param1: Vision.VNPoint, inCircumferentialRingOfWidth: Swift.Double): Swift.Bool;
    /**
     * The circle’s center point.
     */
    center: Vision.VNPoint
    /**
     * The circle’s radius.
     */
    radius: Swift.Double
    /**
     * The circle’s diameter.
     */
    diameter: Swift.Double
    /**
     * Creates a circle with the specified center and diameter.
     */
    constructor();
}