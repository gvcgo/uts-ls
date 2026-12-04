import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';

/**
 * A physics behavior that connects two physics bodies and allows them to pivot around each other in any direction.
 */
export class SCNPhysicsBallSocketJoint extends SceneKit.SCNPhysicsBehavior{
    /**
     * Creates a ball and socket joint that anchors a single physics body in space and allows it to rotate freely around an anchor point.
     * @paramLabel bodyA
     * @paramLabel anchorA
     * @paramLabel bodyB
     * @paramLabel anchorB
     */
    constructor(bodyA: SceneKit.SCNPhysicsBody, anchorA: SceneKit.SCNVector3, bodyB: SceneKit.SCNPhysicsBody, anchorB: SceneKit.SCNVector3);
    /**
     * Creates a ball and socket joint that anchors a single physics body in space and allows it to rotate freely around an anchor point.
     * @paramLabel body
     * @paramLabel anchor
     */
    constructor(body: SceneKit.SCNPhysicsBody, anchor: SceneKit.SCNVector3);
    /**
     * The first physics body connected by the joint.
     */
    bodyA: SceneKit.SCNPhysicsBody
    /**
     * The point at which the joint connects, relative to the node containing the first body.
     */
    anchorA: SceneKit.SCNVector3
    /**
     * The second physics body connected by the joint.
     */
    bodyB: SceneKit.SCNPhysicsBody
    /**
     * The point at which the joint connects, relative to the node containing the second body.
     */
    anchorB: SceneKit.SCNVector3
    /**
     * Creates a ball and socket joint that anchors a single physics body in space and allows it to rotate freely around an anchor point.
     */
    constructor();
}