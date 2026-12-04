import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A joint that simulates a spring connecting two physics bodies. 
 */
export class SKPhysicsJointSpring extends SpriteKit.SKPhysicsJoint{
    /**
     * Creates a new spring joint.
     * @paramLabel withBodyA
     * @paramLabel bodyB
     * @paramLabel anchorA
     * @paramLabel anchorB
     */
    static joint(withBodyA: SpriteKit.SKPhysicsBody, bodyB: SpriteKit.SKPhysicsBody, anchorA: CoreFoundation.CGPoint, anchorB: CoreFoundation.CGPoint): SpriteKit.SKPhysicsJointSpring;
    /**
     * Defines how the spring’s motion should be damped due to the forces of friction.
     */
    damping: CoreGraphics.CGFloat
    /**
     * Defines the frequency or stiffness characteristics of the spring.
     */
    frequency: CoreGraphics.CGFloat
    constructor();
}