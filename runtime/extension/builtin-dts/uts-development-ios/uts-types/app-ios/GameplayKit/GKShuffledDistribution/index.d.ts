import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A generator for random numbers that are uniformly distributed across many samplings, but where short sequences of similar values are unlikely. 
 */
export class GKShuffledDistribution extends GameplayKit.GKRandomDistribution{
    /**
     * @paramLabel randomSource
     * @paramLabel lowestValue
     * @paramLabel highestValue
     */
    constructor(randomSource: GameplayKit.GKRandom, lowestValue: Swift.Int, highestValue: Swift.Int);
    /**
     * @paramLabel lowestValue
     * @paramLabel highestValue
     */
    constructor(lowestValue: Swift.Int, highestValue: Swift.Int);
    /**
     * @paramLabel forDieWithSideCount
     */
    constructor(forDieWithSideCount: Swift.Int);
    constructor();
}