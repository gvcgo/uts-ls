import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The per-patch tessellation factors for a triangle patch.
 */
export class MTLTriangleTessellationFactorsHalf{
    constructor();
    /**
     * @paramLabel edgeTessellationFactor
     * @paramLabel insideTessellationFactor
     */
    constructor(edgeTessellationFactor: [Swift.UInt16, Swift.UInt16, Swift.UInt16], insideTessellationFactor: Swift.UInt16);
}