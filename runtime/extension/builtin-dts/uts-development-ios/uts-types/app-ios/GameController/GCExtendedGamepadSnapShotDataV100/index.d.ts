import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A structure that holds a snapshot of an extended gamepad controller’s input data.
 */
export class GCExtendedGamepadSnapShotDataV100{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel size
     * @paramLabel dpadX
     * @paramLabel dpadY
     * @paramLabel buttonA
     * @paramLabel buttonB
     * @paramLabel buttonX
     * @paramLabel buttonY
     * @paramLabel leftShoulder
     * @paramLabel rightShoulder
     * @paramLabel leftThumbstickX
     * @paramLabel leftThumbstickY
     * @paramLabel rightThumbstickX
     * @paramLabel rightThumbstickY
     * @paramLabel leftTrigger
     * @paramLabel rightTrigger
     */
    constructor(version: Swift.UInt16, size: Swift.UInt16, dpadX: Swift.Float, dpadY: Swift.Float, buttonA: Swift.Float, buttonB: Swift.Float, buttonX: Swift.Float, buttonY: Swift.Float, leftShoulder: Swift.Float, rightShoulder: Swift.Float, leftThumbstickX: Swift.Float, leftThumbstickY: Swift.Float, rightThumbstickX: Swift.Float, rightThumbstickY: Swift.Float, leftTrigger: Swift.Float, rightTrigger: Swift.Float);
}