import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A 3D rectangular region for the viewport clipping.
 */
export class MTLViewport{
    /**
     * Returns a new viewport of a specified size at a specified origin.
     */
    constructor();
    /**
     * Returns a new viewport of a specified size at a specified origin.
     * @paramLabel originX
     * @paramLabel originY
     * @paramLabel width
     * @paramLabel height
     * @paramLabel znear
     * @paramLabel zfar
     */
    constructor(originX: Swift.Double, originY: Swift.Double, width: Swift.Double, height: Swift.Double, znear: Swift.Double, zfar: Swift.Double);
}