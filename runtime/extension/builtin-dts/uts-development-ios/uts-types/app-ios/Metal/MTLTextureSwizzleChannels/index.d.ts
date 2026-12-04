import * as Metal from 'Metal';

/**
 * A pattern that modifies the data read or sampled from a texture by rearranging or duplicating the elements of a vector. 
 */
export class MTLTextureSwizzleChannels{
    /**
     * Creates a swizzle pattern.
     */
    constructor();
    /**
     * Creates a swizzle pattern.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(red: Metal.MTLTextureSwizzle, green: Metal.MTLTextureSwizzle, blue: Metal.MTLTextureSwizzle, alpha: Metal.MTLTextureSwizzle);
}