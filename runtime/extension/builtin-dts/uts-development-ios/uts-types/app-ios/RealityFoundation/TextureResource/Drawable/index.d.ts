import * as Metal from 'Metal';
import * as RealityKit from 'RealityKit';

export namespace TextureResource{
    export class Drawable{
        drawableQueue: RealityKit.TextureResource.DrawableQueue
        texture: Metal.MTLTexture
        present(): void;
    }
}