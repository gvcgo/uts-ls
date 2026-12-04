import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * The abstract superclass for objects that connect physics bodies.
 */
export class SKPhysicsJoint extends ObjectiveC.NSObject{
    /**
     * The first body connected by the joint.
     */
    bodyA: SpriteKit.SKPhysicsBody
    /**
     * The second body connected by the joint.
     */
    bodyB: SpriteKit.SKPhysicsBody
    /**
     * The instantaneous reaction force, in newtons, currently being directed at the anchor point.
     */
    reactionForce: CoreFoundation.CGVector
    /**
     * Instantaneous reaction torque, in newton-meters,  currently being directed at the anchor point.
     */
    reactionTorque: CoreGraphics.CGFloat
    constructor();
}