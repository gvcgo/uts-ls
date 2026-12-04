import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A node that applies physics effects to nearby nodes.
 */
export class SKFieldNode extends SpriteKit.SKNode{
    /**
     * The area (relative to the node’s origin) that the field affects.
     */
    region: SpriteKit.SKRegion
    /**
     * The strength of the field.
     */
    strength: Swift.Float
    /**
     * The exponent that defines the rate of decay for the strength of the field as the distance increases between the node and the physics body being affected. 
     */
    falloff: Swift.Float
    /**
     * The minimum value for distance-based effects.
     */
    minimumRadius: Swift.Float
    /**
     * A Boolean value that indicates whether the field is active.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the field node should override all other field nodes that might otherwise affect physics bodies.
     */
    isExclusive: Swift.Bool
    /**
     * A mask that defines which categories this field belongs to.
     */
    categoryBitMask: Swift.UInt32
    /**
     * The direction of a velocity field node.
     */
    direction: Swift.SIMD3<Swift.Float>
    /**
     * The smoothness of the noise used to generate the forces.
     */
    smoothness: Swift.Float
    /**
     * The rate at which a noise or turbulence field node changes.
     */
    animationSpeed: Swift.Float
    /**
     * A normal texture that specifies the velocities at different points in a velocity field node.
     */
    texture: SpriteKit.SKTexture
    /**
     * Creates a field node that applies a force that resists the motion of physics bodies.
     */
    static dragField(): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that applies a perpendicular force to physics bodies.
     */
    static vortexField(): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that accelerates physics bodies toward the field node.
     */
    static radialGravityField(): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that accelerates physics bodies in a specific direction.
     * @paramLabel withVector
     */
    static linearGravityField(withVector: Swift.SIMD3<Swift.Float>): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that gives physics bodies a constant velocity.
     * @paramLabel withVector
     */
    static velocityField(withVector: Swift.SIMD3<Swift.Float>): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that gives physics bodies a constant velocity.
     * @paramLabel with
     */
    static velocityField(_with: SpriteKit.SKTexture): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that applies a randomized acceleration to physics bodies.
     * @paramLabel withSmoothness
     * @paramLabel animationSpeed
     */
    static noiseField(withSmoothness: CoreGraphics.CGFloat, animationSpeed: CoreGraphics.CGFloat): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that applies a randomized acceleration to physics bodies. 
     * @paramLabel withSmoothness
     * @paramLabel animationSpeed
     */
    static turbulenceField(withSmoothness: CoreGraphics.CGFloat, animationSpeed: CoreGraphics.CGFloat): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that applies a spring-like force that pulls physics bodies toward the field node.
     */
    static springField(): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that applies an electrical force proportional to the electrical charge of physics bodies. 
     */
    static electricField(): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that applies a magnetic force based on the velocity and electrical charge of the physics bodies. 
     */
    static magneticField(): SpriteKit.SKFieldNode;
    /**
     * Creates a field node that calculates and applies a custom force to the physics body.
     * @paramLabel evaluationBlock
     */
    static customField(evaluationBlock: (param0: [Swift.SIMD3<Swift.Float>, Swift.SIMD3<Swift.Float>, Swift.Float, Swift.Float, Swift.Double])=> Swift.SIMD3<Swift.Float>): SpriteKit.SKFieldNode;
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}