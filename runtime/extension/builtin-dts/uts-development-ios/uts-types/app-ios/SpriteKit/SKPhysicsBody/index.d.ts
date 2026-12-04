import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as SpriteKit from 'SpriteKit';

/**
 * An object that adds physics simulation to a node.
 */
export class SKPhysicsBody extends ObjectiveC.NSObject{
    /**
     * Creates an edge chain from a path.
     * @paramLabel circleOfRadius
     */
    constructor(circleOfRadius: CoreGraphics.CGFloat);
    /**
     * Creates an edge chain from a path.
     * @paramLabel circleOfRadius
     * @paramLabel center
     */
    constructor(circleOfRadius: CoreGraphics.CGFloat, center: CoreFoundation.CGPoint);
    /**
     * Creates an edge chain from a path.
     * @paramLabel rectangleOf
     */
    constructor(rectangleOf: CoreFoundation.CGSize);
    /**
     * Creates an edge chain from a path.
     * @paramLabel rectangleOf
     * @paramLabel center
     */
    constructor(rectangleOf: CoreFoundation.CGSize, center: CoreFoundation.CGPoint);
    /**
     * Creates an edge chain from a path.
     * @paramLabel polygonFrom
     */
    constructor(polygonFrom: CoreGraphics.CGPath);
    /**
     * Creates an edge chain from a path.
     * @paramLabel edgeFrom
     * @paramLabel to
     */
    constructor(edgeFrom: CoreFoundation.CGPoint, to: CoreFoundation.CGPoint);
    /**
     * Creates an edge chain from a path.
     * @paramLabel edgeChainFrom
     */
    constructor(edgeChainFrom: CoreGraphics.CGPath);
    /**
     * Creates an edge chain from a path.
     * @paramLabel edgeLoopFrom
     */
    constructor(edgeLoopFrom: CoreGraphics.CGPath);
    /**
     * Creates an edge chain from a path.
     * @paramLabel edgeLoopFrom
     */
    constructor(edgeLoopFrom: CoreFoundation.CGRect);
    /**
     * Creates an edge chain from a path.
     * @paramLabel texture
     * @paramLabel size
     */
    constructor(texture: SpriteKit.SKTexture, size: CoreFoundation.CGSize);
    /**
     * Creates an edge chain from a path.
     * @paramLabel texture
     * @paramLabel alphaThreshold
     * @paramLabel size
     */
    constructor(texture: SpriteKit.SKTexture, alphaThreshold: Swift.Float, size: CoreFoundation.CGSize);
    /**
     * Creates an edge chain from a path.
     * @paramLabel bodies
     */
    constructor(bodies: SpriteKit.SKPhysicsBody[]);
    /**
     * A Boolean value that indicates whether the physics body is moved by the physics simulation.
     */
    isDynamic: Swift.Bool
    /**
     * A Boolean value that determines whether the physics world uses an iterative collision detection algorithm.
     */
    usesPreciseCollisionDetection: Swift.Bool
    /**
     * A Boolean value that indicates whether the physics body is affected by angular forces and impulses applied to it.
     */
    allowsRotation: Swift.Bool
    /**
     * A Boolean value that indicates whether the physics body’s node is pinned to its parent node.
     */
    pinned: Swift.Bool
    /**
     * A Boolean property that indicates whether the object is at rest within the physics simulation.
     */
    isResting: Swift.Bool
    /**
     * The roughness of the surface of the physics body.
     */
    friction: CoreGraphics.CGFloat
    /**
     * The electrical charge of the physics body.
     */
    charge: CoreGraphics.CGFloat
    /**
     * The bounciness of the physics body.
     */
    restitution: CoreGraphics.CGFloat
    /**
     * A property that reduces the body’s linear velocity.
     */
    linearDamping: CoreGraphics.CGFloat
    /**
     * A property that reduces the body’s rotational velocity. 
     */
    angularDamping: CoreGraphics.CGFloat
    /**
     * The density of the object, in kilograms per square meter.
     */
    density: CoreGraphics.CGFloat
    /**
     * The mass of the body, in kilograms.
     */
    mass: CoreGraphics.CGFloat
    /**
     * The area covered by the body.
     */
    area: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether this physics body is affected by the physics world’s gravity.
     */
    affectedByGravity: Swift.Bool
    /**
     * A mask that defines which categories of physics fields can exert forces on this physics body.
     */
    fieldBitMask: Swift.UInt32
    /**
     * A mask that defines which categories this physics body belongs to.
     */
    categoryBitMask: Swift.UInt32
    /**
     * A mask that defines which categories of physics bodies can collide with this physics body.
     */
    collisionBitMask: Swift.UInt32
    /**
     * A mask that defines which categories of physics bodies cause intersection notifications with this physics body.
     */
    contactTestBitMask: Swift.UInt32
    /**
     * The joints connected to this physics body.
     */
    joints: SpriteKit.SKPhysicsJoint[]
    /**
     * The node that this body is connected to.
     */
    node: SpriteKit.SKNode
    /**
     * The physics body’s velocity vector, measured in meters per second.
     */
    velocity: CoreFoundation.CGVector
    /**
     * The physics body’s angular speed.
     */
    angularVelocity: CoreGraphics.CGFloat
    /**
     * Applies a force to a specific point of a physics body.
     * @paramLabel _
     */
    applyForce(param1: CoreFoundation.CGVector): void;
    /**
     * Applies a force to a specific point of a physics body.
     * @paramLabel _
     * @paramLabel at
     */
    applyForce(param1: CoreFoundation.CGVector, at: CoreFoundation.CGPoint): void;
    /**
     * Applies torque to an object.
     * @paramLabel _
     */
    applyTorque(param1: CoreGraphics.CGFloat): void;
    /**
     * Applies an impulse to a specific point of a physics body.
     * @paramLabel _
     */
    applyImpulse(param1: CoreFoundation.CGVector): void;
    /**
     * Applies an impulse to a specific point of a physics body.
     * @paramLabel _
     * @paramLabel at
     */
    applyImpulse(param1: CoreFoundation.CGVector, at: CoreFoundation.CGPoint): void;
    /**
     * Applies an impulse that imparts angular momentum to an object.
     * @paramLabel _
     */
    applyAngularImpulse(param1: CoreGraphics.CGFloat): void;
    /**
     * The physics bodies that this physics body is in contact with.
     */
    allContactedBodies(): SpriteKit.SKPhysicsBody[];
    /**
     * Creates an edge chain from a path.
     */
    constructor();
}