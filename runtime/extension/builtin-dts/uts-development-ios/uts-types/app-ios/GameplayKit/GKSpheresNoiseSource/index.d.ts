import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A procedural noise generator whose output is a 3D field of concentric spherical shells.
 */
export class GKSpheresNoiseSource extends GameplayKit.GKNoiseSource{
    /**
     * A value that determines the size and spacing of concentric spheres.
     */
    frequency: Swift.Double
    /**
     * Creates a sphere noise source with the specified frequency.
     * @paramLabel withFrequency
     */
    static spheresNoise(withFrequency: Swift.Double): GKSpheresNoiseSource;
    /**
     * Initializes a sphere noise source with the specified frequency.
     * @paramLabel frequency
     */
    constructor(frequency: Swift.Double);
    /**
     * Initializes a sphere noise source with the specified frequency.
     */
    constructor();
}