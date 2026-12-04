import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';
import * as Foundation from 'Foundation';

/**
 * A basic random number generator implementing the ARC4 algorithm, which is suitable for most gameplay mechanics. 
 */
export class GKARC4RandomSource extends GameplayKit.GKRandomSource{
    /**
     * The seed data that determines the random source’s behavior.
     */
    seed: Foundation.Data
    /**
     * Initializes a random source with the specified seed data.
     */
    constructor();
    /**
     * Initializes a random source with the specified seed data.
     * @paramLabel seed
     */
    constructor(seed: Foundation.Data);
    /**
     * Skips the specified number of values in the random sequence.
     * @paramLabel _
     */
    dropValues(param1: Swift.Int): void;
    /**
     * Initializes a random source with the specified seed data.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}