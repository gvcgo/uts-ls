import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A structure that represents the angular orientation of the listener in 3D space.
 */
export class AVAudio3DAngularOrientation{
    /**
     * Creates a 3D angular orientation using the yaw, pitch, and roll values you specify.
     */
    constructor();
    /**
     * Creates a 3D angular orientation using the yaw, pitch, and roll values you specify.
     * @paramLabel yaw
     * @paramLabel pitch
     * @paramLabel roll
     */
    constructor(yaw: Swift.Float, pitch: Swift.Float, roll: Swift.Float);
}