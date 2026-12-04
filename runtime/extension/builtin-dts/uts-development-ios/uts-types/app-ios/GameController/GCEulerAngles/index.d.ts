import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A structure that specifies the controller’s attitude as a series of rotations around the x, y, and z axes.
 */
export class GCEulerAngles{
    /**
     * Creates the structure with the specified values.
     */
    constructor();
    /**
     * Creates the structure with the specified values.
     * @paramLabel pitch
     * @paramLabel yaw
     * @paramLabel roll
     */
    constructor(pitch: Swift.Double, yaw: Swift.Double, roll: Swift.Double);
}