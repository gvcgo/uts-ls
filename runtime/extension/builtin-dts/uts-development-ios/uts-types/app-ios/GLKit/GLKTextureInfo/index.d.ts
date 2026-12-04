import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

/**
 * Information about OpenGL textures created by the 
 class.
 */
export class GLKTextureInfo extends ObjectiveC.NSObject{
    /**
     * The OpenGL context’s name for the texture.
     */
    name: Swift.UInt32
    /**
     * The OpenGL binding target for the texture.
     */
    target: Swift.UInt32
    /**
     * The width of the loaded texture.
     */
    width: Swift.UInt32
    /**
     * The height of the loaded texture.
     */
    height: Swift.UInt32
    depth: Swift.UInt32
    /**
     * The state of the alpha component in the loaded texture.
     */
    alphaState: GLKit.GLKTextureInfoAlphaState
    /**
     * The location of the origin in the loaded texture.
     */
    textureOrigin: GLKit.GLKTextureInfoOrigin
    /**
     * A Boolean value that states whether the loaded texture contains mip maps.
     */
    containsMipmaps: Swift.Bool
    mimapLevelCount: Swift.UInt32
    arrayLength: Swift.UInt32
    constructor();
}