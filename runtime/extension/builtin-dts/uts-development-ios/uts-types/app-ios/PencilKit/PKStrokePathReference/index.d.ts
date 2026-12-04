import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as PencilKit from 'PencilKit';

/**
 * A class that captures the components of a stroke and provides methods to find and interpolate points along the stroke’s path.
 */
export class PKStrokePathReference extends ObjectiveC.NSObject{
    /**
     * Creates a stroke path with the cubic B-spline control points and a date that you specify.
     * @paramLabel controlPoints
     * @paramLabel creationDate
     */
    constructor(controlPoints: PencilKit.PKStrokePoint[], creationDate: Foundation.Date);
    /**
     * The number of control points in this stroke path.
     */
    count: Swift.Int
    /**
     * The time at which this stroke path starts.
     */
    creationDate: Foundation.Date
    /**
     * Returns the B-spline control point at an index point that you provide.
     * @paramLabel at
     */
    point(at: Swift.Int): PencilKit.PKStrokePoint;
    /**
     * Returns the on-curve point for the floating point parametric value.
     * @paramLabel at
     */
    interpolatedLocation(at: CoreGraphics.CGFloat): CoreFoundation.CGPoint;
    /**
     * Returns the on-curve point for the provided floating point parameter.
     * @paramLabel at
     */
    interpolatedPoint(at: CoreGraphics.CGFloat): PencilKit.PKStrokePoint;
    /**
     * Executes a given block using each point in a range with a time step.
     * @paramLabel in
     * @paramLabel strideByDistance
     * @paramLabel using
     */
    enumerateInterpolatedPoints(_in: PencilKit.__PKFloatRange, strideByDistance: CoreGraphics.CGFloat, using: (param0: [PencilKit.PKStrokePoint, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each point in a range with a time step.
     * @paramLabel in
     * @paramLabel strideByTime
     * @paramLabel using
     */
    enumerateInterpolatedPoints(_in: PencilKit.__PKFloatRange, strideByTime: Swift.Double, using: (param0: [PencilKit.PKStrokePoint, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each point in a range with a time step.
     * @paramLabel in
     * @paramLabel strideByParametricStep
     * @paramLabel using
     */
    enumerateInterpolatedPoints(_in: PencilKit.__PKFloatRange, strideByParametricStep: CoreGraphics.CGFloat, using: (param0: [PencilKit.PKStrokePoint, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns a parametric value on the B-spline that’s a specified time from the given parametric value.
     * @paramLabel _
     * @paramLabel offsetByDistance
     */
    parametricValue(param1: CoreGraphics.CGFloat, offsetByDistance: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
    /**
     * Returns a parametric value on the B-spline that’s a specified time from the given parametric value.
     * @paramLabel _
     * @paramLabel offsetByTime
     */
    parametricValue(param1: CoreGraphics.CGFloat, offsetByTime: Swift.Double): CoreGraphics.CGFloat;
    /**
     * Creates a stroke path with the cubic B-spline control points and a date that you specify.
     */
    constructor();
}