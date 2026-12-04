import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An enumeration for the various options that determine how you can use a texture.
 */
export class MTLTextureUsage{
    /**
     * Creates new, empty usage options.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option for a texture whose usage is unknown.
     */
    static unknown: Metal.MTLTextureUsage
    /**
     * An option for reading or sampling from the texture in a shader.
     */
    static shaderRead: Metal.MTLTextureUsage
    /**
     * An option for writing to the texture in a shader.
     */
    static shaderWrite: Metal.MTLTextureUsage
    /**
     * An option for rendering to the texture in a render pass.
     */
    static renderTarget: Metal.MTLTextureUsage
    /**
     * An option to create texture views with a different component layout.
     */
    static pixelFormatView: Metal.MTLTextureUsage
}