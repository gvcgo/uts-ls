import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A procedural noise generator whose output is a type of multifractal coherent noise with sharply defined features.
 */
export class GKRidgedNoiseSource extends GameplayKit.GKCoherentNoiseSource{
    /**
     * Initializes a ridged noise source with the specified parameters.
     * @paramLabel frequency
     * @paramLabel octaveCount
     * @paramLabel lacunarity
     * @paramLabel seed
     */
    constructor(frequency: Swift.Double, octaveCount: Swift.Int, lacunarity: Swift.Double, seed: Swift.Int32);
    /**
     * Initializes a ridged noise source with the specified parameters.
     */
    constructor();
}