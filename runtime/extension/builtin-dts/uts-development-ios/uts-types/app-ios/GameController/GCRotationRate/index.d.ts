import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A structure that represents rotation rates around the x, y, and z axes.
 */
export class GCRotationRate{
    /**
     * Creates a rotation rate structure with the specified values.
     */
    constructor();
    /**
     * Creates a rotation rate structure with the specified values.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Double, y: Swift.Double, z: Swift.Double);
}