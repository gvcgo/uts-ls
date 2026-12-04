import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that you use to configure a texture sampler.
 */
export class MTLSamplerDescriptor extends ObjectiveC.NSObject{
    /**
     * The filtering option for combining pixels within one mipmap level when the sample footprint is larger than a pixel (minification).
     */
    minFilter: Metal.MTLSamplerMinMagFilter
    /**
     * The filtering operation for combining pixels within one mipmap level when the sample footprint is smaller than a pixel (magnification).
     */
    magFilter: Metal.MTLSamplerMinMagFilter
    /**
     * The filtering option for combining pixels between two mipmap levels.
     */
    mipFilter: Metal.MTLSamplerMipFilter
    /**
     * The number of samples that can be taken to improve the quality of sample footprints that are anisotropic.
     */
    maxAnisotropy: Swift.Int
    /**
     * The address mode for the texture width (s) coordinate.
     */
    sAddressMode: Metal.MTLSamplerAddressMode
    /**
     * The address mode for the texture height (t) coordinate.
     */
    tAddressMode: Metal.MTLSamplerAddressMode
    /**
     * The address mode for the texture depth (r) coordinate.
     */
    rAddressMode: Metal.MTLSamplerAddressMode
    /**
     * The border color for clamped texture values.
     */
    borderColor: Metal.MTLSamplerBorderColor
    /**
     * A Boolean value that indicates whether texture coordinates are normalized to the range 
.
     */
    normalizedCoordinates: Swift.Bool
    /**
     * The minimum level of detail (LOD) to use when sampling from a texture.
     */
    lodMinClamp: Swift.Float
    /**
     * The maximum level of detail (LOD) to use when sampling from a texture.
     */
    lodMaxClamp: Swift.Float
    /**
     * A Boolean value that specifies whether the GPU can use an average level of detail (LOD) when sampling from a texture.
     */
    lodAverage: Swift.Bool
    /**
     * The sampler comparison function used when performing a sample compare operation on a depth texture.
     */
    compareFunction: Metal.MTLCompareFunction
    /**
     * A Boolean value that specifies whether the sampler can be encoded into an argument buffer.
     */
    supportArgumentBuffers: Swift.Bool
    /**
     * A string that identifies the sampler.
     */
    label: Swift.String
    constructor();
}