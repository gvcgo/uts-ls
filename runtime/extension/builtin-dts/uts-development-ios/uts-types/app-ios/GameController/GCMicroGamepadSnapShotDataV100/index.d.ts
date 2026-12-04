import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A structure that holds a snapshot of a micro gamepad controller’s input data.
 */
export class GCMicroGamepadSnapShotDataV100{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel size
     * @paramLabel dpadX
     * @paramLabel dpadY
     * @paramLabel buttonA
     * @paramLabel buttonX
     */
    constructor(version: Swift.UInt16, size: Swift.UInt16, dpadX: Swift.Float, dpadY: Swift.Float, buttonA: Swift.Float, buttonX: Swift.Float);
}