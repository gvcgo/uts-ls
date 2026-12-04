import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A generator for random numbers that fall within a specific range and that exhibit a specific distribution over multiple samplings.
 */
export class GKRandomDistribution extends ObjectiveC.NSObject{
    /**
     * The lowest value to be produced by the distribution.
     */
    lowestValue: Swift.Int
    /**
     * The highest value to be produced by the distribution.
     */
    highestValue: Swift.Int
    /**
     * The number of unique values the distribution can generate.
     */
    numberOfPossibleOutcomes: Swift.Int
    /**
     * Creates a random distribution equivalent to a die with the specified number of sides.
     * @paramLabel randomSource
     * @paramLabel lowestValue
     * @paramLabel highestValue
     */
    constructor(randomSource: GameplayKit.GKRandom, lowestValue: Swift.Int, highestValue: Swift.Int);
    /**
     * Generates and returns a new random integer within the bounds of the distribution and less than the specified limit.
     */
    nextInt(): Swift.Int;
    /**
     * Generates and returns a new random integer within the bounds of the distribution and less than the specified limit.
     * @paramLabel upperBound
     */
    nextInt(upperBound: Swift.Int): Swift.Int;
    /**
     * Generates and returns a new random floating-point value within the characteristics of the distribution.
     */
    nextUniform(): Swift.Float;
    /**
     * Generates and returns a new random Boolean value within the characteristics of the distribution.
     */
    nextBool(): Swift.Bool;
    /**
     * Creates a random distribution equivalent to a die with the specified number of sides.
     * @paramLabel lowestValue
     * @paramLabel highestValue
     */
    constructor(lowestValue: Swift.Int, highestValue: Swift.Int);
    /**
     * Creates a random distribution equivalent to a die with the specified number of sides.
     * @paramLabel forDieWithSideCount
     */
    constructor(forDieWithSideCount: Swift.Int);
    /**
     * Creates a random distribution equivalent to a six-sided die.
     */
    static d6(): GKRandomDistribution;
    /**
     * Creates a random distribution equivalent to a twenty-sided die.
     */
    static d20(): GKRandomDistribution;
    /**
     * Creates a random distribution equivalent to a die with the specified number of sides.
     */
    constructor();
}