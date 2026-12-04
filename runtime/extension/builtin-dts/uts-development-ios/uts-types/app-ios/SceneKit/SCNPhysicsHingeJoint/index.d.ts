import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';

/**
 * A physics behavior that connects two bodies and allows them to pivot around each other on a single axis.
 */
export class SCNPhysicsHingeJoint extends SceneKit.SCNPhysicsBehavior{
    /**
     * Creates a hinge joint that anchors a single physics body in space and lets it rotate around a specific axis.
     * @paramLabel bodyA
     * @paramLabel axisA
     * @paramLabel anchorA
     * @paramLabel bodyB
     * @paramLabel axisB
     * @paramLabel anchorB
     */
    constructor(bodyA: SceneKit.SCNPhysicsBody, axisA: SceneKit.SCNVector3, anchorA: SceneKit.SCNVector3, bodyB: SceneKit.SCNPhysicsBody, axisB: SceneKit.SCNVector3, anchorB: SceneKit.SCNVector3);
    /**
     * Creates a hinge joint that anchors a single physics body in space and lets it rotate around a specific axis.
     * @paramLabel body
     * @paramLabel axis
     * @paramLabel anchor
     */
    constructor(body: SceneKit.SCNPhysicsBody, axis: SceneKit.SCNVector3, anchor: SceneKit.SCNVector3);
    /**
     * The first physics body connected by the joint.
     */
    bodyA: SceneKit.SCNPhysicsBody
    /**
     * The axis that the hinge pivots around, relative to the node containing the first body.
     */
    axisA: SceneKit.SCNVector3
    /**
     * The point at which the hinge connects, relative to the node containing the first body.
     */
    anchorA: SceneKit.SCNVector3
    /**
     * The second physics body connected by the joint.
     */
    bodyB: SceneKit.SCNPhysicsBody
    /**
     * The axis that the hinge pivots around, relative to the node containing the second body.
     */
    axisB: SceneKit.SCNVector3
    /**
     * The point at which the hinge connects, relative to the node containing the second body.
     */
    anchorB: SceneKit.SCNVector3
    /**
     * Creates a hinge joint that anchors a single physics body in space and lets it rotate around a specific axis.
     */
    constructor();
}