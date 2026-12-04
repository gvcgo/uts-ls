import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The names of the button elements.
 */
export class GCButtonElementName{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Swift.String
    /**
     * The name for the controller’s A button.
     */
    static a: GameController.GCButtonElementName
    /**
     * The name for the controller’s B button.
     */
    static b: GameController.GCButtonElementName
    /**
     * The name for the controller’s X button.
     */
    static x: GameController.GCButtonElementName
    /**
     * The name for the controller’s Y button.
     */
    static y: GameController.GCButtonElementName
    /**
     * The name of the left shoulder button.
     */
    static leftShoulder: GameController.GCButtonElementName
    /**
     * The name of the right shoulder button.
     */
    static rightShoulder: GameController.GCButtonElementName
    /**
     * The name of the left trigger.
     */
    static leftTrigger: GameController.GCButtonElementName
    /**
     * The name of the right trigger.
     */
    static rightTrigger: GameController.GCButtonElementName
    /**
     * The name of the left thumbstick element.
     */
    static leftThumbstickButton: GameController.GCButtonElementName
    /**
     * The name of the right thumbstick element.
     */
    static rightThumbstickButton: GameController.GCButtonElementName
    /**
     * The name of the main menu button element.
     */
    static home: GameController.GCButtonElementName
    /**
     * The name of the primary menu button element.
     */
    static menu: GameController.GCButtonElementName
    /**
     * The name of the main options button element.
     */
    static options: GameController.GCButtonElementName
    /**
     * The name of the Xbox share button.
     */
    static share: GameController.GCButtonElementName
}