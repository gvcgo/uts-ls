import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A procedural noise generator whose output (also called Worley noise or cellular noise) divides space into discrete cells surrounding random seed points.
 */
export class GKVoronoiNoiseSource extends GameplayKit.GKNoiseSource{
    /**
     * A value that determines the number and size of cells in generated noise.
     */
    frequency: Swift.Double
    /**
     * The range of random values to assign to each cell in generated noise.
     */
    displacement: Swift.Double
    /**
     * A Boolean value that specifies whether generated noise values incorporate the distance from each point to the nearest seed point.
     */
    isDistanceEnabled: Swift.Bool
    /**
     * The value that determines the specific configuration of noise produced by the noise source.
     */
    seed: Swift.Int32
    /**
     * Creates a Voronoi noise source with the specified parameters.
     * @paramLabel withFrequency
     * @paramLabel displacement
     * @paramLabel distanceEnabled
     * @paramLabel seed
     */
    static voronoiNoise(withFrequency: Swift.Double, displacement: Swift.Double, distanceEnabled: Swift.Bool, seed: Swift.Int32): GKVoronoiNoiseSource;
    /**
     * Initializes a Voronoi noise source with the specified parameters.
     * @paramLabel frequency
     * @paramLabel displacement
     * @paramLabel distanceEnabled
     * @paramLabel seed
     */
    constructor(frequency: Swift.Double, displacement: Swift.Double, distanceEnabled: Swift.Bool, seed: Swift.Int32);
    /**
     * Initializes a Voronoi noise source with the specified parameters.
     */
    constructor();
}