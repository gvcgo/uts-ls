import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An immutable graphics path: a mathematical description of shapes or lines to be drawn in a graphics context.
 */
export class CGPath{
    /**
     * Returns a new path equivalent to the results of drawing the path with a solid stroke.
     * @paramLabel dashingWithPhase
     * @paramLabel lengths
     * @paramLabel transform
     */
    copy(dashingWithPhase: CoreGraphics.CGFloat, lengths: CoreGraphics.CGFloat[], transform: CoreFoundation.CGAffineTransform): CoreGraphics.CGPath;
    /**
     * Returns a new path equivalent to the results of drawing the path with a solid stroke.
     * @paramLabel strokingWithWidth
     * @paramLabel lineCap
     * @paramLabel lineJoin
     * @paramLabel miterLimit
     * @paramLabel transform
     */
    copy(strokingWithWidth: CoreGraphics.CGFloat, lineCap: CoreGraphics.CGLineCap, lineJoin: CoreGraphics.CGLineJoin, miterLimit: CoreGraphics.CGFloat, transform: CoreFoundation.CGAffineTransform): CoreGraphics.CGPath;
    /**
     * Returns whether the specified point is interior to the path.
     * @paramLabel _
     * @paramLabel using
     * @paramLabel transform
     */
    contains(param1: CoreFoundation.CGPoint, using: CoreGraphics.CGPathFillRule, transform: CoreFoundation.CGAffineTransform): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    union(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    intersection(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    subtracting(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    symmetricDifference(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    lineSubtracting(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    lineIntersection(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel using
     */
    normalized(using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath;
    /**
     * @paramLabel threshold
     */
    flattened(threshold: CoreGraphics.CGFloat): CoreGraphics.CGPath;
    /**
     * @paramLabel _
     * @paramLabel using
     */
    intersects(param1: CoreGraphics.CGPath, using: CoreGraphics.CGPathFillRule): Swift.Bool;
    /**
     * @paramLabel using
     */
    componentsSeparated(using: CoreGraphics.CGPathFillRule): CoreGraphics.CGPath[];
    /**
     * Returns the Core Foundation type identifier for Core Graphics paths.
     */
    static typeID: Swift.UInt
    /**
     * Returns a new path equivalent to the results of drawing the path with a solid stroke.
     */
    copy(): CoreGraphics.CGPath;
    /**
     * Returns a new path equivalent to the results of drawing the path with a solid stroke.
     * @paramLabel using
     */
    copy(using: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>): CoreGraphics.CGPath;
    /**
     * Creates a mutable copy of a graphics path transformed by a transformation matrix.
     */
    mutableCopy(): CoreGraphics.CGMutablePath;
    /**
     * Creates a mutable copy of a graphics path transformed by a transformation matrix.
     * @paramLabel using
     */
    mutableCopy(using: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>): CoreGraphics.CGMutablePath;
    /**
     * Create an immutable path of a rounded rectangle.
     * @paramLabel rect
     * @paramLabel transform
     */
    constructor(rect: CoreFoundation.CGRect, transform: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>);
    /**
     * Create an immutable path of a rounded rectangle.
     * @paramLabel ellipseIn
     * @paramLabel transform
     */
    constructor(ellipseIn: CoreFoundation.CGRect, transform: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>);
    /**
     * Create an immutable path of a rounded rectangle.
     * @paramLabel roundedRect
     * @paramLabel cornerWidth
     * @paramLabel cornerHeight
     * @paramLabel transform
     */
    constructor(roundedRect: CoreFoundation.CGRect, cornerWidth: CoreGraphics.CGFloat, cornerHeight: CoreGraphics.CGFloat, transform: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>);
    /**
     * Indicates whether or not a graphics path is empty.
     */
    isEmpty: Swift.Bool
    /**
     * Indicates whether or not a graphics path represents a rectangle.
     * @paramLabel _
     */
    isRect(param1: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>): Swift.Bool;
    /**
     * Returns the current point in a graphics path.
     */
    currentPoint: CoreFoundation.CGPoint
    /**
     * Returns the bounding box containing all points in a graphics path.
     */
    boundingBox: CoreFoundation.CGRect
    /**
     * Returns the bounding box of a graphics path.
     */
    boundingBoxOfPath: CoreFoundation.CGRect
    /**
     * For each element in a graphics path, calls a custom applier function.
     * @paramLabel info
     * @paramLabel function
     */
    apply(info: Swift.UnsafeMutableRawPointer, _function: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<CoreGraphics.CGPathElement>])=> void): void;
    /**
     * @paramLabel _
     */
    applyWithBlock(param1: (param0: (Swift.UnsafePointer<CoreGraphics.CGPathElement>))=> void): void;
}