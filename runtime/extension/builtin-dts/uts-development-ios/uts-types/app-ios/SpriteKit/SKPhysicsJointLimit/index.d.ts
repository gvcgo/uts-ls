import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A joint that imposes a maximum distance between two physics bodies, as if they were connected by a rope.
 */
export class SKPhysicsJointLimit extends SpriteKit.SKPhysicsJoint{
    /**
     * The maximum distance allowed between the two physics bodies connected by the limit joint.
     */
    maxLength: CoreGraphics.CGFloat
    /**
     * Creates a new limit joint.
     * @paramLabel withBodyA
     * @paramLabel bodyB
     * @paramLabel anchorA
     * @paramLabel anchorB
     */
    static joint(withBodyA: SpriteKit.SKPhysicsBody, bodyB: SpriteKit.SKPhysicsBody, anchorA: CoreFoundation.CGPoint, anchorB: CoreFoundation.CGPoint): SpriteKit.SKPhysicsJointLimit;
    constructor();
}