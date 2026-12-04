import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A physics behavior that connects two bodies and allows them to slide against each other and rotate around their connecting points.
 */
export class SCNPhysicsSliderJoint extends SceneKit.SCNPhysicsBehavior{
    /**
     * Creates a slider joint that anchors a single physics body in space and allows it to slide along a specific axis.
     * @paramLabel bodyA
     * @paramLabel axisA
     * @paramLabel anchorA
     * @paramLabel bodyB
     * @paramLabel axisB
     * @paramLabel anchorB
     */
    constructor(bodyA: SceneKit.SCNPhysicsBody, axisA: SceneKit.SCNVector3, anchorA: SceneKit.SCNVector3, bodyB: SceneKit.SCNPhysicsBody, axisB: SceneKit.SCNVector3, anchorB: SceneKit.SCNVector3);
    /**
     * Creates a slider joint that anchors a single physics body in space and allows it to slide along a specific axis.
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
     * The axis along which the first body can slide, relative to the node containing it.
     */
    axisA: SceneKit.SCNVector3
    /**
     * The point at which the joint connects, relative to the node containing the first body.
     */
    anchorA: SceneKit.SCNVector3
    /**
     * The second physics body connected by the joint.
     */
    bodyB: SceneKit.SCNPhysicsBody
    /**
     * The axis along which the second body can slide, relative to the node containing it.
     */
    axisB: SceneKit.SCNVector3
    /**
     * The point at which the joint connects, relative to the node containing the second body.
     */
    anchorB: SceneKit.SCNVector3
    /**
     * The minimum distance between the anchor points of the two bodies, relative to their initial positions.
     */
    minimumLinearLimit: CoreGraphics.CGFloat
    /**
     * The maximum distance between the anchor points of the two bodies, relative to their initial positions.
     */
    maximumLinearLimit: CoreGraphics.CGFloat
    /**
     * The minimum rotation angle between the two bodies, measured in radians relative to their initial orientations.
     */
    minimumAngularLimit: CoreGraphics.CGFloat
    /**
     * The maximum rotation angle between the two bodies, measured in radians relative to their initial orientations.
     */
    maximumAngularLimit: CoreGraphics.CGFloat
    /**
     * The velocity at which the joint’s connected bodies should slide.
     */
    motorTargetLinearVelocity: CoreGraphics.CGFloat
    /**
     * The maximum linear force that the joint can apply to its connected bodies, in newtons.
     */
    motorMaximumForce: CoreGraphics.CGFloat
    /**
     * The angular velocity at which the joint’s connected bodies should rotate around it.
     */
    motorTargetAngularVelocity: CoreGraphics.CGFloat
    /**
     * The maximum torque that the joint can apply to its connected bodies, in newton-meters.
     */
    motorMaximumTorque: CoreGraphics.CGFloat
    /**
     * Creates a slider joint that anchors a single physics body in space and allows it to slide along a specific axis.
     */
    constructor();
}