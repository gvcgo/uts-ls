import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A sample of procedural noise data from which you can read noise values directly or create noise textures.
 */
export class GKNoiseMap extends ObjectiveC.NSObject{
    /**
     * The size of the “slice” of noise samples contained in the noise map relative to the unit coordinate space of the noise object it was created from.
     */
    size: Swift.SIMD2<Swift.Double>
    /**
     * The position of the “slice” of noise samples contained in the noise map relative to the unit coordinate space of the noise object it was created from.
     */
    origin: Swift.SIMD2<Swift.Double>
    /**
     * The width and height of integer grid for which the noise map contains sampled noise values.
     */
    sampleCount: Swift.SIMD2<Swift.Int32>
    /**
     * A Boolean value indicating whether the noise map’s output can repeat seamlessly in all directions.
     */
    isSeamless: Swift.Bool
    /**
     * Initializes a noise map with a constant noise value of zero throughout.
     */
    constructor();
    /**
     * Initializes a noise map with a constant noise value of zero throughout.
     * @paramLabel _
     */
    constructor(param1: GameplayKit.GKNoise);
    /**
     * Initializes a noise map with a constant noise value of zero throughout.
     * @paramLabel _
     * @paramLabel size
     * @paramLabel origin
     * @paramLabel sampleCount
     * @paramLabel seamless
     */
    constructor(param1: GameplayKit.GKNoise, size: Swift.SIMD2<Swift.Double>, origin: Swift.SIMD2<Swift.Double>, sampleCount: Swift.SIMD2<Swift.Int32>, seamless: Swift.Bool);
    /**
     * Returns the value at the specified position in the noise map’s discrete sample grid.
     * @paramLabel at
     */
    value(at: Swift.SIMD2<Swift.Int32>): Swift.Float;
    /**
     * Returns the value at the specified position in the noise map, interpolating results for positions not on the discrete sample grid.
     * @paramLabel at
     */
    interpolatedValue(at: Swift.SIMD2<Swift.Float>): Swift.Float;
    /**
     * Sets the value at the specified position in the noise map.
     * @paramLabel _
     * @paramLabel at
     */
    setValue(param1: Swift.Float, at: Swift.SIMD2<Swift.Int32>): void;
}