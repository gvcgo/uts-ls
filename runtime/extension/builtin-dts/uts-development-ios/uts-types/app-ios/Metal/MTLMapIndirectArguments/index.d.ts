import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The data layout for mapping sparse texture regions when using indirect commands.
 */
export class MTLMapIndirectArguments{
    /**
     * Returns a new data layout for mapping sparse texture regions.
     */
    constructor();
    /**
     * Returns a new data layout for mapping sparse texture regions.
     * @paramLabel regionOriginX
     * @paramLabel regionOriginY
     * @paramLabel regionOriginZ
     * @paramLabel regionSizeWidth
     * @paramLabel regionSizeHeight
     * @paramLabel regionSizeDepth
     * @paramLabel mipMapLevel
     * @paramLabel sliceId
     */
    constructor(regionOriginX: Swift.UInt32, regionOriginY: Swift.UInt32, regionOriginZ: Swift.UInt32, regionSizeWidth: Swift.UInt32, regionSizeHeight: Swift.UInt32, regionSizeDepth: Swift.UInt32, mipMapLevel: Swift.UInt32, sliceId: Swift.UInt32);
}