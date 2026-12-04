import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A basic random number generator implementing the Mersenne Twister algorithm, which is more random, but slower than the default random source.
 */
export class GKMersenneTwisterRandomSource extends GameplayKit.GKRandomSource{
    /**
     * The seed value that determines the random source’s behavior.
     */
    seed: Swift.UInt64
    /**
     * Initializes a random source with the specified seed value.
     */
    constructor();
    /**
     * Initializes a random source with the specified seed value.
     * @paramLabel seed
     */
    constructor(seed: Swift.UInt64);
    /**
     * Initializes a random source with the specified seed value.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}