export * from "./Element"

import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * The outline of a 2D shape.
 */
export class Path{
    /**
     * Creates a path as the given rounded rectangle.
     */
    constructor();
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGPath);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGMutablePath);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CGRect);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel roundedRect
     * @paramLabel cornerSize
     * @paramLabel style
     */
    constructor(roundedRect: CoreFoundation.CGRect, cornerSize: CoreFoundation.CGSize, style: SwiftUI.RoundedCornerStyle);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel roundedRect
     * @paramLabel cornerRadius
     * @paramLabel style
     */
    constructor(roundedRect: CoreFoundation.CGRect, cornerRadius: CoreGraphics.CGFloat, style: SwiftUI.RoundedCornerStyle);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel ellipseIn
     */
    constructor(ellipseIn: CoreFoundation.CGRect);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel _
     */
    constructor(param1: (param0: (SwiftUI.Path))=> void);
    /**
     * Creates a path as the given rounded rectangle.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * A description of the path that may be used to recreate the path
 
via 
.
     */
    description: Swift.String
    /**
     * An immutable path representing the elements in the path.
     */
    cgPath: CoreGraphics.CGPath
    /**
     * A Boolean value indicating whether the path contains zero elements.
     */
    isEmpty: Swift.Bool
    /**
     * A rectangle containing all path segments.
     */
    boundingRect: CoreFoundation.CGRect
    /**
     * Returns true if the path contains a specified point.
     * @paramLabel _
     * @paramLabel eoFill
     */
    contains(param1: CoreFoundation.CGPoint, eoFill: Swift.Bool): Swift.Bool;
    /**
     * Calls 
 with each element in the path.
     * @paramLabel _
     */
    forEach(param1: (param0: (SwiftUI.Path.Element))=> void): void;
    /**
     * Returns a stroked copy of the path using 
 to define how the
 
stroked outline is created.
     * @paramLabel _
     */
    strokedPath(param1: SwiftUI.StrokeStyle): SwiftUI.Path;
    /**
     * Returns a partial copy of the path.
     * @paramLabel from
     * @paramLabel to
     */
    trimmedPath(from: CoreGraphics.CGFloat, to: CoreGraphics.CGFloat): SwiftUI.Path;
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * Begins a new subpath at the specified point.
     * @paramLabel to
     */
    move(to: CoreFoundation.CGPoint): void;
    /**
     * Appends a straight line segment from the current point to the specified
 
point.
     * @paramLabel to
     */
    addLine(to: CoreFoundation.CGPoint): void;
    /**
     * Adds a quadratic Bézier curve to the path, with the specified end point
 
and control point.
     * @paramLabel to
     * @paramLabel control
     */
    addQuadCurve(to: CoreFoundation.CGPoint, control: CoreFoundation.CGPoint): void;
    /**
     * Adds a cubic Bézier curve to the path, with the specified end point and
 
control points.
     * @paramLabel to
     * @paramLabel control1
     * @paramLabel control2
     */
    addCurve(to: CoreFoundation.CGPoint, control1: CoreFoundation.CGPoint, control2: CoreFoundation.CGPoint): void;
    /**
     * Closes and completes the current subpath.
     */
    closeSubpath(): void;
    /**
     * Adds a rectangular subpath to the path.
     * @paramLabel _
     * @paramLabel transform
     */
    addRect(param1: CoreFoundation.CGRect, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a rounded rectangle to the path.
     * @paramLabel in
     * @paramLabel cornerSize
     * @paramLabel style
     * @paramLabel transform
     */
    addRoundedRect(_in: CoreFoundation.CGRect, cornerSize: CoreFoundation.CGSize, style: SwiftUI.RoundedCornerStyle, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an ellipse to the path.
     * @paramLabel in
     * @paramLabel transform
     */
    addEllipse(_in: CoreFoundation.CGRect, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a sequence of rectangular subpaths to the path.
     * @paramLabel _
     * @paramLabel transform
     */
    addRects(param1: CoreFoundation.CGRect[], transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds a sequence of connected straight-line segments to the path.
     * @paramLabel _
     */
    addLines(param1: CoreFoundation.CGPoint[]): void;
    /**
     * Adds an arc of a circle to the path, specified with a radius and a
 
difference in angle.
     * @paramLabel center
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel delta
     * @paramLabel transform
     */
    addRelativeArc(center: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: SwiftUI.Angle, delta: SwiftUI.Angle, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an arc of a circle to the path, specified with a radius and two
 
tangent lines.
     * @paramLabel center
     * @paramLabel radius
     * @paramLabel startAngle
     * @paramLabel endAngle
     * @paramLabel clockwise
     * @paramLabel transform
     */
    addArc(center: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle, clockwise: Swift.Bool, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Adds an arc of a circle to the path, specified with a radius and two
 
tangent lines.
     * @paramLabel tangent1End
     * @paramLabel tangent2End
     * @paramLabel radius
     * @paramLabel transform
     */
    addArc(tangent1End: CoreFoundation.CGPoint, tangent2End: CoreFoundation.CGPoint, radius: CoreGraphics.CGFloat, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Appends a copy of the given path to this path.
     * @paramLabel _
     * @paramLabel transform
     */
    addPath(param1: SwiftUI.Path, transform: CoreFoundation.CGAffineTransform): void;
    /**
     * Returns the last point in the path, or nil if the path contains
 
no points.
     */
    currentPoint: CoreFoundation.CGPoint
    /**
     * Returns a path constructed by applying the transform to all points of
 
the path.
     * @paramLabel _
     */
    applying(param1: CoreFoundation.CGAffineTransform): SwiftUI.Path;
    /**
     * Returns a path constructed by translating 
 by 
.
     * @paramLabel dx
     * @paramLabel dy
     */
    offsetBy(dx: CoreGraphics.CGFloat, dy: CoreGraphics.CGFloat): SwiftUI.Path;
}