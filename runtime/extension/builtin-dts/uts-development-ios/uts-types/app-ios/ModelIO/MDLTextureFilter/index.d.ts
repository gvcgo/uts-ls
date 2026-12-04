import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';

/**
 * A description of filtering modes for a renderer to use when sampling from a texture.
 */
export class MDLTextureFilter extends ObjectiveC.NSObject{
    /**
     * The coordinate wrapping mode for texture t-coordinates.
     */
    sWrapMode: ModelIO.MDLMaterialTextureWrapMode
    /**
     * The coordinate wrapping mode for texture t-coordinates.
     */
    tWrapMode: ModelIO.MDLMaterialTextureWrapMode
    /**
     * The coordinate wrapping mode for texture r-coordinates.
     */
    rWrapMode: ModelIO.MDLMaterialTextureWrapMode
    /**
     * The filter mode for rendering textures at sizes smaller than that of the original image.
     */
    minFilter: ModelIO.MDLMaterialTextureFilterMode
    /**
     * The filter mode for rendering textures at sizes larger than that of the original image.
     */
    magFilter: ModelIO.MDLMaterialTextureFilterMode
    /**
     * The filter mode for rendering textures using mipmapping.
     */
    mipFilter: ModelIO.MDLMaterialMipMapFilterMode
    constructor();
}