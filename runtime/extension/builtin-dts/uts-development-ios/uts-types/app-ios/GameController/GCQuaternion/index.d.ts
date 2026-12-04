import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A quaternion that represents a controller’s measurement of attitude.
 */
export class GCQuaternion{
    /**
     * Creates a quaternion structure with the specified values.
     */
    constructor();
    /**
     * Creates a quaternion structure with the specified values.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel w
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double, w: Swift.Double);
}