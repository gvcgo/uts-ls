import * as Swift from 'Swift';
import * as Metal from 'Metal';

export interface MTLTextureBinding<MTLTextureBinding> extends MTLBinding, NSObjectProtocol{
    textureType: Metal.MTLTextureType
    textureDataType: Metal.MTLDataType
    isDepthTexture: Swift.Bool
    arrayLength: Swift.Int
}