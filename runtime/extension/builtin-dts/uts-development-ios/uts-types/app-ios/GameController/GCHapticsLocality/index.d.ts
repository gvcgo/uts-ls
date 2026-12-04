import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The location of one or more haptics actuators on a game controller.
 */
export class GCHapticsLocality{
    /**
     * Creates a locality structure with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The default location of a haptics actuator on a game controller.
     */
    static default: GameController.GCHapticsLocality
    /**
     * All locations of haptics actuators on a game controller.
     */
    static all: GameController.GCHapticsLocality
    /**
     * All handles on a game controller.
     */
    static handles: GameController.GCHapticsLocality
    /**
     * The left handle on a game controller.
     */
    static leftHandle: GameController.GCHapticsLocality
    /**
     * The right handle on a game controller.
     */
    static rightHandle: GameController.GCHapticsLocality
    /**
     * All triggers on a game controller.
     */
    static triggers: GameController.GCHapticsLocality
    /**
     * The left trigger on a game controller.
     */
    static leftTrigger: GameController.GCHapticsLocality
    /**
     * The right trigger on a game controller.
     */
    static rightTrigger: GameController.GCHapticsLocality
}