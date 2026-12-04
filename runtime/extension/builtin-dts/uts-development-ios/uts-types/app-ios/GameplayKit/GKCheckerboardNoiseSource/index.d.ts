import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A procedural noise generator whose output is an alternating square pattern.
 */
export class GKCheckerboardNoiseSource extends GameplayKit.GKNoiseSource{
    /**
     * The size (both width and height) of squares in the generated checkerboard pattern.
     */
    squareSize: Swift.Double
    /**
     * Creates a checkerboard noise source with the specified square size.
     * @paramLabel withSquareSize
     */
    static checkerboardNoise(withSquareSize: Swift.Double): GKCheckerboardNoiseSource;
    /**
     * Initializes a checkerboard noise source with the specified square size.
     * @paramLabel squareSize
     */
    constructor(squareSize: Swift.Double);
    /**
     * Initializes a checkerboard noise source with the specified square size.
     */
    constructor();
}