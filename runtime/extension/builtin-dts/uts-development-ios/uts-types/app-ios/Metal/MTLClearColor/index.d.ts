import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An RGBA value used for a color pixel.
 */
export class MTLClearColor{
    /**
     * Returns a new color structure with the specified red, green, blue, and alpha values.
     */
    constructor();
    /**
     * Returns a new color structure with the specified red, green, blue, and alpha values.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(red: Swift.Double, green: Swift.Double, blue: Swift.Double, alpha: Swift.Double);
}