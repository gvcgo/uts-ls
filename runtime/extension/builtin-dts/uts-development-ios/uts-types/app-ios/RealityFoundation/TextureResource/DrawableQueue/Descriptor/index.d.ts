import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export namespace TextureResource{
    export namespace DrawableQueue{
        export class Descriptor{
            pixelFormat: Metal.MTLPixelFormat
            width: Swift.Int
            height: Swift.Int
            usage: Metal.MTLTextureUsage
            mipmapsMode: RealityKit.TextureResource.MipmapsMode
            /**
             * @paramLabel pixelFormat
             * @paramLabel width
             * @paramLabel height
             * @paramLabel usage
             * @paramLabel mipmapsMode
             */
            constructor(pixelFormat: Metal.MTLPixelFormat, width: Swift.Int, height: Swift.Int, usage: Metal.MTLTextureUsage, mipmapsMode: RealityKit.TextureResource.MipmapsMode);
        }
    }
}