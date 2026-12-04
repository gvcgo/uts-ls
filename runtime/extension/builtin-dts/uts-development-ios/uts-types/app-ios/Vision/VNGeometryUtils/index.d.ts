import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * Utility methods to determine the geometries of various Vision types.
 */
export class VNGeometryUtils extends ObjectiveC.NSObject{
    /**
     * Calculates a bounding circle for the specified points.
     * @paramLabel for
     */
    static boundingCircle(_for: Vision.VNContour): Vision.VNCircle;
    /**
     * Calculates a bounding circle for the specified points.
     * @paramLabel for
     */
    static boundingCircle(_for: Vision.VNPoint[]): Vision.VNCircle;
    /**
     * Calculates a bounding circle for the specified points.
     * @paramLabel forSIMDPoints
     * @paramLabel pointCount
     */
    static boundingCircle(forSIMDPoints: Swift.UnsafePointer<Swift.SIMD2>, pointCount: Swift.Int): Vision.VNCircle;
    /**
     * Calculates the area for the specified contour.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel orientedArea
     */
    static calculateArea(param1: Swift.UnsafeMutablePointer<Swift.Double>, _for: Vision.VNContour, orientedArea: Swift.Bool): void;
    /**
     * Calculates the perimeter of a closed contour.
     * @paramLabel _
     * @paramLabel for
     */
    static calculatePerimeter(param1: Swift.UnsafeMutablePointer<Swift.Double>, _for: Vision.VNContour): void;
    constructor();
}