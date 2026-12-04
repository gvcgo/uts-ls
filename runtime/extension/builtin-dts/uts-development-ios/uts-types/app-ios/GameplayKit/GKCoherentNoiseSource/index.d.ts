import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * The abstract superclass for procedural noise generators that create coherent noise.
 */
export class GKCoherentNoiseSource extends GameplayKit.GKNoiseSource{
    /**
     * A value that determines the size and spacing of features in generated noise.
     */
    frequency: Swift.Double
    /**
     * The number of octaves of the underlying noise function to use for generating noise.
     */
    octaveCount: Swift.Int
    /**
     * The rate at which successive octaves of the noise function increase in frequency.
     */
    lacunarity: Swift.Double
    /**
     * The value that determines the specific configuration of noise produced by the noise source.
     */
    seed: Swift.Int32
    constructor();
}