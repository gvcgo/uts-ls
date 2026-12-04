import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A procedural noise generator whose output is a 3D field of concentric cylindrical shells.
 */
export class GKCylindersNoiseSource extends GameplayKit.GKNoiseSource{
    /**
     * A value that determines the size and spacing of concentric cylinders.
     */
    frequency: Swift.Double
    /**
     * Creates a cylinder noise source with the specified frequency.
     * @paramLabel withFrequency
     */
    static cylindersNoise(withFrequency: Swift.Double): GKCylindersNoiseSource;
    /**
     * Initializes a cylinder noise source with the specified frequency.
     * @paramLabel frequency
     */
    constructor(frequency: Swift.Double);
    /**
     * Initializes a cylinder noise source with the specified frequency.
     */
    constructor();
}