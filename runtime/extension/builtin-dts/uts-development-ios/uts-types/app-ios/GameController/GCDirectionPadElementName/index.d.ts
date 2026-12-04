import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The names for directional pad elements.
 */
export class GCDirectionPadElementName{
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
     * The name of the direction pad on a directional pad element.
     */
    static directionPad: GameController.GCDirectionPadElementName
    /**
     * The name of the left thumbstick on a directional pad element.
     */
    static leftThumbstick: GameController.GCDirectionPadElementName
    /**
     * The name of the right thumbstick on a directional pad element.
     */
    static rightThumbstick: GameController.GCDirectionPadElementName
}