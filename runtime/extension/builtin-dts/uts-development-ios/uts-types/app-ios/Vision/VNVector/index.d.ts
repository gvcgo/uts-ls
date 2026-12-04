import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An immutable, two-dimensional vector represented by its x-axis and y-axis projections.
 */
export class VNVector extends ObjectiveC.NSObject{
    /**
     * A vector object with zero length.
     */
    static zero: Vision.VNVector
    /**
     * Calculates a vector that’s normalized by preserving its direction, so that the vector length equals 1.0.
     * @paramLabel for
     */
    static unitVector(_for: Vision.VNVector): Vision.VNVector;
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     * @paramLabel byMultiplying
     * @paramLabel byScalar
     */
    constructor(byMultiplying: Vision.VNVector, byScalar: Swift.Double);
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     * @paramLabel byAdding
     * @paramLabel to
     */
    constructor(byAdding: Vision.VNVector, to: Vision.VNVector);
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     * @paramLabel bySubtracting
     * @paramLabel from
     */
    constructor(bySubtracting: Vision.VNVector, from: Vision.VNVector);
    /**
     * Caclulates the dot product of two vectors.
     * @paramLabel of
     * @paramLabel vector
     */
    static dotProduct(of: Vision.VNVector, vector: Vision.VNVector): Swift.Double;
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     * @paramLabel xComponent
     * @paramLabel yComponent
     */
    constructor(xComponent: Swift.Double, yComponent: Swift.Double);
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     * @paramLabel r
     * @paramLabel theta
     */
    constructor(r: Swift.Double, theta: Swift.Double);
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     * @paramLabel vectorHead
     * @paramLabel tail
     */
    constructor(vectorHead: Vision.VNPoint, tail: Vision.VNPoint);
    /**
     * A signed projection that indicates the vector’s direction on the x-axis.
     */
    x: Swift.Double
    /**
     * A signed projection that indicates the vector’s direction on the y-axis. 
     */
    y: Swift.Double
    /**
     * The radius, absolute value, or length of the vector.
     */
    r: Swift.Double
    /**
     * The angle between the vector direction and the positive direction of the x-axis.
     */
    theta: Swift.Double
    /**
     * The length, or absolute value, of the vector.
     */
    length: Swift.Double
    /**
     * The squared length of the vector.
     */
    squaredLength: Swift.Double
    /**
     * Creates a new vector in Cartesian coordinate space, based on its x-axis and y-axis projections.
     */
    constructor();
}