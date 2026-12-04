import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A joint that pins together two physics bodies, allowing independent rotation. 
 */
export class SKPhysicsJointPin extends SpriteKit.SKPhysicsJoint{
    /**
     * Creates a new pin joint.
     * @paramLabel withBodyA
     * @paramLabel bodyB
     * @paramLabel anchor
     */
    static joint(withBodyA: SpriteKit.SKPhysicsBody, bodyB: SpriteKit.SKPhysicsBody, anchor: CoreFoundation.CGPoint): SpriteKit.SKPhysicsJointPin;
    /**
     * A Boolean value that indicates whether the pin joint’s rotation is limited to a specific range of values. 
     */
    shouldEnableLimits: Swift.Bool
    /**
     * The smallest angle allowed for the pin joint, in radians.
     */
    lowerAngleLimit: CoreGraphics.CGFloat
    /**
     * The largest angle allowed for the pin joint, in radians.
     */
    upperAngleLimit: CoreGraphics.CGFloat
    /**
     * The resistance applied by the pin joint to spinning around the anchor point.
     */
    frictionTorque: CoreGraphics.CGFloat
    /**
     * The speed, in radians per second, at which the physics bodies are driven around the pin joint. 
     */
    rotationSpeed: CoreGraphics.CGFloat
    constructor();
}