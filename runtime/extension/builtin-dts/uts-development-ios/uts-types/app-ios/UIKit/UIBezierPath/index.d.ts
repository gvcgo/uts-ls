import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A path that consists of straight and curved line segments that you can render in your custom views. 
 */
export class UIBezierPath extends ObjectiveC.NSObject{
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel rect
     */
    constructor(rect: CoreFoundation.CGRect);
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel ovalIn
     */
    constructor(ovalIn: CoreFoundation.CGRect);
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel roundedRect
     * @paramLabel cornerRadius
     */
    constructor(roundedRect: CoreFoundation.CGRect, cornerRadius: CoreGraphics.CGFloat);
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel roundedRect
     * @paramLabel byRoundingCorners
     * @paramLabel cornerRadii
     */
    constructor(roundedRect: CoreFoundation.CGRect, byRoundingCorners: UIKit.UIRectCorner, cornerRadii: CoreFoundation.CGSize);
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel arcCenter
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel endAngle
     * @paramLabel clockwise
     */
    constructor(arcCenter: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: CoreGraphics.CGFloat, endAngle: CoreGraphics.CGFloat, clockwise: Swift.Bool);
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel cgPath
     */
    constructor(cgPath: CoreGraphics.CGPath);
    /**
     * Creates a Bézier path object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a Bézier path object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The Core Graphics representation of the path.
     */
    cgPath: CoreGraphics.CGPath
    /**
     * Moves the path’s current point to the specified location.
     * @paramLabel to
     */
    move(to: CoreFoundation.CGPoint): void;
    /**
     * Appends a straight line to the path.
     * @paramLabel to
     */
    addLine(to: CoreFoundation.CGPoint): void;
    /**
     * Appends a cubic Bézier curve to the path.
     * @paramLabel to
     * @paramLabel controlPoint1
     * @paramLabel controlPoint2
     */
    addCurve(to: CoreFoundation.CGPoint, controlPoint1: CoreFoundation.CGPoint, controlPoint2: CoreFoundation.CGPoint): void;
    /**
     * Appends a quadratic Bézier curve to the path.
     * @paramLabel to
     * @paramLabel controlPoint
     */
    addQuadCurve(to: CoreFoundation.CGPoint, controlPoint: CoreFoundation.CGPoint): void;
    /**
     * Appends an arc to the path.
     * @paramLabel withCenter
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel endAngle
     * @paramLabel clockwise
     */
    addArc(withCenter: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: CoreGraphics.CGFloat, endAngle: CoreGraphics.CGFloat, clockwise: Swift.Bool): void;
    /**
     * Closes the most recent subpath.
     */
    close(): void;
    /**
     * Removes all points from the path, effectively deleting all subpaths.
     */
    removeAllPoints(): void;
    /**
     * Appends the contents of the specified path object to the path.
     * @paramLabel _
     */
    append(param1: UIKit.UIBezierPath): void;
    /**
     * Creates and returns a new Bézier path object with the reversed contents of the current path.
     */
    reversing(): UIKit.UIBezierPath;
    /**
     * Transforms all points in the path using the specified affine transform matrix.
     * @paramLabel _
     */
    apply(param1: CoreFoundation.CGAffineTransform): void;
    /**
     * A Boolean value that indicates whether the path has any valid elements.
     */
    isEmpty: Swift.Bool
    /**
     * The bounding rectangle of the path.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The current point in the graphics path.
     */
    currentPoint: CoreFoundation.CGPoint
    /**
     * Returns a Boolean value that indicates whether the specified point is within the region that the path encloses.
     * @paramLabel _
     */
    contains(param1: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * The line width of the path.
     */
    lineWidth: CoreGraphics.CGFloat
    /**
     * The shape of the endpoints of a stroked path.
     */
    lineCapStyle: CoreGraphics.CGLineCap
    /**
     * The shape of the joints between connected segments of a stroked path.
     */
    lineJoinStyle: CoreGraphics.CGLineJoin
    /**
     * The limiting value that helps avoid spikes at junctions between connected line segments.
     */
    miterLimit: CoreGraphics.CGFloat
    /**
     * The factor that determines the rendering accuracy for curved path segments.
     */
    flatness: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the even-odd winding rule is in use for drawing paths.
     */
    usesEvenOddFillRule: Swift.Bool
    /**
     * Sets the line-stroking pattern for the path.
     * @paramLabel _
     * @paramLabel count
     * @paramLabel phase
     */
    setLineDash(param1: Swift.UnsafePointer<CoreGraphics.CGFloat>, count: Swift.Int, phase: CoreGraphics.CGFloat): void;
    /**
     * Retrieves the line-stroking pattern for the path.
     * @paramLabel _
     * @paramLabel count
     * @paramLabel phase
     */
    getLineDash(param1: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, count: Swift.UnsafeMutablePointer<Swift.Int>, phase: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): void;
    /**
     * Uses the specified blend mode and transparency values to paint the region that the path encloses.
     */
    fill(): void;
    /**
     * Draws a line along the path using the specified blend mode and transparency values.
     */
    stroke(): void;
    /**
     * Uses the specified blend mode and transparency values to paint the region that the path encloses.
     * @paramLabel with
     * @paramLabel alpha
     */
    fill(_with: CoreGraphics.CGBlendMode, alpha: CoreGraphics.CGFloat): void;
    /**
     * Draws a line along the path using the specified blend mode and transparency values.
     * @paramLabel with
     * @paramLabel alpha
     */
    stroke(_with: CoreGraphics.CGBlendMode, alpha: CoreGraphics.CGFloat): void;
    /**
     * Uses the clipping path of the current graphics context to intersect the region that the path encloses, and makes the resulting shape the current clipping path.
     */
    addClip(): void;
}