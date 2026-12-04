import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The minimum rasterization rates to apply to sections of a layer in the render target.
 */
export class MTLRasterizationRateLayerDescriptor extends ObjectiveC.NSObject{
    /**
     * Initializes a layer rate map with a set of horizontal and vertical rasterization rates.
     * @paramLabel sampleCount
     */
    constructor(sampleCount: Metal.MTLSize);
    /**
     * The number of rows and columns in the layer map.
     */
    sampleCount: Metal.MTLSize
    /**
     * The maximum number of rows and columns in the layer map.
     */
    maxSampleCount: Metal.MTLSize
    /**
     * The horizontal rasterization rates for the layer map’s rows.
     */
    horizontal: Metal.MTLRasterizationRateSampleArray
    /**
     * The vertical rasterization rates for the layer map’s rows.
     */
    vertical: Metal.MTLRasterizationRateSampleArray
    /**
     * Initializes a layer rate map with a set of horizontal and vertical rasterization rates.
     * @paramLabel horizontal
     * @paramLabel vertical
     */
    constructor(horizontal: Swift.Float[], vertical: Swift.Float[]);
}