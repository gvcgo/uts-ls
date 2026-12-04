import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * Detailed information about a contact between two physics bodies in a scene’s physics simulation. 
 */
export class SCNPhysicsContact extends ObjectiveC.NSObject{
    /**
     * The node containing the first body in the contact.
     */
    nodeA: SceneKit.SCNNode
    /**
     * The node containing the second body in the contact.
     */
    nodeB: SceneKit.SCNNode
    /**
     * The contact point between the two physics bodies, in scene coordinates.
     */
    contactPoint: SceneKit.SCNVector3
    /**
     * The normal vector at the contact point between the two physics bodies, in scene coordinates.
     */
    contactNormal: SceneKit.SCNVector3
    /**
     * The force over time of the collision, in newton-seconds.
     */
    collisionImpulse: CoreGraphics.CGFloat
    /**
     * The distance of overlap, in units of scene coordinate space, between the two physics bodies.
     */
    penetrationDistance: CoreGraphics.CGFloat
    sweepTestFraction: CoreGraphics.CGFloat
    constructor();
}