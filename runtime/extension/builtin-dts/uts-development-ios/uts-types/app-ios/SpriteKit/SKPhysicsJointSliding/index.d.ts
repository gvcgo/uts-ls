import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A joint that allows two physics bodies to slide along an axis. 
 */
export class SKPhysicsJointSliding extends SpriteKit.SKPhysicsJoint{
    /**
     * Creates a new sliding joint.
     * @paramLabel withBodyA
     * @paramLabel bodyB
     * @paramLabel anchor
     * @paramLabel axis
     */
    static joint(withBodyA: SpriteKit.SKPhysicsBody, bodyB: SpriteKit.SKPhysicsBody, anchor: CoreFoundation.CGPoint, axis: CoreFoundation.CGVector): SpriteKit.SKPhysicsJointSliding;
    /**
     * A Boolean value that indicates whether the sliding joint is restricted so that the objects may only slide a finite distance from the initial anchor point.
     */
    shouldEnableLimits: Swift.Bool
    /**
     * The smallest distance allowed for the sliding joint.
     */
    lowerDistanceLimit: CoreGraphics.CGFloat
    /**
     * The largest distance allowed for the sliding joint.
     */
    upperDistanceLimit: CoreGraphics.CGFloat
    constructor();
}