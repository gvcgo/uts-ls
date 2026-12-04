import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A procedural noise generator whose output is a type of fractal coherent noise resembling natural phenomena such as clouds and terrain.
 */
export class GKPerlinNoiseSource extends GameplayKit.GKCoherentNoiseSource{
    /**
     * The rate at which successive octaves of the noise function decrease in amplitude.
     */
    persistence: Swift.Double
    /**
     * Initializes a Perlin noise source with the specified parameters.
     * @paramLabel frequency
     * @paramLabel octaveCount
     * @paramLabel persistence
     * @paramLabel lacunarity
     * @paramLabel seed
     */
    constructor(frequency: Swift.Double, octaveCount: Swift.Int, persistence: Swift.Double, lacunarity: Swift.Double, seed: Swift.Int32);
    /**
     * Initializes a Perlin noise source with the specified parameters.
     */
    constructor();
}