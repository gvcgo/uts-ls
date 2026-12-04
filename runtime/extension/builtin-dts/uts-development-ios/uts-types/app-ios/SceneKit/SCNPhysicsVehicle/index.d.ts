import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A physics behavior that modifies a physics body to behave like a car, motorcycle, or other wheeled vehicle.
 */
export class SCNPhysicsVehicle extends SceneKit.SCNPhysicsBehavior{
    /**
     * Creates a vehicle behavior.
     * @paramLabel chassisBody
     * @paramLabel wheels
     */
    constructor(chassisBody: SceneKit.SCNPhysicsBody, wheels: SceneKit.SCNPhysicsVehicleWheel[]);
    /**
     * The vehicle’s ground speed, in kilometers per hour.
     */
    speedInKilometersPerHour: CoreGraphics.CGFloat
    /**
     * An array of 
 objects representing the vehicle’s wheels.
     */
    wheels: SceneKit.SCNPhysicsVehicleWheel[]
    /**
     * The physics body representing the vehicle’s chassis.
     */
    chassisBody: SceneKit.SCNPhysicsBody
    /**
     * Applies a force between the specified wheel and the ground under the vehicle.
     * @paramLabel _
     * @paramLabel forWheelAt
     */
    applyEngineForce(param1: CoreGraphics.CGFloat, forWheelAt: Swift.Int): void;
    /**
     * Pivots the specified wheel around its steering axis.
     * @paramLabel _
     * @paramLabel forWheelAt
     */
    setSteeringAngle(param1: CoreGraphics.CGFloat, forWheelAt: Swift.Int): void;
    /**
     * Applies a force between the specified wheel and the ground under the vehicle.
     * @paramLabel _
     * @paramLabel forWheelAt
     */
    applyBrakingForce(param1: CoreGraphics.CGFloat, forWheelAt: Swift.Int): void;
    /**
     * Creates a vehicle behavior.
     */
    constructor();
}