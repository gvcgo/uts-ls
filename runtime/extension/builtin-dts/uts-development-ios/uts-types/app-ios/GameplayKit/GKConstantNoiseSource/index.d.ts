import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A procedural noise generator that outputs a field of a single constant value.
 */
export class GKConstantNoiseSource extends GameplayKit.GKNoiseSource{
    /**
     * The constant value for the generated noise.
     */
    value: Swift.Double
    /**
     * Creates a noise source with the specified constant value.
     * @paramLabel withValue
     */
    static constantNoise(withValue: Swift.Double): GKConstantNoiseSource;
    /**
     * Initializes a noise source with the specified constant value.
     * @paramLabel value
     */
    constructor(value: Swift.Double);
    /**
     * Initializes a noise source with the specified constant value.
     */
    constructor();
}