import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SpriteKit from 'SpriteKit';

/**
 * A mathematical shape that can be stroked or filled. 
 */
export class SKShapeNode extends SpriteKit.SKNode{
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel path
     */
    constructor(path: CoreGraphics.CGPath);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel path
     * @paramLabel centered
     */
    constructor(path: CoreGraphics.CGPath, centered: Swift.Bool);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel rect
     */
    constructor(rect: CoreFoundation.CGRect);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel rectOf
     */
    constructor(rectOf: CoreFoundation.CGSize);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel rect
     * @paramLabel cornerRadius
     */
    constructor(rect: CoreFoundation.CGRect, cornerRadius: CoreGraphics.CGFloat);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel rectOf
     * @paramLabel cornerRadius
     */
    constructor(rectOf: CoreFoundation.CGSize, cornerRadius: CoreGraphics.CGFloat);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel circleOfRadius
     */
    constructor(circleOfRadius: CoreGraphics.CGFloat);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel ellipseIn
     */
    constructor(ellipseIn: CoreFoundation.CGRect);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel ellipseOf
     */
    constructor(ellipseOf: CoreFoundation.CGSize);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel points
     * @paramLabel count
     */
    constructor(points: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>, count: Swift.Int);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel splinePoints
     * @paramLabel count
     */
    constructor(splinePoints: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>, count: Swift.Int);
    /**
     * The path that defines the shape.
     */
    path: CoreGraphics.CGPath
    /**
     * The color used to stroke the shape.
     */
    strokeColor: UIKit.UIColor
    /**
     * The color used to fill the shape.
     */
    fillColor: UIKit.UIColor
    /**
     * The blend mode used to blend the shape into the parent’s framebuffer.
     */
    blendMode: SpriteKit.SKBlendMode
    /**
     * A Boolean value that determines whether the stroked path is smoothed when drawn.
     */
    isAntialiased: Swift.Bool
    /**
     * The width used to stroke the path.
     */
    lineWidth: CoreGraphics.CGFloat
    /**
     * A glow that extends outward from the stroked line.
     */
    glowWidth: CoreGraphics.CGFloat
    /**
     * The style used to render the endpoints of the stroked portion of the shape node.
     */
    lineCap: CoreGraphics.CGLineCap
    /**
     * The junction type used when the stroked portion of the shape node is rendered.
     */
    lineJoin: CoreGraphics.CGLineJoin
    /**
     * The miter limit to use when the line is stroked using a miter join style.
     */
    miterLimit: CoreGraphics.CGFloat
    /**
     * The length of the line defined by the shape node.
     */
    lineLength: CoreGraphics.CGFloat
    /**
     * The texture used to fill the shape.
     */
    fillTexture: SpriteKit.SKTexture
    /**
     * A custom shader used to determine the color of the filled portion of the shape node.
     */
    fillShader: SpriteKit.SKShader
    /**
     * The texture used to stroke the shape.
     */
    strokeTexture: SpriteKit.SKTexture
    /**
     * A custom shader used to determine the color of the stroked portion of the shape node.
     */
    strokeShader: SpriteKit.SKShader
    /**
     * The values of each attribute associated with the node's attached shader.
     */
    attributeValues: 
    /**
     * The value of a shader attribute.
     * @paramLabel forAttributeNamed
     */
    value(forAttributeNamed: Swift.String): SpriteKit.SKAttributeValue;
    /**
     * Sets an attribute value for an attached shader.
     * @paramLabel _
     * @paramLabel forAttribute
     */
    setValue(param1: SpriteKit.SKAttributeValue, forAttribute: Swift.String): void;
    /**
     * Creates a shape node from a series of spline points.
     */
    constructor();
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Creates a shape node from a series of spline points.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
    /**
     * A custom playground quick look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}