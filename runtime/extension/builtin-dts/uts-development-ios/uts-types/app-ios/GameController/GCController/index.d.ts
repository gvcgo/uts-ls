import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A representation of a real game controller, a virtual controller, or a snapshot of a controller.
 */
export class GCController extends ObjectiveC.NSObject{
    /**
     * The block that the framework calls when the user presses the pause button on the controller.
     */
    controllerPausedHandler: (param0: (GameController.GCController))=> void
    /**
     * The most recently used game controller.
     */
    static current: GameController.GCController
    /**
     * A Boolean value that indicates whether the app needs to respond to controller events when it isn’t the frontmost app.
     */
    static shouldMonitorBackgroundEvents: Swift.Bool
    /**
     * A Boolean value that indicates whether the controller closely integrates with the device.
     */
    isAttachedToDevice: Swift.Bool
    /**
     * A Boolean value that indicates whether the controller is a snapshot of a controller.
     */
    isSnapshot: Swift.Bool
    /**
     * The player index for the controller.
     */
    playerIndex: GameController.GCControllerPlayerIndex
    /**
     * The controller’s battery information.
     */
    battery: GameController.GCDeviceBattery
    /**
     * The physical input profile for the controller.
     */
    physicalInputProfile: GameController.GCPhysicalInputProfile
    /**
     * The gamepad profile.
     */
    gamepad: GameController.GCGamepad
    /**
     * The micro gamepad profile.
     */
    microGamepad: GameController.GCMicroGamepad
    /**
     * The extended gamepad profile.
     */
    extendedGamepad: GameController.GCExtendedGamepad
    /**
     * The motion input profile.
     */
    motion: GameController.GCMotion
    /**
     * The controller’s light settings.
     */
    light: GameController.GCDeviceLight
    /**
     * The controller’s haptics information.
     */
    haptics: GameController.GCDeviceHaptics
    /**
     * Returns a snapshot of the controller with its current element values.
     */
    capture(): GameController.GCController;
    /**
     * Returns the connected controllers for the device.
     */
    static controllers(): GameController.GCController[];
    /**
     * Starts searching for nearby wireless controllers.
     * @paramLabel completionHandler
     */
    static startWirelessControllerDiscovery(completionHandler: (param0: void)=> void): void;
    /**
     * Starts searching for nearby wireless controllers.
     */
    static startWirelessControllerDiscovery(): void;
    /**
     * Stops searching for nearby wireless controllers.
     */
    static stopWirelessControllerDiscovery(): void;
    /**
     * Returns a snapshot of a newly created controller with a micro gamepad profile.
     */
    static withMicroGamepad(): GameController.GCController;
    /**
     * Returns a snapshot of a newly created controller with an extended gamepad profile.
     */
    static withExtendedGamepad(): GameController.GCController;
    constructor();
}