import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An immutable object that represents a single, two-dimensional point in an image.
 */
export class VNPoint extends ObjectiveC.NSObject{
    /**
     * A point object that represents the origin.
     */
    static zero: Vision.VNPoint
    /**
     * Creates a point object that’s shifted by the X and Y offsets of the specified vector.
     * @paramLabel _
     * @paramLabel to
     */
    static apply(param1: Vision.VNVector, to: Vision.VNPoint): Vision.VNPoint;
    /**
     * Calculates the distance between two points.
     * @paramLabel _
     * @paramLabel _
     */
    static distance(param1: Vision.VNPoint, param2: Vision.VNPoint): Swift.Double;
    /**
     * Calculates the distance between two points.
     * @paramLabel _
     */
    distance(param1: Vision.VNPoint): Swift.Double;
    /**
     * Creates a point object from the specified Core Graphics point.
     * @paramLabel x
     * @paramLabel y
     */
    constructor(x: Swift.Double, y: Swift.Double);
    /**
     * Creates a point object from the specified Core Graphics point.
     * @paramLabel location
     */
    constructor(location: CoreFoundation.CGPoint);
    /**
     * The Core Graphics point for this point.
     */
    location: CoreFoundation.CGPoint
    /**
     * The x-coordinate.
     */
    x: Swift.Double
    /**
     * The y-coordinate.
     */
    y: Swift.Double
    /**
     * Creates a point object from the specified Core Graphics point.
     */
    constructor();
}