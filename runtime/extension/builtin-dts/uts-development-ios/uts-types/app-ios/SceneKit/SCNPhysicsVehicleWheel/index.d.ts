import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * The appearance and physical characteristics of an individual wheel associated with an physics vehicle behavior.
 */
export class SCNPhysicsVehicleWheel extends ObjectiveC.NSObject{
    /**
     * Creates a wheel object.
     * @paramLabel node
     */
    constructor(node: SceneKit.SCNNode);
    /**
     * The node providing the wheel’s visual representation.
     */
    node: SceneKit.SCNNode
    /**
     * The spring coefficient of the suspension between the vehicle and the wheel.
     */
    suspensionStiffness: CoreGraphics.CGFloat
    /**
     * The coefficient that limits the speed of the suspension returning to its rest length when compressed.
     */
    suspensionCompression: CoreGraphics.CGFloat
    /**
     * The damping ratio that limits oscillation in the vehicle’s suspension.
     */
    suspensionDamping: CoreGraphics.CGFloat
    /**
     * The maximum distance that the wheel is allowed to move up or down relative to its connection point, in centimeters.
     */
    maximumSuspensionTravel: CoreGraphics.CGFloat
    /**
     * The traction between the wheel and any surface in contact with it.
     */
    frictionSlip: CoreGraphics.CGFloat
    /**
     * The maximum force of the suspension between the vehicle and the wheel, in newtons.
     */
    maximumSuspensionForce: CoreGraphics.CGFloat
    /**
     * The position of the wheel’s connection to the vehicle’s chassis.
     */
    connectionPosition: SceneKit.SCNVector3
    /**
     * The direction of the axis that the wheel pivots around to steer the vehicle.
     */
    steeringAxis: SceneKit.SCNVector3
    /**
     * The direction of the axis that the wheel spins around to move the vehicle.
     */
    axle: SceneKit.SCNVector3
    /**
     * The radius of the wheel.
     */
    radius: CoreGraphics.CGFloat
    /**
     * The resting length of the suspension, in meters.
     */
    suspensionRestLength: CoreGraphics.CGFloat
    /**
     * Creates a wheel object.
     */
    constructor();
}