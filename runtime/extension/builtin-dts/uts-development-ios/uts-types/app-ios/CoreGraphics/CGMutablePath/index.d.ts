import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A mutable graphics path: a mathematical description of shapes or lines to be drawn in a graphics context.
 */
export class CGMutablePath extends CoreGraphics.CGPath{
    /**
     * Creates a mutable graphics path.
     */
    constructor();
    /**
     * @paramLabel transform
     * @paramLabel rect
     * @paramLabel cornerWidth
     * @paramLabel cornerHeight
     */
    __addRoundedRect(transform: Swift.UnsafePointer<CoreFoundation.CGAffineTransform>, rect: CoreFoundation.CGRect, cornerWidth: CoreGraphics.CGFloat, cornerHeight: CoreGraphics.CGFloat): void;
    /**
     * Closes and completes a subpath in a mutable graphics path.
     */
    closeSubpath(): void;
    /**
     * Adds a subpath to the path, in the shape of a rectangle with rounded corners.
     * @paramLabel in
     * @paramLabel cornerWidth
     * @paramLabel cornerHeight
     * @paramLabel transform
     */
    addRoundedRect(_in: CoreFoundation.CGRect, cornerWidth: CoreGraphics.CGFloat, cornerHeight: CoreGraphics.CGFloat, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Begins a new subpath at the specified point.
     * @paramLabel to
     * @paramLabel transform
     */
    move(to: CoreFoundation.CGPoint, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Appends a straight line segment from the current point to the specified point.
     * @paramLabel to
     * @paramLabel transform
     */
    addLine(to: CoreFoundation.CGPoint, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a quadratic Bézier curve to the path, with the specified end point and control point.
     * @paramLabel to
     * @paramLabel control
     * @paramLabel transform
     */
    addQuadCurve(to: CoreFoundation.CGPoint, control: CoreFoundation.CGPoint, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a cubic Bézier curve to the path, with the specified end point and control points.
     * @paramLabel to
     * @paramLabel control1
     * @paramLabel control2
     * @paramLabel transform
     */
    addCurve(to: CoreFoundation.CGPoint, control1: CoreFoundation.CGPoint, control2: CoreFoundation.CGPoint, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a rectangular subpath to the path.
     * @paramLabel _
     * @paramLabel transform
     */
    addRect(param1: CoreFoundation.CGRect, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a set of rectangular subpaths to the path.
     * @paramLabel _
     * @paramLabel transform
     */
    addRects(param1: CoreFoundation.CGRect[], transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a sequence of connected straight-line segments to the path.
     * @paramLabel between
     * @paramLabel transform
     */
    addLines(between: CoreFoundation.CGPoint[], transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an ellipse that fits inside the specified rectangle.
     * @paramLabel in
     * @paramLabel transform
     */
    addEllipse(_in: CoreFoundation.CGRect, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an arc of a circle to the path, specified with a radius and a difference in angle.
     * @paramLabel center
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel delta
     * @paramLabel transform
     */
    addRelativeArc(center: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: CoreGraphics.CGFloat, delta: CoreGraphics.CGFloat, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an arc of a circle to the path, specified with a radius and two tangent lines.
     * @paramLabel center
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel endAngle
     * @paramLabel clockwise
     * @paramLabel transform
     */
    addArc(center: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: CoreGraphics.CGFloat, endAngle: CoreGraphics.CGFloat, clockwise: Swift.Bool, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an arc of a circle to the path, specified with a radius and two tangent lines.
     * @paramLabel tangent1End
     * @paramLabel tangent2End
     * @paramLabel radius
     * @paramLabel transform
     */
    addArc(tangent1End: CoreFoundation.CGPoint, tangent2End: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Appends another path object to the path.
     * @paramLabel _
     * @paramLabel transform
     */
    addPath(param1: CoreGraphics.CGPath, transform: CoreFoundation.CGAffineTransform): void;
}