import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A structure that represents a point in 3D space.
 */
export class AVAudio3DPoint{
    /**
     * Creates a 3D point using the x, y, and z coordinates you specify.
     */
    constructor();
    /**
     * Creates a 3D point using the x, y, and z coordinates you specify.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: Swift.Float, y: Swift.Float, z: Swift.Float);
}