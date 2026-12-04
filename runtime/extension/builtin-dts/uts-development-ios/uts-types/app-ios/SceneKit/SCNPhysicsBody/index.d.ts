import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * The physics simulation attributes attached to a scene graph node. 
 */
export class SCNPhysicsBody extends ObjectiveC.NSObject{
    static static(): SCNPhysicsBody;
    /**
     * Creates a physics body that can be affected by forces and collisions.
     */
    static dynamic(): SCNPhysicsBody;
    /**
     * Creates a physics body that is unaffected by forces or collisions but that can cause collisions affecting other bodies when moved.
     */
    static kinematic(): SCNPhysicsBody;
    /**
     * Creates a physics body with the specified type and shape.
     * @paramLabel type
     * @paramLabel shape
     */
    constructor(type: SceneKit.SCNPhysicsBodyType, shape: SceneKit.SCNPhysicsShape);
    /**
     * A constant that determines how the physics body responds to forces and collisions.
     */
    type: SceneKit.SCNPhysicsBodyType
    /**
     * The mass of the body, in kilograms.
     */
    mass: CoreGraphics.CGFloat
    /**
     * The body’s moment of inertia, expressed in the local coordinate system of the node that contains the body.
     */
    momentOfInertia: SceneKit.SCNVector3
    /**
     * A Boolean value that determines whether SceneKit automatically calculates the body’s moment of inertia or allows setting a custom value.
     */
    usesDefaultMomentOfInertia: Swift.Bool
    /**
     * The electric charge of the body, in coulombs.
     */
    charge: CoreGraphics.CGFloat
    /**
     * The body’s resistance to sliding motion.
     */
    friction: CoreGraphics.CGFloat
    /**
     * A factor that determines how much kinetic energy the body loses or gains in collisions.
     */
    restitution: CoreGraphics.CGFloat
    /**
     * The body’s resistance to rolling motion.
     */
    rollingFriction: CoreGraphics.CGFloat
    /**
     * An object that defines the solid volume of the physics body for use in collision detection.
     */
    physicsShape: SceneKit.SCNPhysicsShape
    /**
     * A Boolean value that indicates whether the physics body is at rest.
     */
    isResting: Swift.Bool
    /**
     * A Boolean value that specifies whether SceneKit can automatically mark the physics body at rest.
     */
    allowsResting: Swift.Bool
    /**
     * A vector describing both the current speed (in meters per second) and direction of motion of the physics body.
     */
    velocity: SceneKit.SCNVector3
    /**
     * A vector describing both the current rotation axis and rotational speed (in radians per second) of the physics body.
     */
    angularVelocity: SceneKit.SCNVector4
    /**
     * A factor that reduces the body’s linear velocity.
     */
    damping: CoreGraphics.CGFloat
    /**
     * A factor that reduces the body’s angular velocity.
     */
    angularDamping: CoreGraphics.CGFloat
    /**
     * A multiplier affecting how SceneKit applies translations computed by the physics simulation to the node containing the physics body.
     */
    velocityFactor: SceneKit.SCNVector3
    /**
     * A multiplier affecting how SceneKit applies rotations computed by the physics simulation to the node containing the physics body.
     */
    angularVelocityFactor: SceneKit.SCNVector3
    /**
     * A mask that defines which categories this physics body belongs to.
     */
    categoryBitMask: Swift.Int
    /**
     * A mask that defines which categories of physics bodies can collide with this physics body.
     */
    collisionBitMask: Swift.Int
    /**
     * A mask that defines which categories of bodies cause intersection notifications with this physics body.
     */
    contactTestBitMask: Swift.Int
    /**
     * A Boolean value that determines whether the constant gravity of a scene accelerates the body.
     */
    isAffectedByGravity: Swift.Bool
    /**
     * Applies a force or impulse to the body at a specific point.
     * @paramLabel _
     * @paramLabel asImpulse
     */
    applyForce(param1: SceneKit.SCNVector3, asImpulse: Swift.Bool): void;
    /**
     * Applies a force or impulse to the body at a specific point.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel asImpulse
     */
    applyForce(param1: SceneKit.SCNVector3, at: SceneKit.SCNVector3, asImpulse: Swift.Bool): void;
    /**
     * Applies a net torque or a change in angular momentum to the body.
     * @paramLabel _
     * @paramLabel asImpulse
     */
    applyTorque(param1: SceneKit.SCNVector4, asImpulse: Swift.Bool): void;
    /**
     * Cancels all continuous forces and torques acting on the physics body during the current simulation step.
     */
    clearAllForces(): void;
    /**
     * Updates the position and orientation of a body in the physics simulation to match that of the node to which the body is attached.
     */
    resetTransform(): void;
    /**
     * Tells SceneKit whether to treat the body as currently being in motion.
     * @paramLabel _
     */
    setResting(param1: Swift.Bool): void;
    /**
     * The minimum distance the body must travel for SceneKit to apply a more precise (but more costly) algorithm to detect contacts with other bodies.
     */
    continuousCollisionDetectionThreshold: CoreGraphics.CGFloat
    /**
     * The position of the body’s center of mass relative to its local coordinate origin.
     */
    centerOfMassOffset: SceneKit.SCNVector3
    linearRestingThreshold: CoreGraphics.CGFloat
    angularRestingThreshold: CoreGraphics.CGFloat
    /**
     * Creates a physics body with the specified type and shape.
     */
    constructor();
}