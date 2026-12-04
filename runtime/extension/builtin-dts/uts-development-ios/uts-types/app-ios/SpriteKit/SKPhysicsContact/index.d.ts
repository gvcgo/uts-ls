import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A description of the contact between two physics bodies. 
 */
export class SKPhysicsContact extends ObjectiveC.NSObject{
    /**
     * The first body in the contact.
     */
    bodyA: SpriteKit.SKPhysicsBody
    /**
     * The second body in the contact.
     */
    bodyB: SpriteKit.SKPhysicsBody
    /**
     * The contact point between the two physics bodies, in scene coordinates.
     */
    contactPoint: CoreFoundation.CGPoint
    /**
     * The normal vector specifying the direction of the collision.
     */
    contactNormal: CoreFoundation.CGVector
    /**
     * The impulse that specifies how hard these two bodies struck each other in Newton-seconds.
     */
    collisionImpulse: CoreGraphics.CGFloat
    constructor();
}