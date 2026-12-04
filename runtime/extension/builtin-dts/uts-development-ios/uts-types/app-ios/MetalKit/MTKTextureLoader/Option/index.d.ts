import * as Swift from 'Swift';
import * as MetalKit from 'MetalKit';

export namespace MTKTextureLoader{
    /**
     * Keys and values used to specify loading options.
     */
    export class Option{
        /**
         * Creates a texture loader option from a raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key used to specify whether the texture loader should allocate memory for mipmaps in the texture.
         */
        static allocateMipmaps: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify whether the texture loader should generate mipmaps for the texture. 
         */
        static generateMipmaps: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify whether the texture data is stored as sRGB image data.
         */
        static SRGB: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify the intended usage of the texture. 
         */
        static textureUsage: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify the CPU cache mode for the texture.
         */
        static textureCPUCacheMode: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify the storage mode for the texture.
         */
        static textureStorageMode: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify how cube texture data is arranged in the source image.
         */
        static cubeLayout: MetalKit.MTKTextureLoader.Option
        /**
         * A key used to specify when to flip the pixel coordinates of the texture.
         */
        static origin: MetalKit.MTKTextureLoader.Option
    }
}