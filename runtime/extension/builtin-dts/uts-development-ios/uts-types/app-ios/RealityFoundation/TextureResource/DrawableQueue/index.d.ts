export * from "./Descriptor"

import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export namespace TextureResource{
    export class DrawableQueue{
        pixelFormat: Metal.MTLPixelFormat
        width: Swift.Int
        height: Swift.Int
        usage: Metal.MTLTextureUsage
        mipmapsMode: RealityKit.TextureResource.MipmapsMode
        /**
         * @paramLabel _
         */
        constructor(param1: RealityKit.TextureResource.DrawableQueue.Descriptor);
        nextDrawable(): RealityKit.TextureResource.Drawable;
        allowsNextDrawableTimeout: Swift.Bool
    }
}