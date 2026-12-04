import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The color of a device light.
 */
export class GCColor extends ObjectiveC.NSObject{
    /**
     * Creates a color with the specified red, green, and blue values.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     */
    constructor(red: Swift.Float, green: Swift.Float, blue: Swift.Float);
    /**
     * The normalized value of the red component ranging from 0 to 1.
     */
    red: Swift.Float
    /**
     * The normalized value of the green component ranging from 0 to 1.
     */
    green: Swift.Float
    /**
     * The normalized value of the blue component ranging from 0 to 1.
     */
    blue: Swift.Float
}