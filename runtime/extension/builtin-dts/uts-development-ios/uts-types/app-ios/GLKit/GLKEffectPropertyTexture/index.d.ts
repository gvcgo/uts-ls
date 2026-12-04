import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

/**
 * Texture drawing parameters for use in GLKit rendering effects. 
 */
export class GLKEffectPropertyTexture extends GLKit.GLKEffectProperty{
    /**
     * A Boolean value that indicates whether this texture is used to texture drawn primitives.
     */
    enabled: Swift.UInt8
    /**
     * The OpenGL name for the texture being sampled by this texture stage.
     */
    name: Swift.UInt32
    /**
     * The kind of texture pointed to by the texture stage. See 
.
     */
    target: GLKit.GLKTextureTarget
    /**
     * The mode the texture uses to compute its output fragment color. See 
.
     */
    envMode: GLKit.GLKTextureEnvMode
    constructor();
}