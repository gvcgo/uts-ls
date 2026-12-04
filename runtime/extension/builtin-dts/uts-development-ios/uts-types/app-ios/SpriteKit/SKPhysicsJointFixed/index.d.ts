import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A joint that fuses two physics bodies together at a reference point.
 */
export class SKPhysicsJointFixed extends SpriteKit.SKPhysicsJoint{
    /**
     * Creates a new fixed joint.
     * @paramLabel withBodyA
     * @paramLabel bodyB
     * @paramLabel anchor
     */
    static joint(withBodyA: SpriteKit.SKPhysicsBody, bodyB: SpriteKit.SKPhysicsBody, anchor: CoreFoundation.CGPoint): SpriteKit.SKPhysicsJointFixed;
    constructor();
}