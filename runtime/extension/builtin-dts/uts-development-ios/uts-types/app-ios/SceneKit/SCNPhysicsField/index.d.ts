import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object that applies forces, such as gravitation, electromagnetism, and turbulence, to physics bodies within a certain area of effect. 
 */
export class SCNPhysicsField extends ObjectiveC.NSObject{
    /**
     * A multiplier for the force that the field applies to objects in its area of effect.
     */
    strength: CoreGraphics.CGFloat
    /**
     * An exponent that determines how the field’s strength diminishes with distance.
     */
    falloffExponent: CoreGraphics.CGFloat
    /**
     * The minimum value for distance-based effects.
     */
    minimumDistance: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether the field’s effect is enabled.
     */
    isActive: Swift.Bool
    /**
     * A Boolean value that determines whether the field overrides other fields whose areas of effect it overlaps.
     */
    isExclusive: Swift.Bool
    /**
     * A location marking the end of the field’s area of effect.
     */
    halfExtent: SceneKit.SCNVector3
    /**
     * A Boolean value that determines whether the field’s area of effect is shaped like a box or ellipsoid.
     */
    usesEllipsoidalExtent: Swift.Bool
    /**
     * The area affected by the field, either inside or outside its region.
     */
    scope: SceneKit.SCNPhysicsFieldScope
    /**
     * The offset of the field’s center within its area of effect.
     */
    offset: SceneKit.SCNVector3
    /**
     * The field’s directional axis.
     */
    direction: SceneKit.SCNVector3
    /**
     * A mask that defines which categories this physics field belongs to.
     */
    categoryBitMask: Swift.Int
    /**
     * Creates a field that slows any object in its area of effect with a force proportional to the object’s velocity.
     */
    static drag(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field whose forces circulate around an axis.
     */
    static vortex(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that accelerates objects toward its center.
     */
    static radialGravity(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that accelerates objects in a specific direction.
     */
    static linearGravity(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that applies random forces to objects in its area of effect.
     * @paramLabel smoothness
     * @paramLabel animationSpeed
     */
    static noiseField(smoothness: CoreGraphics.CGFloat, animationSpeed: CoreGraphics.CGFloat): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that applies random forces to objects in its area of effect, with magnitudes proportional to those objects’ velocities.
     * @paramLabel smoothness
     * @paramLabel animationSpeed
     */
    static turbulenceField(smoothness: CoreGraphics.CGFloat, animationSpeed: CoreGraphics.CGFloat): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that pulls objects toward its center with a spring-like force.
     */
    static spring(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that attracts or repels objects based on their electrical charge and on their distance from the field’s center.
     */
    static electric(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that attracts or repels objects based on their electrical charge, velocity, and distance from the field’s axis.
     */
    static magnetic(): SceneKit.SCNPhysicsField;
    /**
     * Creates a field that runs the specified block to determine the force a field applies to each object in its area of effect.
     * @paramLabel evaluationBlock
     */
    static customField(evaluationBlock: (param0: [SceneKit.SCNVector3, SceneKit.SCNVector3, Swift.Float, Swift.Float, Swift.Double])=> SceneKit.SCNVector3): SceneKit.SCNPhysicsField;
    constructor();
}