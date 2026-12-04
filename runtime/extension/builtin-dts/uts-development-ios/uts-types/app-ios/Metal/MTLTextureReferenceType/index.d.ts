import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A description of a texture. 
 */
export class MTLTextureReferenceType extends Metal.MTLType{
    /**
     * The data type of the texture.
     */
    textureDataType: Metal.MTLDataType
    /**
     * The texture type of the texture.
     */
    textureType: Metal.MTLTextureType
    /**
     * The texture's read/write access to the argument.
     */
    access: Metal.MTLArgumentAccess
    /**
     * A Boolean value that indicates whether the texture is a depth texture.
     */
    isDepthTexture: Swift.Bool
    constructor();
}