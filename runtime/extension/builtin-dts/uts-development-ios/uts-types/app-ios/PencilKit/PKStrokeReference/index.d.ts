import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as PencilKit from 'PencilKit';

/**
 * A class that represents the paths, boundaries and other properties of a stroke drawn on a canvas.
 */
export class PKStrokeReference extends ObjectiveC.NSObject{
    /**
     * Creates a stroke with the line properties, path, transform, and mask that you specify.
     * @paramLabel ink
     * @paramLabel strokePath
     * @paramLabel transform
     * @paramLabel mask
     */
    constructor(ink: PencilKit.PKInk, strokePath: PencilKit.PKStrokePath, transform: CoreFoundation.CGAffineTransform, mask: UIKit.UIBezierPath);
    /**
     * Creates a stroke with the line properties, path, transform, and mask that you specify.
     * @paramLabel ink
     * @paramLabel strokePath
     * @paramLabel transform
     * @paramLabel mask
     * @paramLabel randomSeed
     */
    constructor(ink: PencilKit.PKInk, strokePath: PencilKit.PKStrokePath, transform: CoreFoundation.CGAffineTransform, mask: UIKit.UIBezierPath, randomSeed: Swift.UInt32);
    /**
     * The line properties used to render this stroke.
     */
    ink: PencilKit.PKInk
    /**
     * The affine transform of the stroke after rendering.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * The B-spline path that describes this stroke.
     */
    path: PencilKit.PKStrokePath
    /**
     * The pretransform mask used to clip the rendering of the stroke.
     */
    mask: UIKit.UIBezierPath
    /**
     * The bounds of the rendered stroke, including the width and line properties of the stroke after applying the transform.
     */
    renderBounds: CoreFoundation.CGRect
    /**
     * The range of points in the stroke path reference that intersect the stroke’s mask.
     */
    maskedPathRanges: PencilKit.__PKFloatRange[]
    randomSeed: Swift.UInt32
    /**
     * Creates a stroke with the line properties, path, transform, and mask that you specify.
     */
    constructor();
}