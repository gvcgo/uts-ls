import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A representation of the chromaticity of primaries that define a color space.
 */
export class vImageRGBPrimaries{
    /**
     * Creates an empty RGB primaries structure.
     */
    constructor();
    /**
     * Creates an empty RGB primaries structure.
     * @paramLabel red_x
     * @paramLabel green_x
     * @paramLabel blue_x
     * @paramLabel white_x
     * @paramLabel red_y
     * @paramLabel green_y
     * @paramLabel blue_y
     * @paramLabel white_y
     */
    constructor(red_x: Swift.Float, green_x: Swift.Float, blue_x: Swift.Float, white_x: Swift.Float, red_y: Swift.Float, green_y: Swift.Float, blue_y: Swift.Float, white_y: Swift.Float);
}