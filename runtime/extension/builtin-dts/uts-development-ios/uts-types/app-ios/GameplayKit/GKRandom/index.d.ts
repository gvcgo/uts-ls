import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * The common interface for all randomization classes in (or usable with) GameplayKit.
 */
export interface GKRandom<GKRandom>{
    /**
     * Generates and returns a new random integer less than the specified limit.
     */
    nextInt<GKRandom>(): Swift.Int;
    /**
     * Generates and returns a new random integer less than the specified limit.
     * @paramLabel upperBound
     */
    nextInt<GKRandom>(upperBound: Swift.Int): Swift.Int;
    /**
     * Generates and returns a new random floating-point value.
     */
    nextUniform<GKRandom>(): Swift.Float;
    /**
     * Generates and returns a new random Boolean value.
     */
    nextBool<GKRandom>(): Swift.Bool;
}