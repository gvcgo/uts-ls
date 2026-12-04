import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A generator for random numbers that follow a 
 (also known as a 
) across multiple samplings.
 */
export class GKGaussianDistribution extends GameplayKit.GKRandomDistribution{
    /**
     * The mean value of the distribution (also called the 
 or 
).
     */
    mean: Swift.Float
    /**
     * The standard deviation of the distribution (also called 
).
     */
    deviation: Swift.Float
    /**
     * Initializes a Gaussian random distribution with the specified mean and deviation, using the specified source randomizer.
     * @paramLabel randomSource
     * @paramLabel lowestValue
     * @paramLabel highestValue
     */
    constructor(randomSource: GameplayKit.GKRandom, lowestValue: Swift.Int, highestValue: Swift.Int);
    /**
     * Initializes a Gaussian random distribution with the specified mean and deviation, using the specified source randomizer.
     * @paramLabel randomSource
     * @paramLabel mean
     * @paramLabel deviation
     */
    constructor(randomSource: GameplayKit.GKRandom, mean: Swift.Float, deviation: Swift.Float);
    /**
     * Initializes a Gaussian random distribution with the specified mean and deviation, using the specified source randomizer.
     * @paramLabel lowestValue
     * @paramLabel highestValue
     */
    constructor(lowestValue: Swift.Int, highestValue: Swift.Int);
    /**
     * Initializes a Gaussian random distribution with the specified mean and deviation, using the specified source randomizer.
     * @paramLabel forDieWithSideCount
     */
    constructor(forDieWithSideCount: Swift.Int);
    /**
     * Initializes a Gaussian random distribution with the specified mean and deviation, using the specified source randomizer.
     */
    constructor();
}