import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

export class SCNPhysicsConeTwistJoint extends SceneKit.SCNPhysicsBehavior{
    /**
     * @paramLabel bodyA
     * @paramLabel frameA
     * @paramLabel bodyB
     * @paramLabel frameB
     */
    constructor(bodyA: SceneKit.SCNPhysicsBody, frameA: SceneKit.SCNMatrix4, bodyB: SceneKit.SCNPhysicsBody, frameB: SceneKit.SCNMatrix4);
    /**
     * @paramLabel body
     * @paramLabel frame
     */
    constructor(body: SceneKit.SCNPhysicsBody, frame: SceneKit.SCNMatrix4);
    bodyA: SceneKit.SCNPhysicsBody
    frameA: SceneKit.SCNMatrix4
    bodyB: SceneKit.SCNPhysicsBody
    frameB: SceneKit.SCNMatrix4
    maximumAngularLimit1: CoreGraphics.CGFloat
    maximumAngularLimit2: CoreGraphics.CGFloat
    maximumTwistAngle: CoreGraphics.CGFloat
    constructor();
}