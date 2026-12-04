import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A controller profile that supports orientation and motion.
 */
export class GCMotion extends ObjectiveC.NSObject{
    /**
     * The controller for the profile.
     */
    controller: GameController.GCController
    /**
     * The block that the profile calls when an element’s value changes.
     */
    valueChangedHandler: (param0: (GameController.GCMotion))=> void
    /**
     * A Boolean value that indicates whether the sensors that compute the motion data require manual activation.
     */
    sensorsRequireManualActivation: Swift.Bool
    /**
     * A Boolean value that indicates whether the sensors that compute the motion data are active.
     */
    sensorsActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the controller provides gravity and user acceleration data.
     */
    hasGravityAndUserAcceleration: Swift.Bool
    /**
     * The gravity acceleration vector from the controller’s reference frame.
     */
    gravity: GameController.GCAcceleration
    /**
     * The acceleration that the user applies to the controller.
     */
    userAcceleration: GameController.GCAcceleration
    /**
     * The total acceleration of the controller that includes gravity and the acceleration the user applies to the controller.
     */
    acceleration: GameController.GCAcceleration
    /**
     * A Boolean value that indicates whether the controller provides attitude and rotation data.
     */
    hasAttitudeAndRotationRate: Swift.Bool
    /**
     * A Boolean value that indicates whether the controller provides attitude data.
     */
    hasAttitude: Swift.Bool
    /**
     * A Boolean value that indicates whether the controller provides rotation data.
     */
    hasRotationRate: Swift.Bool
    /**
     * The attitude of the controller.
     */
    attitude: GameController.GCQuaternion
    /**
     * The rotation rate of the controller.
     */
    rotationRate: GameController.GCRotationRate
    /**
     * Sets the controller’s gravity data.
     * @paramLabel _
     */
    setGravity(param1: GameController.GCAcceleration): void;
    /**
     * Sets the acceleration the user applies to the controller.
     * @paramLabel _
     */
    setUserAcceleration(param1: GameController.GCAcceleration): void;
    /**
     * Sets the total acceleration of the controller that includes gravity and the user’s acceleration.
     * @paramLabel _
     */
    setAcceleration(param1: GameController.GCAcceleration): void;
    /**
     * Sets the controller’s attitude.
     * @paramLabel _
     */
    setAttitude(param1: GameController.GCQuaternion): void;
    /**
     * Sets the controller’s rotation rate.
     * @paramLabel _
     */
    setRotationRate(param1: GameController.GCRotationRate): void;
    /**
     * Copies the input values from a specified motion profile to a snapshot of a motion profile.
     * @paramLabel _
     */
    setStateFrom(param1: GameController.GCMotion): void;
    constructor();
}