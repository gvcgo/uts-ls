import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';

/**
 * An object that pairs a source of texture data with sampling parameters to be used in rendering the texture.
 */
export class MDLTextureSampler extends ObjectiveC.NSObject{
    /**
     * The texture object that provides image data for sampling.
     */
    texture: ModelIO.MDLTexture
    /**
     * An object that describes filtering modes for sampling from the texture.
     */
    hardwareFilter: ModelIO.MDLTextureFilter
    /**
     * The transformation to be applied to texture coordinate data before sampling from the texture.
     */
    transform: ModelIO.MDLTransform
    constructor();
}