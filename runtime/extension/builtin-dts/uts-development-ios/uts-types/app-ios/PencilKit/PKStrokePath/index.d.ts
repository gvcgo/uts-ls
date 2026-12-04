export * from "./InterpolatedSlice"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as PencilKit from 'PencilKit';

/**
 * A structure that captures the components of a stroke and provides methods to find and interpolate points along the stroke’s path.
 */
export class PKStrokePath{
    /**
     * Creates an empty stroke path.
     */
    constructor();
    /**
     * Creates an empty stroke path.
     * @paramLabel controlPoints
     * @paramLabel creationDate
     */
    constructor<T>(controlPoints: T, creationDate: Foundation.Date);
    /**
     * The creation date and time of this stroke path.
     */
    creationDate: Foundation.Date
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
     * Returns the slice on-curve points using the floating point range and stride that you specify.
     * @paramLabel in
     * @paramLabel by
     */
    interpolatedPoints(_in: Swift.ClosedRange<CoreGraphics.CGFloat>, by: PencilKit.PKStrokePath.InterpolatedSlice.Stride): PencilKit.PKStrokePath.InterpolatedSlice;
    /**
     * @paramLabel _
     * @paramLabel offsetBy
     */
    parametricValue(param1: CoreGraphics.CGFloat, offsetBy: PencilKit.PKStrokePath.InterpolatedSlice.Stride): CoreGraphics.CGFloat;
    /**
     * The index of the first item in the collection.
     */
    startIndex: Swift.Int
    /**
     * The index of the last item in the collection.
     */
    endIndex: Swift.Int
}