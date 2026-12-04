import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The per-patch tessellation factors for a quad patch.
 */
export class MTLQuadTessellationFactorsHalf{
    /**
     * Returns a new per-patch tessellation factors structure with the specified parameters.
     */
    constructor();
    /**
     * Returns a new per-patch tessellation factors structure with the specified parameters.
     * @paramLabel edgeTessellationFactor
     * @paramLabel insideTessellationFactor
     */
    constructor(edgeTessellationFactor: [Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16], insideTessellationFactor: [Swift.UInt16, Swift.UInt16]);
}