import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A representation of a white point according to the CIE 1931 color space.
 */
export class vImageWhitePoint{
    /**
     * Creates an empty structure that represents a white point.
     */
    constructor();
    /**
     * Creates an empty structure that represents a white point.
     * @paramLabel white_x
     * @paramLabel white_y
     */
    constructor(white_x: Swift.Float, white_y: Swift.Float);
}